# Contributing

Thank you for contributing to `tomfanhm/skills`. Every skill in this repository is meant to be self-contained, clear, and immediately useful to coding agents.

## Prerequisites

- [Node.js](https://nodejs.org/) 20 or later (validation and scaffolding scripts use only Node built-ins — no `npm install` required).
- Git.

## Adding or Updating a Skill

1. **Fork and branch** from `main`:

   ```bash
   git checkout -b feat/skill-<skill-name>
   ```

2. **Scaffold the skill** (for new skills):

   ```bash
   npm run new-skill -- <skill-name>
   ```

3. **Write the skill** following:
   - [docs/skill-spec.md](docs/skill-spec.md) — required folder structure, frontmatter schema, and naming rules.
   - [docs/authoring-guide.md](docs/authoring-guide.md) — writing style, progressive disclosure, and quality bar.
   - [GLOSSARY.md](GLOSSARY.md) — canonical terminology used across this repo.

4. **Update the catalog** in [README.md](README.md) by adding or updating the skill's row in the **Available Skills** table.

5. **Add a changeset** (optional until automated releases are enabled) or note the change in [CHANGELOG.md](CHANGELOG.md) under `## [Unreleased]`.

6. **Validate locally**:

   ```bash
   npm run validate
   ```

7. **Open a pull request** against `main` using the PR template.

## Commit Messages

Use [Conventional Commits](https://www.conventionalcommits.org/):

- `feat(skills): add <skill-name> skill`
- `fix(<skill-name>): clarify trigger conditions`
- `docs: update authoring guide`
- `chore(ci): update workflow permissions`

## Review Checklist

Before requesting review, verify:

- [ ] Directory name is lowercase `kebab-case` and matches `name` in `SKILL.md` frontmatter.
- [ ] `description` clearly states what the skill does and when to trigger it (under 1024 characters).
- [ ] Supporting material is split into `references/`, `scripts/`, or `assets/` rather than bloating `SKILL.md`.
- [ ] No secrets, hardcoded machine-specific paths, or proprietary content are included.
- [ ] `npm run validate` exits with code `0`.
