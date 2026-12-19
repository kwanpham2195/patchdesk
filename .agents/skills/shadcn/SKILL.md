---
name: shadcn
description: Manages shadcn/ui components in Patchdesk (Base UI, `base-nova`, Lucide icons, Vite SPA). Use when adding, updating, styling, or composing components under `src/renderer/src/components/ui/`.
user-invocable: false
---

# shadcn/ui (Patchdesk / Base UI)

Patchdesk uses `style: "base-nova"` (`@base-ui/react`), Lucide icons, and `src/renderer/src/styles.css` (`components.json`). Run CLI commands with `pnpm dlx shadcn@latest`.

## Base UI patterns

- **Custom triggers / elements (`render`).** Compose triggers with `render`, never extra wrapper elements:

  ```tsx
  <DialogTrigger render={<Button />}>Open</DialogTrigger>
  ```

- **Non-button `render` target (`nativeButton={false}`).** Add `nativeButton={false}` when `render` changes a button or trigger to `<a>`, `<span>`, or another non-button element:

  ```tsx
  <Button render={<a href="/docs" />} nativeButton={false}>
    Read the docs
  </Button>
  ```

- **`Select` requires `items`.** Pass `items` on the root, use `{ label, value: null }` for a placeholder, and position with `alignItemWithTrigger`:

  ```tsx
  const items = [
    { label: "Select a fruit", value: null },
    { label: "Apple", value: "apple" },
  ];

  <Select items={items}>
    <SelectTrigger>
      <SelectValue />
    </SelectTrigger>
    <SelectContent alignItemWithTrigger={false} side="bottom">
      <SelectGroup>
        {items.map((item) => (
          <SelectItem key={item.value} value={item.value}>
            {item.label}
          </SelectItem>
        ))}
      </SelectGroup>
    </SelectContent>
  </Select>;
  ```

  `Select` also supports `multiple`, render-function children on `SelectValue`, and object values with `itemToStringValue`.

- **`ToggleGroup` and `Accordion`.** Omit `type`; use `multiple` boolean for multi-select, and pass array values (`defaultValue={["daily"]}`, `value={[value]}`).
- **`Slider`.** Accepts a plain number for a single thumb (`defaultValue={50}`) or an array for ranges.

## Principles and rules

1. **Reuse existing primitives first.** Check `src/renderer/src/components/ui/` and `docs/ui-guide.md` before building custom markup.
2. **Built-in variants before `className` overrides.** Use `className` for layout only, semantic color tokens instead of raw palette colors, and `cn()` for conditional classes.
3. **Styling → [styling.md](./rules/styling.md).** No `space-x-*`/`space-y-*` (use `gap-*`), prefer `size-*` over equal `w-* h-*`, use `truncate`, avoid manual `dark:` overrides and overlay `z-index`.
4. **Forms → [forms.md](./rules/forms.md).** Use `FieldGroup` + `Field`, `InputGroup` + `InputGroupInput`/`InputGroupAddon`, `ToggleGroup` for 2–7 choices, `FieldSet` + `FieldLegend`, and `data-invalid`/`aria-invalid`.
5. **Composition → [composition.md](./rules/composition.md).** Items inside their `*Group`, `DialogTitle`/`SheetTitle` required, full `Card` composition, `Button` loading with `Spinner` + `data-icon` + `disabled`, `TabsTrigger` inside `TabsList`, `AvatarFallback` required, `Alert`/`Empty`/`Skeleton`/`Badge`/`Separator` over custom markup.
6. **Icons → [icons.md](./rules/icons.md).** `data-icon="inline-start|inline-end"` in `Button`, no sizing classes on icons inside components, pass icons as objects.

## Updating components

Never fetch raw files from GitHub manually; use the CLI:

1. `pnpm dlx shadcn@latest add <component> --dry-run`
2. `pnpm dlx shadcn@latest add <component> --diff <file>`
3. Merge upstream changes while preserving local edits. Never pass `--overwrite` without approval.

## References

- [cli.md](./cli.md) — `add`, `search`, `view`, `docs`, `info` flags
- [customization.md](./customization.md) — CSS variables, adding colors, extending primitives
- [rules/styling.md](./rules/styling.md), [rules/forms.md](./rules/forms.md), [rules/composition.md](./rules/composition.md), [rules/icons.md](./rules/icons.md)
