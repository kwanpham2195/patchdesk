---
name: diffs
description:
  Use when an app uses @pierre/diffs to render code files, diffs, patches, merge
  conflicts, or CodeView review surfaces in React, including workers,
  annotations, selection, and custom Shiki languages or themes.
---

# `@pierre/diffs`

Use `@pierre/diffs` to render syntax-highlighted files and diffs, with `@pierre/diffs/react` and `@pierre/diffs/worker` as needed.

## Select an API reference

| Surface                                                      | Reference                                              |
| ------------------------------------------------------------ | ------------------------------------------------------ |
| Root components, parsing, and file extension APIs            | [Core API](references/api-core.md)                     |
| Languages, themes, highlighter state, and streams            | [Highlighting API](references/api-highlighting.md)     |
| Renderers, managers, DOM helpers, comparisons, and constants | [Low-level rendering API](references/api-rendering.md) |
| Shared data, option, render, and selection types             | [Shared types](references/api-types.md)                |
| `@pierre/diffs/react`                                        | [React API](references/api-react.md)                   |
| `@pierre/diffs/worker` and worker scripts                    | [Worker API](references/api-worker.md)                 |

## Select a recipe

| Task                               | Recipe                                                                   |
| ---------------------------------- | ------------------------------------------------------------------------ |
| Render a file or diff in React     | [Render with React](references/recipe-react.md)                          |
| Build a virtualized review surface | [Use CodeView](references/recipe-code-view.md)                           |
| Highlight through a worker pool    | [Use workers](references/recipe-workers.md)                              |
| Add line annotations and selection | [Add annotations and selection](references/recipe-annotations.md)        |
| Register a Shiki language or theme | [Register custom highlighting](references/recipe-custom-highlighting.md) |
