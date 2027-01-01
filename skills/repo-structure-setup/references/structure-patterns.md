# Repository Structure Patterns & Conventions

Reference patterns for Step 3 proposals and Step 4 convention previews. Always adapt to the repository's actual stack, framework conventions, and expected scale.

---

## Choosing a Pattern by Scale & Project Type

| Pattern | Best For | Pros | Trade-offs |
| --- | --- | --- | --- |
| **Feature-based / Modular** | Multi-feature production web apps, APIs, and domain-heavy services | High cohesion; easy to locate, test, and delete features independently; scales cleanly across teams and AI agents | Slightly more upfront folders for tiny prototypes |
| **Layer-based** | Small apps, simple CRUD APIs, early prototypes | Familiar, shallow, easy to browse when total file count is small (<30 files) | Files for one feature scatter across many folders as the app grows |
| **Framework-idiomatic** | Opinionated frameworks (Next.js App Router, NestJS, Rails, Laravel, Flutter) | Matches official docs, CLI generators, and ecosystem tooling with zero friction | Must respect framework routing/entry conventions; pair with feature modules inside `src/` or `features/` for larger apps |
| **Monorepo (`apps/` + `packages/`)** | Multiple deployable apps sharing internal libraries or UI kits | Clear boundary between deployables (`apps/`) and reusable internal packages (`packages/`) | Requires workspace tooling (`pnpm-workspace.yaml`, Cargo workspace, etc.) |

---

## Stack-Specific Layouts

### TypeScript / JavaScript Web App (React / Vite / SPA)

- **Recommended (production):** Feature-based under `src/`
  ```text
  .
  ├── docs/                 # Architecture and design docs
  ├── public/               # Static assets served as-is
  ├── scripts/              # Build, seed, or repo maintenance scripts
  ├── src/
  │   ├── app/              # App entry, providers, router setup
  │   ├── features/         # Self-contained domain features (components, hooks, api, tests)
  │   ├── components/       # Shared, domain-agnostic UI primitives
  │   ├── lib/              # Shared utilities, HTTP client, config wrappers
  │   └── types/            # Shared cross-feature TypeScript types
  └── tests/                # End-to-end or cross-feature integration tests
  ```
- **Alternative (small project):** Layer-based (`src/components/`, `src/pages/`, `src/hooks/`, `src/utils/`).

### Next.js (App Router)

- **Recommended:** Framework-idiomatic routing in `src/app/` paired with feature modules in `src/features/`
  ```text
  .
  ├── docs/
  ├── public/
  ├── scripts/
  ├── src/
  │   ├── app/              # Thin route segments (page.tsx, layout.tsx, route.ts)
  │   ├── features/         # Domain logic, feature components, server actions
  │   ├── components/       # Shared UI components
  │   └── lib/              # DB client, auth helpers, shared utilities
  └── tests/                # E2E tests (unit tests co-located next to source)
  ```
- Keep `src/app/` routes thin—delegate business logic and UI composition to `src/features/` so routing files stay easy to navigate.

### Node.js / TypeScript Backend API (Express, Fastify, Hono, NestJS)

- **Recommended (production):** Feature-based / Modular (`src/modules/<domain>/` containing route/controller, service, schema, and co-located tests; plus `src/shared/` or `src/lib/` for cross-cutting concerns like logging, DB, middleware).
- **Alternative (small API):** Layer-based (`src/routes/`, `src/controllers/`, `src/services/`, `src/models/`, `src/middleware/`).
- For **NestJS**, follow the official modular layout (`src/modules/<feature>/`, `src/common/`, `test/`).

### Python (FastAPI, CLI, or Library)

- **Recommended (`src/` layout):**
  ```text
  .
  ├── docs/
  ├── scripts/
  ├── src/
  │   └── <package_name>/
  │       ├── __init__.py
  │       ├── api/          # Or cli/ for CLI apps
  │       ├── core/         # Config, settings, shared primitives
  │       └── modules/      # Feature/domain packages (or services/ + models/ for small apps)
  └── tests/                # Mirrors src/<package_name>/ structure
  ```
- Using a `src/` layout prevents accidental imports from the repo root during testing and matches modern `pyproject.toml` packaging standards.

### Go

- **Recommended (idiomatic Go):**
  ```text
  .
  ├── cmd/
  │   └── <app>/            # Minimal main.go entry points
  ├── internal/             # Private application packages (grouped by domain)
  ├── pkg/                  # Optional: only if external repos intentionally import it
  ├── docs/
  └── scripts/
  ```
- Place Go unit tests next to source files (`*_test.go`) per Go convention. Avoid creating `pkg/` unless the repo exposes a stable public API.

### Rust

- **Recommended (crate / binary):**
  ```text
  .
  ├── src/
  │   ├── main.rs           # Thin CLI/binary entry (for binaries)
  │   ├── lib.rs            # Public crate root and module declarations
  │   └── <modules>/        # Domain modules
  ├── tests/                # Integration tests
  ├── docs/
  └── scripts/
  ```
- For multi-crate workspaces, use `crates/<crate-name>/` with a root `Cargo.toml` workspace manifest.

### CLI or Library (Generic)

- Keep public surface explicit: `src/` for implementation, `tests/` for test suite, `docs/` for guides/architecture, `examples/` (optional, for libraries), and `scripts/` for release or maintenance tasks.

### Monorepo

```text
.
├── apps/                     # Deployable applications (web, api, docs)
├── packages/                 # Shared internal libraries (ui, config, utils)
├── docs/                     # Cross-repo architecture and ADRs
└── scripts/                  # Repo-wide automation scripts
```

---

## Standard Convention Rules (for Step 4 Preview & Doc Output)

Tailor these defaults to the chosen language and include them explicitly in Step 4:

| Concern | Common Default | Notes |
| --- | --- | --- |
| **File naming** | `kebab-case` (TS/JS modules, docs, scripts), `PascalCase` (React/Vue components if preferred by team), `snake_case` (Python, Rust, Go) | Pick one consistent rule per file category and document it. |
| **Test placement** | Co-located unit tests (`*.test.ts`, `*_test.go`) + top-level `tests/` for integration/E2E — **or** mirrored `tests/` tree (Python standard) | State explicitly where unit vs. integration/E2E tests belong. |
| **Barrel / index files** | Restrict `index.ts` to public entry points of a feature/package; avoid nested barrel re-exports | Prevents circular imports and bundler/tree-shaking issues. |
| **Config placement** | Tool configs at repo root (`package.json`, `tsconfig.json`, `pyproject.toml`, `.editorconfig`); runtime/app config modules inside `src/config/` or `src/core/` | Never commit real secrets; use `.env.example` at root. |
| **Empty directories** | Add an empty `.gitkeep` file | Ensures Git tracks scaffolded directories until real files are added. |

---

## Recommended Convention Doc Targets

When asking where to persist the agreed structure in Step 4, recommend the best fit for the repo:

- **`docs/ARCHITECTURE.md`**: Best home for the full directory tree, module boundary rules, and rationale.
- **`AGENTS.md`**: Best place for concise, actionable placement and naming rules so AI coding agents automatically put new files in the right folders.
- **`README.md` ("Project Structure" section)**: Best for a short top-level directory overview (linking to `docs/ARCHITECTURE.md` if detailed rules exist).
