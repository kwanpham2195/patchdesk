# UI guide

Primitives live under `src/renderer/src/components/ui/`; tokens live in `src/renderer/src/styles.css`.

## Surfaces

Three layers, one shade lighter per step in both themes:

- Window/titlebar: `--shell`.
- Working area (`main` in `app-shell.tsx`): `--background`.
- Side columns and cards: `--card` (exception: Visited pull requests stays on `--shell` as window chrome).
- Raised box inside a card column (such as the Review details status block): `--muted`.

Do not skip a layer or invent a fourth shade.

## States and badges

- Show state as one `Badge` with tone from a plain function, never an inline `variant` at the call site.
- Not-run and Running Insights use one centred bordered `Empty`; failed runs stay an `Alert` so they can sit above a retained result.
- Default `<TabsList>` serves compact dialog switches (`change-intent-control.tsx`, `local-review-source-dialog.tsx`); `ghost` is the top strip and `line` is the secondary rail.

## Copy

The reader knows GitHub and AI tools. Descriptions must add a fact the title omits; do not narrate app internals, reassure, or repeat a fix beside the control that performs it.

- Avoid internal terms: `Electron process`, `projection`, `bounded`, `represented`, `alias manifest`.
- Status/error copy is one sentence: cause, and at most one action.
- Reuse `src/renderer/src/review-copy.ts` and `src/renderer/src/github-read-failure-copy.ts`.

## Pointers

- Layers: `docs/architecture.md`.
- Components: `shadcn` skill (`AGENTS.md`).
