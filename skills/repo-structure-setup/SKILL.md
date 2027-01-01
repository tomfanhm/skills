---
name: repo-structure-setup
description: >-
  Design and scaffold a clean, scalable repository folder structure with clear
  directory, file-naming, test-placement, and architecture conventions so both
  humans and AI agents know where code, tests, docs, and configs belong. Use
  whenever the user asks to organize folders, scaffold directory layout, set up
  project architecture, establish repo structure conventions, or document where
  files belong in a new or existing repository—even if they only ask "how should
  I structure this repo?" or "add folder conventions to AGENTS.md".
---

# Repo Structure Setup

Guide the user through inspecting a repository, handling empty or existing-codebase edge cases, choosing an idiomatic folder architecture, previewing and confirming the exact layout and conventions, and implementing + verifying the approved structure.

Follow the five steps in order. Do not create, move, or modify any files or directories before Step 4 is explicitly confirmed—guessing a framework layout on a bare repo or silently moving existing source files breaks imports, tooling, and user expectations.

---

## Step 1: Review the Repository

Inspect the workspace before proposing any structure:

1. Inspect the current directory tree (top-level directories and 2–3 levels deep inside source, test, and doc folders, skipping `node_modules/`, `.git/`, `dist/`, `build/`, `.venv/`, `target/`).
2. Inspect manifest and framework config files (`package.json`, `tsconfig.json`, `next.config.*`, `pyproject.toml`, `Cargo.toml`, `go.mod`, `pubspec.yaml`, `pnpm-workspace.yaml`, etc.).
3. Check existing source, test, doc, and script folders (`src/`, `app/`, `lib/`, `tests/`, `docs/`, `scripts/`, `packages/`, `apps/`, `README.md`, `AGENTS.md`, `docs/ARCHITECTURE.md`).

Summarize what you detected:
- **Project type** (e.g., web app, backend API, CLI, library, mobile app, monorepo)
- **Tech stack & framework conventions** (e.g., Next.js App Router, NestJS, FastAPI, Flutter, Go standard layout, Rust crate/workspace)
- **Existing layout & docs** (existing source/test/doc directories and convention files, if any)

**Done when:** You have a clear, factual inventory of the repository's current tree, project type, and framework conventions (or confirmed it is empty/bare).

---

## Step 2: Handle Edge Cases

Resolve every applicable edge case before recommending patterns:

- **Empty or bare repository** (no source files and no stack/framework manifest — e.g., empty directory or only `.git`, `README.md`, `LICENSE`):
  Do **not** guess a stack or create framework-specific folders. Tell the user the repository appears empty/bare and ask for:
  1. **Project type** (Web App, Backend API, CLI, Library, Mobile App, Monorepo, etc.)
  2. **Tech stack / framework**
  3. **Expected scale** (small personal project vs. multi-feature production app)
  Wait for their answer before continuing to Step 3.

- **Existing codebase detected** (source files already exist):
  Never move, rename, or refactor existing files automatically. Offer two explicit paths and wait for the user's choice:
  - **Incremental (Recommended for active repos):** Keep existing files intact and only add missing standard folders plus convention docs.
  - **Migration Plan:** Propose a non-destructive reorganization plan (mapping old paths to new paths) for the user to review and approve before anything moves.

**Done when:** Every applicable edge case has been surfaced and answered by the user (or confirmed not applicable).

---

## Step 3: Propose Folder Structure Options with Best-Practice Recommendations

Read [references/structure-patterns.md](references/structure-patterns.md) to select idiomatic architectural patterns and naming conventions for the detected or user-specified stack and scale.

Present **2–3 well-suited architectural patterns** tailored to the project (for example: **Feature-based / Modular** vs. **Layer-based**, or a **Framework-idiomatic** layout):

- Clearly mark one pattern as **(Recommended)** and explain why it fits the stack and expected scale.
- Briefly summarize the trade-offs of each alternative so the user can make an informed choice.
- Account for standard top-level concerns where relevant:
  - Source root (`src/` or framework root such as `app/`, `cmd/` + `internal/`, `lib/`)
  - Tests (`tests/` or co-located `*.test.*` / `*.spec.*`)
  - Documentation (`docs/`)
  - Automation & helper scripts (`scripts/`)
  - Configuration placement (root-level tool configs vs. dedicated `config/` or environment templates)

Invite the user to pick a pattern, request adjustments, or confirm the recommended option.

**Done when:** The user has selected a pattern (or you are proposing the recommended default for explicit confirmation in Step 4).

---

## Step 4: Preview Structure, Conventions & Ask for Confirmation (Hard Gate)

Once a pattern is selected (or when presenting the recommended default), output all three sections below before touching the filesystem:

1. **ASCII Directory Tree** — exact directories and files to be created (marking existing folders if using the Incremental path, or exact path mappings if using a Migration Plan).
2. **Folder & Naming Conventions** — concise rules covering:
   - What belongs in each directory
   - File and folder naming style (e.g., `kebab-case`, `PascalCase`, `snake_case`)
   - Test placement (co-located vs. separate `tests/` tree)
   - Barrel / index file rules (e.g., avoid deep re-export barrels, or restrict `index.ts` to public module entry points)
3. **Concrete Task List** — numbered list of:
   - Directories to create
   - `.gitkeep` files to place in intentionally empty tracked directories
   - Documentation files to create or update (e.g., a "Project Structure" section in `README.md`, `docs/ARCHITECTURE.md`, and/or `AGENTS.md`)

End the message with this exact question:

> **Do you want me to proceed with creating this folder structure and convention docs?**

**Hard Gate:** Do not create, move, or modify any files or directories until the user explicitly confirms. Stop and wait for their reply. If the user requests adjustments, revise the preview and task list and ask for confirmation again.

**Done when:** The user has explicitly confirmed the preview and task list.

---

## Step 5: Implement & Verify

1. Execute **only** the directories, files, and doc updates approved in Step 4.
   - Never move or rename existing files unless explicitly approved in a Migration Plan.
2. Place an empty `.gitkeep` file inside every intentionally empty directory so Git tracks the scaffolded layout.
3. Write the agreed folder layout and conventions into the approved documentation file(s) (e.g., `docs/ARCHITECTURE.md`, `AGENTS.md`, and/or `README.md`) so future contributors and AI agents automatically follow the same rules.
4. Verify the resulting workspace:
   - Confirm all approved directories, `.gitkeep` files, and doc files exist on disk.
   - Print the final resulting ASCII directory tree.
   - Provide a concise summary of the recorded conventions and where they are documented.

**Done when:** Every approved directory, `.gitkeep`, and convention doc exists on disk, and the final directory tree and convention summary have been reported to the user.
