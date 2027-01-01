# Skill Authoring Guide

Practical guidelines for writing clear, reliable, and low-noise skills.

## 1. Pick the Right Invocation Mode

- **Model-invoked** (default): use when the agent should recognize the task and load the skill automatically. Write a crisp `description` that names what the skill does and lists each distinct trigger condition without redundant synonyms.
- **User-invoked** (`disable-model-invocation: true`): use for workflows the user always triggers intentionally (e.g., release checklists, scaffolding). Keep the `description` to a one-line human summary.

## 2. Keep `SKILL.md` Focused (Progressive Disclosure)

`SKILL.md` is loaded in full whenever a skill activates. Keep it concise (ideally under ~300 lines):

- Put the core workflow, decision rules, and completion criteria in `SKILL.md`.
- Move lengthy tables, schemas, templates, and edge-case lookups into `references/<topic>.md`.
- Link to each reference file with an explicit condition telling the agent *when* to read it (e.g., "Read `references/api-errors.md` when diagnosing non-2xx responses").

## 3. Write Checkable Steps

- State what the agent should do in positive, concrete terms rather than long lists of prohibitions.
- End each major step with a verifiable completion criterion so the agent knows when the step is genuinely done.
- Avoid restating facts the agent can read directly from the workspace (such as `package.json` scripts or CLI `--help` output).

## 4. Keep Skills Portable and Safe

- Never hardcode user-specific paths, credentials, tokens, or private URLs.
- If a skill includes helper scripts under `scripts/`, document required runtimes in `compatibility` and prefer standard library / zero-dependency scripts where practical.
- Ensure every relative link in `SKILL.md` points to a real file inside the skill directory.
