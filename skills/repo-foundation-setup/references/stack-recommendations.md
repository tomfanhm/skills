# Stack Foundation Recommendations

Modern, low-friction defaults for Step 3 proposals. Tailor recommendations to the repository's actual runtime, framework, and package manager.

## TypeScript / JavaScript

| Category | Recommended Default | Why | Common Alternative |
| --- | --- | --- | --- |
| Formatter + Linter | **Biome** (`@biomejs/biome`) | Single fast Rust binary for formatting and linting with minimal config and no plugin version churn. | **ESLint (flat config) + Prettier** — prefer when framework-specific ESLint plugins (Next.js, Vue, Svelte, Astro) or custom ESLint rules are required. |
| Type Checker | **TypeScript** (`tsc --noEmit`) | Standard static type verification for TS projects. | JSDoc + `checkJs` for plain JS repos wanting light type safety. |
| Git Hooks | **Lefthook** | Fast, single-binary, language-agnostic, parallel hook runner with simple `lefthook.yml`. | **Husky + lint-staged** — widely known in pure JS/TS teams. |
| Commit Conventions | **Commitlint** (`@commitlint/cli` + `@commitlint/config-conventional`) | Enforces Conventional Commits on `commit-msg` hook for clean changelogs. | PR title check in CI (e.g., `amannn/action-semantic-pull-request`) for squash-merge repos. |
| CI (GitHub Actions) | Workflow running install (frozen lockfile), format/lint check, typecheck, test, and build. | Catches formatting, type, and test regressions on every push/PR with package-manager caching. | — |
| Dependency Updates | **Dependabot** (`.github/dependabot.yml`) | Built into GitHub with zero external app setup. | **Renovate** (`renovate.json`) — better grouping and automerge for active/monorepo projects. |

**Package manager detection:** `pnpm-lock.yaml` → `pnpm`, `bun.lock`/`bun.lockb` → `bun`, `yarn.lock` → `yarn`, `package-lock.json` → `npm`.

---

## Python

| Category | Recommended Default | Why | Common Alternative |
| --- | --- | --- | --- |
| Formatter + Linter | **Ruff** (`ruff format` + `ruff check`) | Replaces Black, Flake8, and isort in one ultra-fast tool configured directly in `pyproject.toml`. | Black + Flake8 (legacy setups only). |
| Type Checker | **Pyright** (or `basedpyright`) | Fast, strict, and matches VS Code/Pylance diagnostics. | **mypy** — standard in teams with existing mypy plugins (e.g., Django/Pydantic). |
| Git Hooks | **pre-commit** (`.pre-commit-config.yaml`) | Standard in Python ecosystems with official `ruff-pre-commit` hooks. | **Lefthook** — great for polyglot repos. |
| Commit Conventions | **Commitizen** or **pre-commit** conventional-pre-commit hook | Enforces Conventional Commits without requiring Node.js. | PR title check in CI. |
| CI (GitHub Actions) | Workflow using `uv` (if `uv.lock` present) or `actions/setup-python` running `ruff check`, `ruff format --check`, typecheck, and `pytest`. | Reproducible, fast checks across Python versions. | — |
| Dependency Updates | **Dependabot** (`pip` / `uv` ecosystem) | Native GitHub integration. | **Renovate** |

---

## Rust

| Category | Recommended Default | Why | Common Alternative |
| --- | --- | --- | --- |
| Formatter | **rustfmt** (`cargo fmt --all -- --check`) | Built into the Rust toolchain; universal community standard. | — |
| Linter | **Clippy** (`cargo clippy --all-targets --all-features -- -D warnings`) | Official Rust linter catching correctness, performance, and idiom issues. | — |
| Type Checker | Built-in (`cargo check`) | Handled natively by `rustc`. | — |
| Git Hooks | **Lefthook** | Lightweight, zero Node/Python dependency. | **pre-commit** |
| CI (GitHub Actions) | Workflow running `cargo fmt --check`, `cargo clippy`, and `cargo test` with `Swatinem/rust-cache`. | Fast cached builds and strict lint/format enforcement. | — |
| Dependency Updates | **Dependabot** (`cargo` ecosystem) | Native GitHub integration. | **Renovate** |

---

## Go

| Category | Recommended Default | Why | Common Alternative |
| --- | --- | --- | --- |
| Formatter | **gofmt** / **goimports** | Built-in Go formatting standard. | `gofumpt` (stricter subset of `gofmt`). |
| Linter | **golangci-lint** (`.golangci.yml`) | Runs curated Go linters in parallel with caching and first-class GitHub Action support. | `go vet` alone for minimal repos. |
| Type Checker | Built-in (`go vet ./...` / `go build ./...`) | Handled natively by the Go compiler. | — |
| Git Hooks | **Lefthook** | Fast Go binary; fits Go toolchains naturally. | **pre-commit** |
| CI (GitHub Actions) | Workflow using `actions/setup-go` + `golangci/golangci-lint-action` + `go test -race ./...`. | Fast, idiomatic verification including race detection. | — |
| Dependency Updates | **Dependabot** (`gomod` ecosystem) | Native GitHub integration. | **Renovate** |

---

## Language-Agnostic / Bare Repository Basics

When a repo has no source code or language chosen yet (Step 2), offer only language-agnostic essentials:

- `.editorconfig` — consistent indent style, UTF-8, LF line endings, trailing whitespace trimming.
- `.gitignore` — OS and editor noise (`.DS_Store`, `Thumbs.db`, `.vscode/`, `.idea/`, `.env`).
- `README.md` — concise starter template (purpose, setup, usage, license).
- Commit & PR conventions — Conventional Commits note, `.github/PULL_REQUEST_TEMPLATE.md`, `.github/ISSUE_TEMPLATE/`.

---

## Monorepo Strategy Notes

When workspaces are detected in Step 2, clarify which scope the user wants:

- **Root-level (recommended default):** Single formatter, linter, hook, and CI config at the repo root. Lowest maintenance and consistent style across all packages.
- **Per-package:** Independent configs inside each package directory. Useful when packages use different languages or frameworks with conflicting rules.
- **Hybrid:** Shared base config at the root extended by package-specific overrides where needed.
