# Skill Specification

Every skill in this repository follows the [Agent Skills](https://agentskills.io) format so it can be installed and discovered consistently across compatible AI coding agents.

## Directory Layout

Each skill lives in its own directory under `skills/`:

```text
skills/
└── <skill-name>/
    ├── SKILL.md          # Required entry point
    ├── references/       # Optional on-demand reference docs
    ├── scripts/          # Optional helper scripts invoked by the skill
    └── assets/           # Optional static assets (templates, schemas, examples)
```

### Naming Rules

- Directory name must be lowercase `kebab-case`: `^[a-z0-9]+(?:-[a-z0-9]+)*$`.
- Length: 1 to 64 characters.
- No leading, trailing, or consecutive hyphens.
- Directory name must exactly match the `name` field in `SKILL.md` frontmatter.

## `SKILL.md` Frontmatter

`SKILL.md` must begin with a YAML frontmatter block delimited by `---`:

```yaml
---
name: example-skill
description: Concise summary of what this skill does and when to trigger it.
---
```

### Required Fields

| Field | Constraints |
| --- | --- |
| `name` | String, 1–64 chars, lowercase `kebab-case`, must match parent directory name. |
| `description` | Non-empty string, 1–1024 chars. States what the skill does and its distinct trigger conditions. |

### Optional Fields

| Field | Purpose |
| --- | --- |
| `license` | SPDX identifier or reference to a bundled license file if different from the repo's MIT license. |
| `compatibility` | Short note on required tools, OS, or runtime dependencies (max 500 chars). |
| `disable-model-invocation` | Boolean (`true` / `false`). Set `true` for user-invoked-only skills that should not load automatically. |
| `allowed-tools` | Space-delimited list of pre-approved tools (when supported by the host agent). |
| `metadata` | Flat key-value map for extra metadata (e.g., `author`, `version`). |

## Validation

Run `npm run validate` to check all skills against this specification. The validator verifies:

1. Every directory in `skills/` contains a `SKILL.md`.
2. Frontmatter is present and parseable.
3. `name` is valid `kebab-case`, 1–64 characters, and matches the directory name.
4. `description` is present, non-empty, and at most 1024 characters.
5. `SKILL.md` body is non-empty.
6. Relative Markdown links inside `SKILL.md` resolve to existing files within the skill directory.
7. No duplicate skill names exist.
