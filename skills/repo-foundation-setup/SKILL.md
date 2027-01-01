---
name: repo-foundation-setup
description: >-
  Set up modern repository foundations including formatters, linters, type
  checkers, editor config, gitignore, git hooks, commit conventions, PR/issue
  templates, CI workflows, and Dependabot/Renovate. Use whenever the user asks
  to initialize, bootstrap, standardize, or configure repository tooling, code
  quality checks, formatting, linting, pre-commit hooks, or starter CI in a new
  or existing repo—even if they only mention one or two pieces like "set up
  linting and CI" or "add repo hygiene".
---

# Repo Foundation Setup

Guide the user through inspecting a repository, resolving edge cases, choosing modern best-practice foundation tools, confirming an explicit task list, and implementing + verifying the approved setup.

Follow the five steps in order. Do not skip ahead or make filesystem/dependency changes before Step 4 is explicitly confirmed—silently overwriting configs or guessing a stack on an empty repo causes broken setups and wasted cleanup.

---

## Step 1: Review the Repository

Inspect the workspace before proposing anything:

1. Check directory layout (top-level and key config directories like `.github/`, `packages/`, `apps/`).
2. Inspect manifest and lock files (`package.json`, `pnpm-lock.yaml`, `bun.lock`, `yarn.lock`, `pyproject.toml`, `uv.lock`, `Cargo.toml`, `go.mod`, `Makefile`, etc.).
3. Check existing foundation configs (`.editorconfig`, `.gitignore`, `.env.example`, `biome.json`, `eslint.config.*`, `.prettierrc*`, `tsconfig.json`, `ruff.toml`, `.pre-commit-config.yaml`, `lefthook.yml`, `.husky/`, `.github/workflows/`, `.github/dependabot.yml`, `renovate.json`, etc.).
4. Check `git status` to note whether the repo is initialized and whether there are uncommitted changes.

Summarize what you detected:
- **Tech stack & language(s)**
- **Package manager / build tool**
- **Workspace / monorepo structure** (if any)
- **Existing foundation tools** (if any)

**Done when:** You have a clear, factual inventory of the repository's current state (or confirmed it is empty/bare).

---

## Step 2: Handle Edge Cases

Address every applicable edge case before recommending tools:

- **Empty or bare repository** (no source code and no manifest files — e.g., completely empty or only `.git`, `README.md`, `LICENSE`):
  Do **not** install packages or generate language-specific configs. Tell the user the repo appears empty/bare and ask:
  1. Which language/framework they plan to use, **or**
  2. Whether they want to set up only language-agnostic basics (`.editorconfig`, `.gitignore`, basic `README.md`, commit conventions) for now.
  Wait for their answer before continuing to Step 3.

- **Existing configs detected** (formatter, linter, type checker, hooks, or CI already present):
  List each existing config file explicitly and ask whether to **keep**, **upgrade**, or **replace** it. Never overwrite or delete an existing config silently.

- **Monorepo / workspaces detected** (`workspaces` in `package.json`, `pnpm-workspace.yaml`, Cargo workspace, `go.work`, etc.):
  Ask whether to configure tooling at the **root level**, **per-package**, or **hybrid** (shared root config with package-level overrides).

**Done when:** Every applicable edge case has been surfaced and answered by the user (or confirmed not applicable).

---

## Step 3: Propose Options with Best-Practice Recommendations

Read [references/stack-recommendations.md](references/stack-recommendations.md) to pick current modern best-practice recommendations for the detected or user-specified stack.

Present a concise, categorized checklist tailored to the repo:

1. **Core (Recommended)**
   - Formatter
   - Linter
   - Type Checker (if applicable to the stack)
   - `.editorconfig`
   - `.gitignore`
   - `.env.example` (include if the repo uses or will use environment variables; never copy real secrets)
2. **Git & Workflow (Optional)**
   - Git hooks (`pre-commit` / `pre-push`)
   - Conventional Commits / Commitlint
   - PR & Issue templates (`.github/PULL_REQUEST_TEMPLATE.md`, `.github/ISSUE_TEMPLATE/`)
3. **Automation (Optional)**
   - Basic CI workflow (GitHub Actions for lint, typecheck, test, build)
   - Dependency updates (Dependabot or Renovate)

For each item, show:
- **Status:** Missing or Existing (noting keep/upgrade/replace choice from Step 2)
- **Recommended tool & why:** One-sentence rationale for the modern default (plus a brief alternative where two strong choices exist, e.g., Biome vs. ESLint + Prettier)

Invite the user to pick, swap, or skip any item—or accept the recommended set.

**Done when:** The user has indicated their selections (or you are proposing a concrete default plan for confirmation in Step 4).

---

## Step 4: Present the Task List & Ask for Confirmation (Hard Gate)

Translate the selected options into a concrete, numbered **Task List** with three clear sections:

1. **Packages / dependencies to install** — exact package names, dev vs. runtime, using the repo's package manager.
2. **Files to create or modify** — exact file paths and a short summary of each change (explicitly flagging any existing file that will be modified or replaced).
3. **Scripts / commands to add** — exact script names and commands to add to `package.json`, `pyproject.toml`, `Makefile`, etc.

End the message with this exact question:

> **Do you want me to proceed with implementing these tasks?**

**Hard Gate:** Do not create, modify, delete, or install anything until the user explicitly confirms. Stop and wait for their reply. If the user requests changes to the list, update the Task List and ask for confirmation again.

**Done when:** The user has explicitly confirmed the Task List.

---

## Step 5: Implement & Verify

1. Execute **only** the tasks approved in Step 4.
   - Keep generated configs minimal, idiomatic, and aligned with the project's existing conventions (indentation, module type, runtime version).
   - For `.env.example`, use safe placeholder values only.
2. Run the newly configured verification commands (formatter check, linter, type checker, and hook setup/dry-run where applicable).
   - If a newly added config has syntax or compatibility errors, fix the config and re-run until the command executes cleanly.
   - If pre-existing source code triggers lint/type errors, report them clearly without making unapproved refactors to application logic.
3. Provide a concise summary listing:
   - What was installed, created, and modified
   - Verification commands run and their results
   - Day-to-day commands the user can run (e.g., format, lint, typecheck)

**Done when:** All approved tasks are implemented and every configured check command has been executed and verified.
