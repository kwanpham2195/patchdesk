# shadcn CLI Reference (Patchdesk)

Configuration is read from `components.json`. Run commands with `pnpm dlx shadcn@latest`. Only use documented flags; the CLI auto-detects `pnpm` from `pnpm-lock.yaml`.

## `add` — Add or diff components

Use `--dry-run`, `--diff`, or `--view` before merging upstream changes; never fetch raw files from GitHub manually.

```bash
pnpm dlx shadcn@latest add <components...> [options]
```

| Flag          | Short | Description                                    |
| ------------- | ----- | ---------------------------------------------- |
| `--dry-run`   | —     | Preview files that would be added or modified  |
| `--diff`      | —     | Diff local file against upstream registry item |
| `--view`      | —     | Print registry item source without writing     |
| `--overwrite` | `-o`  | Overwrite existing files (requires approval)   |
| `--yes`       | `-y`  | Skip confirmation prompt                       |
| `--cwd <cwd>` | `-c`  | Working directory (default: current)           |
| `--path <p>`  | `-p`  | Target path override                           |
| `--silent`    | `-s`  | Mute output                                    |

## `search`, `view`, `docs`, `info`

```bash
pnpm dlx shadcn@latest search @shadcn -q "tooltip"   # find registry items (-t ui filters by type)
pnpm dlx shadcn@latest view @shadcn/button           # inspect an item before installing
pnpm dlx shadcn@latest docs button dialog select     # resolved documentation URLs
pnpm dlx shadcn@latest info --json                   # inspect components.json and resolved paths
```
