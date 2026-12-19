# Repository Guidelines

Each fact has one owner; other files link to it.

## Where to read

- `CONTRIBUTING.md`: setup, dev app and live checks, scripts, commit gate, release, PRs, issue labels.
- `docs/architecture.md`: process boundaries, layers, write rules, invariants.
- `docs/adr/`: durable decisions; conflicting proposals need a new ADR, and superseding ADRs note the earlier one.
- `docs/ui-guide.md`: renderer primitives, surfaces, copy.
- `docs/mcp.md`: MCP server contract.
- `docs/product-description/`: shipped behavior (`glossary.md` vocabulary, `bug-triage.md` known gaps).
- `ROADMAP.md`: direction and `Not planned`.
- `docs/user-guide.md`: user flows, settings, file locations.
- `docs/upgrading-pi.md`: native Pi CLI verification.
- `.github/triage/PLAYBOOK.md`: `patchdesk triage` diagnosis.
- `.agents/review-checks/`: final-verification checks by changed path (`code-review`).

## Non-negotiables

Paste these five lines into every child implementation brief:

- Commit each accepted slice after final verification with explicit paths, and end the report with the SHA.
- A renderer change is finished only after you looked at a screenshot of the affected screen over CDP.
- Defer unit tests and test-running checks until final verification; then run `pnpm check:package root`. The commit hook runs changed-file checks; the full `pnpm check` runs once at landing on the rebased head.
- No compatibility shims or fallbacks unless asked for.
- Ask before removing code that looks intentional.

For read-only, blocked, partial, or checkpoint reports, name dirty-file ownership, checks run, and pending gates.

## Conversational Style

- Direct, short technical prose; no fluff or filler.
- Simple language; define unavoidable jargon before using it.
- Non-trivial designs/bugs: problem, concrete example or trace, then solution (required vs optional).
- Answer a user question before editing or running implementation commands.
- On feedback or analysis, say agree or disagree before stating changes.

## Hit every surface

Say which of these you changed or ruled out:

- Renderer and MCP tool (thin adapters over one service) and local API.
- Local Review and pull request Review; Codex and Pi providers.
- Reverse states: undo, retract, close, reopen, disconnect, reconnect.
- Unknown-outcome GitHub writes stay locked for reconciliation (ADR 0035).
- Matching `docs/product-description/` page and `glossary.md` if a term changed.

## Development and Verification

- Define substantial slices by observable outcome and producer+consumer; label infrastructure prerequisites explicitly.
- Verify the minimal runtime path live before expanding abstractions or coverage. On live failure, repair the failing stage first with only the smallest diagnostic needed.
- Progress reports state what newly works, the blocker, and the next observation.
- During implementation and debugging, do not add, expand, repair, or run unit tests without explicit exception. Use source inspection, logs, live checks, formatting, lint, and typechecking; defer commits rather than bypassing hooks.
- New test scenarios require separate approval and stay minimal and contract-focused.
- No interim formal reviews or review subagents. After live checks pass and before merging, run one independent blocker-focused review for storage, GitHub writes, locking, main process, or >300 changed lines (self-review otherwise), one fix pass, skipped nits, and test-count delta vs baseline.
- Prompt and schema changes are reviewed in chat first.
- Paid Insight runs spend the maintainer's account: ask first, pick the model in the run dialog, check the provider before Start, and press Refresh models if missing.
- Drive the running app with `agent-browser` over CDP (read-only by default; ask before writes). Run `pnpm cdp:ready` first, pass `--namespace <name> --cdp <port>` when sharing a port, and verify `document.visibilityState === "visible"` before input. Main-process edits (`src/main/`, `src/services/`, `src/adapters/`) require restarting only your dev app. Replay, worktree, and CDP details: `CONTRIBUTING.md` (`## Dev app and live checks`).
- Traps: run `pnpm check > /tmp/check.txt 2>&1; echo "EXIT=$?"` (piping hides failures); `pnpm format` reformats unrelated Markdown (`pnpm exec oxfmt --write <paths>`); use `command cp -f` when overwriting.
- Audits ship with a disposition per finding: fix now, named follow-up, or evidence-backed rejection.

## Code and Testing Conventions

- Read files in full before wide-ranging edits or audits.
- Inline single-line helpers with one call site.
- One-sentence _why_ comments; let code show what and how.
- Keep UI and MCP thin adapters over shared services (`docs/architecture.md`).
- Check `node_modules` for external API types.
- Diagnostic logs: bounded, fixed reason codes, existing correlation; preserve first failure and distinguish cleanup errors. Never log credentials, prompts, source bodies, raw tool args, or provider prose; logging failures must not change outcomes.
- Tests: lowest observable layer, one scenario per test, no tautological tests, control nondeterminism (fixed clocks, seeded data, controllable promises), extend the existing test owner first, no new renderer tests until asked. Second-GitHub-actor behaviors cannot be self-verified live; name the state for a reviewer.

## Standing authorization

- Record approved scope, authorized actions, delegation budget, and completion condition in the owning plan. Read-only screenshots need no approval; do not re-ask sub-steps of an approved action.
- Plan-draft approval does not authorize execution. Pushes, real PRs, and merges need explicit authorization in the plan or per-action ask (throwaway PRs are fine for live checks).
- Stop for human review, explicit pause, uncovered decision, unrelated gate failure, or unapproved outward write; name the reason and never end with "continue?".

## Git

- Shared checkout: run `git status` first; commit only your files with explicit `git add <paths>`.
- Never run: `git reset --hard`, `git checkout .`, `git clean -fd`, `git stash`, `git add -A`, `git add .`, `git commit --no-verify`.
- Rebase conflicts: resolve only your files, else abort and ask. Never force push.

## Skills

Read before acting: `code-review` (final `src/` review + `.agents/review-checks/`), `delegated-execution` (multi-file/subagents), `react-doctor`, `diffs`, `trees`, `shadcn`, `agent-browser` (CDP), `issue`, `pr`, `product-description` (read its `README.md` and `goal.md`), `librarian`, `update-changelog`, `release` (`.agents/skills/release/`), `run-program` (`.agents/skills/run-program/`).

## Memory

- `docs/product-description/glossary.md` owns vocabulary; read governing ADRs and name conflicts.
- Durable rules live here; dated status and authorizations live in workspace context or the tracker.
