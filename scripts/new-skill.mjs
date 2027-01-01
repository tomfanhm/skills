#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const REPO_ROOT = path.resolve(import.meta.dirname, "..");
const SKILLS_DIR = path.join(REPO_ROOT, "skills");
const NAME_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function usage() {
  console.log("Usage: npm run new-skill -- <skill-name> [--user-invoked]");
}

function main() {
  const args = process.argv.slice(2);
  if (args.length === 0 || args.includes("--help") || args.includes("-h")) {
    usage();
    process.exit(args.length === 0 ? 1 : 0);
  }

  const userInvoked = args.includes("--user-invoked");
  const skillName = args.find((arg) => !arg.startsWith("-"));

  if (!skillName || !NAME_PATTERN.test(skillName) || skillName.length > 64) {
    console.error(
      `Invalid skill name "${skillName ?? ""}". Use 1–64 chars of lowercase kebab-case (e.g. "api-error-audit").`
    );
    process.exit(1);
  }

  const targetDir = path.join(SKILLS_DIR, skillName);
  if (fs.existsSync(targetDir)) {
    console.error(`Skill already exists: skills/${skillName}`);
    process.exit(1);
  }

  fs.mkdirSync(targetDir, { recursive: true });

  const title = skillName
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  const invocationLine = userInvoked ? "disable-model-invocation: true\n" : "";
  const description = userInvoked
    ? `Short one-line summary of what ${skillName} does.`
    : `Describe what ${skillName} does and the specific situations that should trigger it.`;

  const template = `---
name: ${skillName}
description: ${description}
${invocationLine}---

# ${title}

Brief overview of the goal and when this skill applies.

## Workflow

1. **Step 1**: Describe the first concrete action and its completion criterion.
2. **Step 2**: Describe the next action and how to verify it.

## References

- Add on-demand reference files under \`references/\` and link them here with a clear condition for when to read each one.
`;

  fs.writeFileSync(path.join(targetDir, "SKILL.md"), template, "utf8");

  console.log(`Created skills/${skillName}/SKILL.md`);
  console.log("Next steps:");
  console.log(`  1. Edit skills/${skillName}/SKILL.md`);
  console.log("  2. Add the skill to the Available Skills table in README.md");
  console.log("  3. Run: npm run validate");
}

main();
