# Contributing to Patchdesk

Owns setup, dev app and live checks, scripts, commit gate, verification, release, PRs, and issue labels. See `README.md`, `docs/architecture.md`, `docs/adr/`, and `docs/product-description/glossary.md`.

## Development environment

- `pnpm`, Node, and Electron versions are pinned in `package.json` (macOS development). `pnpm install` sets up `.husky/`.
- Insights use an installed Codex or Pi CLI account ([ADR 0056](docs/adr/0056-run-insights-through-native-cli-accounts.md)); see [Upgrading Pi](docs/upgrading-pi.md).
- `pnpm typecheck` and `pnpm typecheck:scripts` run `tsc-ts` (native TypeScript 7). Official `typescript` stays installed for `scripts/check-parent-imports.mjs` (unstable AST API — recheck on TS upgrades) and the LSP (`node_modules/.bin/tsc --lsp --stdio`; no `lib/tsserver.js`).

## Dev app and live checks

Run `pnpm install && pnpm dev`.

- **Profile roots:** unpackaged `pnpm dev` uses `patchdesk-dev` roots under `~/.config`, `~/.local/share`, and `~/.cache` (`src/adapters/storage/patchdesk-paths.ts`). `pnpm dev:copy-profile` (`--force` to overwrite) copies `config.json` and profiles from `~/.config/patchdesk`. `PATCHDESK_DEV_SHARED=1` uses installed roots (`--user-data-dir` does not change them).
- **Worktrees:** linked worktrees isolate state, ports (on the `dev:` line), MCP socket, and `refs/patchdesk-dev-<hash>` under `.patchdesk-dev/` (seeded from `~/.config/patchdesk` and `~/.local/share/patchdesk-dev`; delete to reseed; `PATCHDESK_DEV_SHARED=1` opts out). See `scripts/dev-worktree-lib.mjs` and `scripts/setup-worktree.mjs` (`t3.json`); read `.patchdesk-dev/setup-failed` before debugging module errors.
- **Single instance:** `app.requestSingleInstanceLock()` makes a second instance quit silently; check for an older process if CDP never opens.
- **MCP shim:** `pnpm -s mcp:shim` (or `--check`) hits the dev socket. Keep `-s` so pnpm's banner does not corrupt stdout. With `PATCHDESK_DEV_SHARED=1`, set `PATCHDESK_MCP_SOCKET=~/.local/share/patchdesk/mcp/patchdesk-dev.sock`.
- **Triage:** `pnpm -s mcp:shim triage` (installed: `patchdesk triage`) writes context for `.github/triage/PLAYBOOK.md` and `.github/ISSUE_TEMPLATE/via-triage.yml`.
- **Logs and reloads:** keep the dev console and `patchdesk.jsonl` (dev data `logs/`) visible. Restart `pnpm dev` after renaming renderer `.ts` to `.tsx` (Vite MIME cache). Reload after adding/removing Tailwind utility classes. macOS may group dev notifications under Electron; check the log for `shown`.
- **CDP (`agent-browser`):** run `pnpm cdp:ready` (`REMOTE_DEBUGGING_PORT` or `9233`). Use the default session (`Target.createTarget` is unsupported in Electron, so named sessions and `tab new` fail); after `tab_gone`, run `tab list --json`, find `http://localhost:5173/`, and run `tab <targetId>`. Reload with `agent-browser reload` (fixture hashes route only on full load). Open Base UI `Select` with focus + Enter; scroll via `eval` if pointer input stalls. On Diff, scroll `.review-diff-viewport` for slotted inline finding cards.
- **Replay runs (free):** `PATCHDESK_REPLAY_PROVIDER=1 pnpm dev`, Refresh models, pick `replay-brief`, `replay-analysis`, `replay-walkthrough`, or `replay-guide` (Codex CLI account). `fixtures/replay/` fits only open draft `kwanpham2195/patchdesk#883`; drift logs to `$TMPDIR/patchdesk-replay.log`. Re-record with `PATCHDESK_REPLAY_RECORD=<dir>` and `node scripts/replay/scrub-recordings.mjs`.

## Scripts and test placement

```bash
pnpm lint                       # repo-wide Oxlint (0 baseline)
pnpm typecheck                  # app and tests (tsc-ts)
pnpm test -- --run <file>       # targeted Vitest (final verification)
pnpm check:package root         # root checks + full test suite (only package)
pnpm gate:preflight <paths>     # Oxfmt, Oxlint, size ratchet on working tree
pnpm knip                       # inspect unused files, exports, dependencies
pnpm test:coverage              # V8 coverage over src/ (no gate)
pnpm cdp:ready                  # check dev-app CDP reachability
```

Defer unit tests until final verification (`AGENTS.md`). Run tools via `pnpm exec` so versions match the gate.

- Hook tests (timing, generations, optimistic state, payloads) use a fake bridge, not a mounted component.
- Component tests query by role or label; extract domain logic instead of adding test-only exports.
- `tests/browser/` covers end-to-end journeys and browser-only behavior; no accepted-failure list, no assistive-technology lane ([ADR 0034](docs/adr/0034-target-sighted-keyboard-and-mouse-users.md)). Reuse shared doubles.

## Making changes

Branch from `main` as `<type>/<slug>` (`feat`, `fix`, `chore`, `refactor`, `test`, `docs`, `ci`, `perf`). Commit one logical unit per commit: `<type>(<scope>): <summary>` (lowercase imperative, no trailing period, no AI or co-authored trailers).

## The commit gate

Commits run `pnpm precommit`, executing checks selected by `planStagedChecks` in `scripts/precommit.mjs` (stops at first failure). Fix with `pnpm exec oxfmt --write <files>` and `pnpm exec oxlint --fix --deny-warnings <files>`.

- **Oxlint and Knip ratchets** (`lint-baseline.json`, `knip-baseline.json`, both `0`): editing `.oxlintrc.json` or `tools/oxlint/` requires a diff in `lint-baseline.json` (update `note` if still `0`). Do not weaken rules, add casts, or fake `SAFETY:` comments; list genuine `unknown` overrides file-by-file in `.oxlintrc.json`, and state the checked invariant in `SAFETY:`.
- **Scripts typecheck ratchet** (`scripts/check-scripts-types.mjs`, `tsconfig.scripts.json`, baseline `scripts-typecheck-baseline.json`): lowers as JSDoc lands; never raise it.
- **Size ratchet** (`scripts/lint-staged-lib.mjs`, `scripts/file-growth-lib.mjs`): 1,000-line ceiling, 500-line new-file limit (`*.generated.ts` and pure import-specifier growth exempt).
- **Context budget** (`scripts/check-context-budget.mjs`, `context-budget.json`): run `node scripts/check-context-budget.mjs --write` after editing measured prompts, MCP tools, or `AGENTS.md`. Growth requires a `context-increase: <reason>` trailer.
- **`vitest related`** misses script-spawn tests; script edits rely on `pnpm check`.

## Verifying before pushing

`pnpm check` is the landing gate on the rebased head (`scripts/run-full-check.mjs`), serialized via `patchdesk-full-check.lock` in Git's common directory (10-min wait; never remove an active lock). `pnpm check:imports` bans `../` module specifiers; cross-directory imports use `#src/*`, `#tests/*`, `#scripts/*`, `#tools/*`, `#package`, `#resources/*`, or `#anti-slop/*`.

Pull request CI (`.github/workflows/pr.yml`) is paused since 2026-09-03; `.github/workflows/ci.yml` runs on pushes to `main`. Local merge gate (`CI=1` selects the timing budget in `tests/browser/timing-budget.ts`):

```bash
git fetch origin
pnpm check
pnpm build && pnpm check:bundle && CI=1 pnpm exec playwright test
```

## Release

Branch `chore/release-<version>` from `origin/main` (clean tree), land via PR, then tag the merged commit on `main`. `.github/workflows/release.yml` creates a draft release on tag push.

1. Run `pnpm release:prepare <version>`, review, commit `chore: release <version>`, push, open a PR, and rebase-merge (rebase rewrites the SHA, so tag the merged commit):

   ```bash
   git add package.json CHANGELOG.md
   git commit -m "chore: release 0.2.0"
   git push -u origin chore/release-0.2.0
   gh pr create && gh pr merge <number> --rebase --delete-branch
   git switch main && git pull --ff-only
   git tag v0.2.0 && git push origin v0.2.0
   ```

2. Watch `Release` (`gh run watch`). Local fallback only if the workflow cannot run (`release-notes.md` is unignored — delete afterward; `release/` is not cleaned, so pass explicit paths):

   ```bash
   pnpm --silent release:notes 0.2.0 > release-notes.md
   pnpm lint && pnpm typecheck && pnpm test:all
   pnpm package:mac && pnpm test:package-smoke
   gh release create v0.2.0 --draft --title v0.2.0 --notes-file release-notes.md release/Patchdesk-0.2.0-arm64.dmg release/Patchdesk-0.2.0-arm64-mac.zip
   ```

3. Publish the draft, then run `pnpm release:cask <version>` (needs a published release and `release/Patchdesk-<version>-arm64.dmg`; respects `PATCHDESK_TAP_DIR`). Keep the ADR 0052 line in the tap cask (for `.dmg` installs, symlink it to `/usr/local/bin/patchdesk`):

   ```ruby
   binary "#{appdir}/Patchdesk.app/Contents/Resources/bin/patchdesk"
   ```

4. Pi CLI upgrades follow `docs/upgrading-pi.md`.

### Signing, packaging, and local install

| Secrets                                                                                    | Result                                                                                                   |
| ------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| `CSC_LINK`, `CSC_KEY_PASSWORD`, `APPLE_ID`, `APPLE_APP_SPECIFIC_PASSWORD`, `APPLE_TEAM_ID` | Signed and notarized                                                                                     |
| `CSC_LINK`, `CSC_KEY_PASSWORD`                                                             | Signed, not notarized                                                                                    |
| None                                                                                       | Ad-hoc signed (`scripts/sign-mac-adhoc.mjs`); needs the `xattr` step in `README.md`, "Install Patchdesk" |

Inspect Electron fuses (`RunAsNode` stays on for the MCP shim and Pi helper) with `npx @electron/fuses read --app release/mac-arm64/Patchdesk.app`.

Package only when asked, for packaging changes, or for distribution proof (a packaged app is evidence only for the commit it was built from):

```bash
pnpm package:mac && pnpm test:package-smoke
pnpm install:mac                       # build and install to /Applications
node scripts/install-mac.mjs --no-open # install existing build without opening
```

Artifacts: `release/mac-arm64/Patchdesk.app`, `release/Patchdesk-<version>-arm64.dmg`, `release/Patchdesk-<version>-arm64-mac.zip`. `PATCHDESK_INSTALL_DIR` targets another existing absolute directory (20 s quit wait, hidden sibling swap).

## Pull requests

Every change goes through a PR targeting `main`, one logical change per PR, following `.github/pull_request_template.md`, with before/after screenshots for behavior changes, `Closes #n` repeated per issue, and model/harness at the end. Update matching docs and add ADRs in `docs/adr/` for architectural decisions.

## Issue labels

- `needs-triage`: the maintainer needs to evaluate the issue.
- `needs-info`: waiting on the reporter for more information.
- `ready-for-agent`: fully specified, ready for an agent to implement without a person.
- `ready-for-human`: needs human implementation or a human decision.
- `wontfix`: will not be actioned.
