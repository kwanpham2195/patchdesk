# Styling & Customization

See [customization.md](../customization.md) for theming, CSS variables, and adding custom colors.

## Semantic colors

Use semantic tokens (`bg-primary text-primary-foreground`, `text-muted-foreground`, `text-destructive`) or `Badge` variants — never raw Tailwind palette colors (`bg-blue-500`, `text-gray-600`, `text-emerald-600`, `text-green-500`, `text-red-600`).

## Built-in variants first

Use component variants (`<Button variant="outline">`) instead of rebuilding styles through `className`.

## `className` for layout only

Use `className` for layout (`max-w-md`, `mx-auto`, `mt-4`), not overriding component colors or typography. Customize appearance in order: built-in variants, semantic color tokens, CSS variables in `src/renderer/src/styles.css`.

## Layout and utility shorthands

- **No `space-x-*` / `space-y-*`.** Use `flex flex-col gap-4` or `flex gap-2`.
- **Prefer `size-*` over equal `w-* h-*`.** `size-10`, not `w-10 h-10`.
- **Prefer `truncate`.** Not `overflow-hidden text-ellipsis whitespace-nowrap`.
- **No manual `dark:` color overrides.** Use semantic tokens.
- **Use `cn()` for conditional classes.** Not manual template-literal ternaries.
- **No manual `z-index` on overlay components.** `Dialog`, `Sheet`, `AlertDialog`, `DropdownMenu`, `Popover`, and `Tooltip` handle their own stacking.
