# AGENTS.md

Repository instructions for agents working in `tomfanhm/skills`.

## Documentation Pointers

- **Creating or modifying a skill's structure, frontmatter, or file layout**: read [`docs/skill-spec.md`](docs/skill-spec.md).
- **Authoring or revising skill prose, descriptions, or references**: read [`docs/authoring-guide.md`](docs/authoring-guide.md).
- **Naming concepts or checking repository terminology**: read [`GLOSSARY.md`](GLOSSARY.md).

## Workflow Rules

1. Place every published skill under `skills/<skill-name>/SKILL.md`. Keep `.agents/` for repo-local development tooling only.
2. When adding, renaming, or removing a skill, update the **Available Skills** table in [`README.md`](README.md) in the same change.
3. Keep `scripts/` zero-dependency (Node.js built-ins only) so contributors and CI can run validation without `npm install`.
4. Before finishing any change that touches `skills/` or `scripts/`, run `npm run validate` and ensure it exits `0`.
