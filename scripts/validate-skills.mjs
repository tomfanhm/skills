#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const REPO_ROOT = path.resolve(import.meta.dirname, "..");
const SKILLS_DIR = path.join(REPO_ROOT, "skills");
const NAME_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * Parse simple YAML frontmatter from a Markdown document.
 * Supports single-line key: value pairs, quoted strings, block scalars (| / >),
 * and nested indented blocks (ignored except for top-level keys).
 */
function parseFrontmatter(content) {
  const normalized = content.replace(/\r\n/g, "\n");
  if (!normalized.startsWith("---\n")) {
    return { error: "Missing opening YAML frontmatter delimiter (---)." };
  }

  const endIdx = normalized.indexOf("\n---", 4);
  if (endIdx === -1) {
    return { error: "Missing closing YAML frontmatter delimiter (---)." };
  }

  const rawFrontmatter = normalized.slice(4, endIdx);
  const afterClose = normalized.slice(endIdx + 4);
  if (afterClose.length > 0 && !afterClose.startsWith("\n")) {
    return { error: "Closing frontmatter delimiter (---) must be on its own line." };
  }

  const body = afterClose.replace(/^\n/, "");
  const fields = {};
  const lines = rawFrontmatter.split("\n");

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim() || line.trim().startsWith("#")) continue;

    // Skip indented continuation lines (e.g., nested metadata maps)
    if (/^\s+/.test(line)) continue;

    const match = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!match) {
      return { error: `Invalid YAML frontmatter line: "${line}"` };
    }

    const [, key, rawValue] = match;
    const trimmed = rawValue.trim();

    if (trimmed === "|" || trimmed === "|-" || trimmed === ">" || trimmed === ">-") {
      const blockLines = [];
      let j = i + 1;
      while (j < lines.length && (/^\s+/.test(lines[j]) || lines[j].trim() === "")) {
        blockLines.push(lines[j].replace(/^\s+/, ""));
        j++;
      }
      i = j - 1;
      const joiner = trimmed.startsWith(">") ? " " : "\n";
      fields[key] = blockLines.join(joiner).trim();
    } else if (
      (trimmed.startsWith('"') && trimmed.endsWith('"') && trimmed.length >= 2) ||
      (trimmed.startsWith("'") && trimmed.endsWith("'") && trimmed.length >= 2)
    ) {
      fields[key] = trimmed.slice(1, -1);
    } else {
      fields[key] = trimmed;
    }
  }

  return { fields, body };
}

/**
 * Extract relative Markdown link targets outside fenced code blocks.
 */
function extractRelativeLinks(markdown) {
  const withoutFences = markdown.replace(/```[\s\S]*?```/g, "");
  const links = [];
  const linkRegex = /!?\[[^\]]*\]\(([^)]+)\)/g;
  let match;

  while ((match = linkRegex.exec(withoutFences)) !== null) {
    let target = match[1].trim();
    if (target.startsWith("<") && target.endsWith(">")) {
      target = target.slice(1, -1);
    }
    // Strip optional link title: (path "title")
    target = target.split(/\s+/)[0];
    if (
      !target ||
      target.startsWith("#") ||
      /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(target)
    ) {
      continue;
    }
    const cleanPath = target.split("#")[0].split("?")[0];
    if (cleanPath) {
      links.push(cleanPath);
    }
  }

  return links;
}

function validateSkillDir(dirName) {
  const errors = [];
  const skillDir = path.join(SKILLS_DIR, dirName);
  const skillFile = path.join(skillDir, "SKILL.md");

  if (!NAME_PATTERN.test(dirName) || dirName.length > 64) {
    errors.push(
      `Directory name "${dirName}" must be 1–64 chars of lowercase kebab-case (${NAME_PATTERN}).`
    );
  }

  if (!fs.existsSync(skillFile)) {
    errors.push("Missing required SKILL.md file.");
    return { name: null, errors };
  }

  const content = fs.readFileSync(skillFile, "utf8");
  const parsed = parseFrontmatter(content);
  if (parsed.error) {
    errors.push(parsed.error);
    return { name: null, errors };
  }

  const { fields, body } = parsed;

  if (!fields.name) {
    errors.push('Frontmatter is missing required field "name".');
  } else {
    if (!NAME_PATTERN.test(fields.name) || fields.name.length > 64) {
      errors.push(
        `Frontmatter "name" ("${fields.name}") must be 1–64 chars of lowercase kebab-case.`
      );
    }
    if (fields.name !== dirName) {
      errors.push(
        `Frontmatter "name" ("${fields.name}") does not match directory name ("${dirName}").`
      );
    }
  }

  if (!fields.description) {
    errors.push('Frontmatter is missing required field "description".');
  } else if (fields.description.length > 1024) {
    errors.push(
      `Frontmatter "description" is ${fields.description.length} chars (max 1024).`
    );
  }

  if (fields.compatibility && fields.compatibility.length > 500) {
    errors.push(
      `Frontmatter "compatibility" is ${fields.compatibility.length} chars (max 500).`
    );
  }

  if (
    fields["disable-model-invocation"] !== undefined &&
    fields["disable-model-invocation"] !== "true" &&
    fields["disable-model-invocation"] !== "false"
  ) {
    errors.push(
      `Frontmatter "disable-model-invocation" must be "true" or "false" (got "${fields["disable-model-invocation"]}").`
    );
  }

  if (!body.trim()) {
    errors.push("SKILL.md body must not be empty.");
  }

  for (const relLink of extractRelativeLinks(body)) {
    const resolved = path.resolve(skillDir, relLink);
    if (!resolved.startsWith(skillDir + path.sep) && resolved !== skillDir) {
      errors.push(`Relative link "${relLink}" escapes the skill directory.`);
    } else if (!fs.existsSync(resolved)) {
      errors.push(`Broken relative link in SKILL.md: "${relLink}".`);
    }
  }

  return { name: fields.name || null, errors };
}

function main() {
  if (!fs.existsSync(SKILLS_DIR)) {
    console.log("No skills/ directory found. Nothing to validate.");
    process.exit(0);
  }

  const entries = fs
    .readdirSync(SKILLS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("."))
    .sort((a, b) => a.name.localeCompare(b.name));

  if (entries.length === 0) {
    console.log("No skills found in skills/. Validation passed.");
    process.exit(0);
  }

  const seenNames = new Map();
  let hasErrors = false;

  for (const entry of entries) {
    const { name, errors } = validateSkillDir(entry.name);

    if (name) {
      if (seenNames.has(name)) {
        errors.push(`Duplicate skill name "${name}" (also in skills/${seenNames.get(name)}).`);
      } else {
        seenNames.set(name, entry.name);
      }
    }

    if (errors.length > 0) {
      hasErrors = true;
      console.error(`FAIL skills/${entry.name}`);
      for (const err of errors) {
        console.error(`  - ${err}`);
      }
    } else {
      console.log(`PASS skills/${entry.name}`);
    }
  }

  if (hasErrors) {
    console.error("\nSkill validation failed.");
    process.exit(1);
  }

  console.log(`\nValidated ${entries.length} skill(s) successfully.`);
}

main();
