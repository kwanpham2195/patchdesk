# Architecture

Owns process boundaries, layer authority, write rules, and invariants. Vocabulary: [glossary](product-description/glossary.md). Decisions: [docs/adr/](adr/).

## Authority and process overview

1. **GitHub** owns remote truth.
2. **Electron main process** owns all local authority: writes, native model runs, capability, storage.
3. **Renderer** is a sandboxed MVC view: it requests actions, re-validates every projection, and renders confirmed results — it never decides writes.

Model output is never authoritative by itself. Startup starts the loopback API with a per-launch capability, health-checks it with capability and renderer origin, and opens the window only when healthy (otherwise shows an error box and exits before any Review or GitHub write).

- **Login-shell import ([ADR 0038](adr/0038-import-provider-credentials-and-path-from-the-login-shell.md)):** runs beside startup; readers await the single import promise before reading imported `PATH` or provider values.
- **Coding-agent MCP ([ADR 0052](adr/0052-let-a-coding-agent-use-patchdesk-over-mcp.md)):** `patchdesk mcp` forwards each call over a Unix socket (`0700` dir) once login-shell import settles. The shim holds no state or authority; unreachable app returns `app_not_running` and never starts the app.

## Layers

Import boundaries are enforced by `scripts/check-layer-imports.mjs`.

| Layer               | Role                                                                 | Entrypoints                                                                                                                                  |
| ------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/main/`         | Composition root, sole Electron layer, Hono API, IPC, MCP listener   | `electron-main.ts`, `app-lifecycle.ts`, `local-api.ts`, `desktop-bridge.ts`, `preload.ts`, `ipc-contract.ts`, `mcp/`                         |
| `src/domain/`       | Pure types, branded IDs, parsers, state transitions, `Result<T, E>`  | `ids.ts`, `result.ts`, `review.ts`, `review-session.ts`, `insight-record.ts`, `local-draft.ts`                                               |
| `src/services/`     | Orchestration, write gates, coordinators, Insight runs, local Review | `review-write-gate.ts`, `review-operation-coordinator.ts`, `insight-run-coordinator.ts`, `dashboard-controller.ts`, `local-apply-service.ts` |
| `src/adapters/`     | GitHub HTTPS, atomic stores, process and Codex/Pi clients            | `github/`, `storage/json-file.ts`, `storage/patchdesk-paths.ts`, `process/`, `codex/`, `pi-cli/`                                             |
| `src/renderer/src/` | React MVC view on Base UI                                            | `flows/`, `api-client.ts`, `renderer-contracts.ts`, `components/`, `hooks/`                                                                  |
| `src/mcp/`          | Packaged stdio shim and setup/triage CLI                             | `main.ts`, `tool-manifest.ts`, `socket-client.ts`, `socket-protocol.ts`, `triage.ts`                                                         |

Adapter decisions: [ADR 0046](adr/0046-call-the-github-api-directly.md) (GitHub HTTPS), [ADR 0054](adr/0054-use-the-local-pi-cli-account.md) (Pi CLI), [ADR 0055](adr/0055-read-captured-insight-evidence-on-demand.md) (captured evidence).

- `src/mcp/main.ts` commands: `mcp`, `mcp --check`, `triage`, `setup status`, `setup add-repo`, `setup set-checkout`, `setup add-checkout`, and `setup relocate-checkout --repository-id <id> --cwd <path> --confirm`.
- **Thin adapters:** MCP tools and renderer routes call the same service; no validation, decision, or shaping lives in `src/main/mcp/` or `src/mcp/` that the route lacks.
- **Raw-parsing owners:** `DashboardController` and `ReviewDiffSourceService` own raw parsing for their deferred routes.
- **Open boundary debt:** [Issue #809](https://github.com/kwanpham2195/patchdesk/issues/809) tracks remaining service filesystem ops and adapter-to-service imports.

## Invariants

### Write authority and freshness

- GitHub writes require a current, non-stale, non-terminal session (`review-write-gate.ts`). Review-content writes (comment, publish, merge) require `Fresh` (`requireFresh`); PR metadata writes use `requireCurrentSession` ([ADR 0025](adr/0025-gate-label-writes-on-the-current-session.md), [ADR 0029](adr/0029-the-conversation-rail-owns-pull-request-metadata-writes.md)); Local Apply uses `requireFreshLocal` ([ADR 0050](adr/0050-review-sources-beyond-a-pull-request.md)); local draft edits name the displayed session with no freshness gate ([ADR 0051](adr/0051-review-local-changes-for-the-coding-agent.md)).
- `RevisionChanged` requires evidence-complete comparison; incomplete stays `Unavailable`.
- Merge and Published feedback deletion/dismissal require explicit confirmation.
- Confirmed writes run one read-only post-write reconciliation and never repeat. Outcome-unknown writes lock further writes for reconciliation and never retry automatically ([ADR 0035](adr/0035-reconcile-every-uncertain-github-write.md)). GitHub wins: never merge drafts or reconcile a pending review while locked.
- MCP tools write only Patchdesk state (Local snapshot git objects, `managedRefPrefix()` ref, cache worktree, Review record) — never Apply, Local drafts, or Insight runs.
- Apply on a shared local Review is the only write to the maintainer's checkout (`git apply` without `--index`, pre/post hashes, `requireFreshLocal`).

### Serialization

Four lock scopes — no lock-free mutation of a Review:

1. `ReviewOperationCoordinator` (per Review; non-waiting for commands).
2. `ReviewLifecycleGate` (durable lifecycle per profile).
3. `InboxRefreshCoordinator` (coalesces PR scans per profile).
4. `WatchedPullRequestService` `KeyedMutex` (per-profile watch, unwatch, poll saves).

### Observation and cancellation

- **Background observation never adopts a changed revision.** Workbench observation ([ADR 0017](adr/0017-separate-pr-reconciliation-from-revision-refresh-and-merge-confirmation.md), [ADR 0032](adr/0032-refresh-pull-requests-only-when-asked.md)) updates same-revision state only; watched-PR polling ([ADR 0045](adr/0045-poll-only-explicitly-watched-pull-requests.md)) is notification-only ([ADR 0044](adr/0044-notify-outside-the-window.md)). Only explicit Refresh adopts a new revision (local open and Apply also move a local Review).
- **Cancellation goes through `InsightRunCoordinator`.** Cancelling a local wait is insufficient. Pi's abort and owned-process checks do not prove detached Bash descendants stopped ([ADR 0055](adr/0055-read-captured-insight-evidence-on-demand.md)).

### Storage, execution, and observability

- **Durable stores:** reject sensitive values on read/write (fail closed) and quarantine corrupt files. Temp Codex home is a separate credential boundary ([ADR 0055](adr/0055-read-captured-insight-evidence-on-demand.md)).
- **Native Insights ([ADR 0056](adr/0056-run-insights-through-native-cli-accounts.md)):** fresh CLI sessions over captured evidence. The Analysis failed-read parser remains until a separate equivalence investigation establishes replacement evidence.
- **Paths and diagnostics:** `PatchdeskPaths` uses `patchdesk` roots when packaged and `patchdesk-dev` when unpackaged (`PATCHDESK_DEV_SHARED=1` opts out); `managedRefPrefix()` isolates refs the same way. Logs write to `logs/patchdesk.jsonl` under the active data root; `GET /v1/diagnostics` serves redacted activity in `DiagnosticsModal`.

### Testing

Tests are reproducible and local-only (no external resources, GitHub accounts, or network). No assistive-technology lane ([ADR 0034](adr/0034-target-sighted-keyboard-and-mouse-users.md)).
