# Repository Guidelines

Each fact has one owner; other files link to it.

## Where to read

- `CONTRIBUTING.md`: setup, dev app and live checks, scripts, commit gate, release, PRs, issue labels.
- `docs/architecture.md`: process boundaries, layers, write rules, invariants.
- `docs/ui-guide.md`: renderer primitives, surfaces, copy.
- `docs/upgrading-pi.md`: native Pi CLI verification.
- `docs/adr/`: durable decisions; conflicting proposals need a new ADR, and superseding ADRs note the earlier one.
- `docs/mcp.md`: MCP server contract.
- `docs/product-description/`: shipped behavior (`glossary.md` vocabulary, `bug-triage.md` known gaps).
- `ROADMAP.md`: direction and `Not planned`.
- `docs/user-guide.md`: user flows, settings, file locations.
- `.github/triage/PLAYBOOK.md`: `patchdesk triage` diagnosis.

## Hit every surface

Say which of these you changed or ruled out:

- Renderer and MCP tool (thin adapters over one service) and local API.
- Local Review and pull request Review; Codex and Pi providers.
- Reverse states: undo, retract, close, reopen, disconnect, reconnect.
- Unknown-outcome GitHub writes stay locked for reconciliation (ADR 0035).
- Matching `docs/product-description/` page and `glossary.md` if a term changed.

## Guardrails

- Prompt and schema changes are reviewed in chat first.
- Paid Insight runs spend the maintainer's account: ask first, pick the model in the run dialog, check the provider before Start, and press Refresh models if missing.
- Drive the running app with `agent-browser` over CDP (read-only by default; ask before writes). Run `pnpm cdp:ready` first, pass `--namespace <name> --cdp <port>` when sharing a port, and verify `document.visibilityState === "visible"` before input. Main-process edits (`src/main/`, `src/services/`, `src/adapters/`) require restarting only your dev app.
- Diagnostic logs: bounded, fixed reason codes, existing correlation; preserve first failure and distinguish cleanup errors. Never log credentials, prompts, source bodies, raw tool args, or provider prose; logging failures must not change outcomes.
- Second-GitHub-actor behaviors cannot be self-verified live; name the state for a reviewer.
- Run `pnpm check > /tmp/check.txt 2>&1; echo "EXIT=$?"` (piping hides failures); `pnpm format` reformats unrelated Markdown (`pnpm exec oxfmt --write <paths>`); use `command cp -f` when overwriting.

## Standing authorization

- Record approved scope, authorized actions, delegation budget, and completion criteria in the owning plan. Read-only screenshots need no approval; do not re-ask sub-steps of an approved action.
- Plan-draft approval does not authorize execution. Pushes, real PRs, and merges need explicit authorization in the plan or per-action ask (throwaway PRs are fine for live checks).
- Stop for human review, explicit pause, uncovered decision, unrelated gate failure, or unapproved outward write; name the reason and never end with "continue?".

## Git

- Shared checkout: run `git status` first; commit only your files with explicit `git add <paths>`.
- Never run: `git reset --hard`, `git checkout .`, `git clean -fd`, `git stash`, `git add -A`, `git add .`, `git commit --no-verify`.
- Rebase conflicts: resolve only your files, else abort and ask. Never force push.

## Skills

Manual maintainer runbooks: `.agents/skills/release/SKILL.md`, `.agents/skills/run-program/SKILL.md`.

## Memory

- `docs/product-description/glossary.md` owns vocabulary; read governing ADRs and name conflicts.
- Durable rules live here; dated status and authorizations live in workspace context or the tracker.
