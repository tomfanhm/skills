# skills

A public collection of reusable [Agent Skills](https://agentskills.io) compatible with AI coding agents.

## Installation

Install all skills from this repository using the [`skills` CLI](https://github.com/vercel-labs/skills):

```bash
npx skills add tomfanhm/skills
```

Install a single skill:

```bash
npx skills add tomfanhm/skills --skill <skill-name>
```

## Available Skills

> No skills published yet. New skills will be listed here as they are added under [`skills/`](skills/).

| Skill | Description | Invocation |
| --- | --- | --- |
| _Coming soon_ | — | — |

## Repository Layout

```text
.
├── .agents/              # Local agent configuration for developing this repo
├── .changeset/           # Changesets for release notes and versioning
├── .github/              # CI workflows, Dependabot, and issue/PR templates
├── docs/                 # Skill specification and authoring documentation
├── scripts/              # Validation and scaffolding utilities
├── skills/               # Published skills (one directory per skill)
├── AGENTS.md             # Instructions for agents working in this repo
├── CHANGELOG.md          # Release history
├── CONTRIBUTING.md       # Contribution workflow and review checklist
├── GLOSSARY.md           # Shared domain terminology
└── LICENSE               # MIT License
```

## Creating a Skill

1. Scaffold a new skill directory:

   ```bash
   npm run new-skill -- <skill-name>
   ```

2. Author `skills/<skill-name>/SKILL.md` following the [Skill Specification](docs/skill-spec.md) and [Authoring Guide](docs/authoring-guide.md).
3. Validate all skills locally:

   ```bash
   npm run validate
   ```

4. Add an entry to the **Available Skills** table in this README and open a pull request.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines, validation rules, and pull request requirements.

## License

[MIT](LICENSE) © Tom Fan
