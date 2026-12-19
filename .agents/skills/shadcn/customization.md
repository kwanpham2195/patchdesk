# Customization & Theming

Components reference semantic CSS variables defined in `src/renderer/src/styles.css` (`:root` and `.dark`), mapped to Tailwind v4 utilities via `@theme inline`.

## Color variables

Each color follows the `name` / `name-foreground` pair in OKLCH (`--primary: oklch(0.205 0 0)`). Add custom variables to `src/renderer/src/styles.css` — never create a new CSS file:

```css
:root {
  --warning: oklch(0.84 0.16 84);
  --warning-foreground: oklch(0.28 0.07 46);
}
.dark {
  --warning: oklch(0.41 0.11 46);
  --warning-foreground: oklch(0.99 0.02 95);
}
@theme inline {
  --color-warning: var(--warning);
  --color-warning-foreground: var(--warning-foreground);
}
```

## Border radius

`--radius` controls border radius globally (`rounded-lg` = `var(--radius)`, `rounded-md` = `calc(var(--radius) - 2px)`).

## Customizing components

Prefer in order:

1. **Built-in variants:** `<Button variant="outline" size="sm">`.
2. **Layout `className`:** `<Card className="mx-auto max-w-md">`.
3. **Add a variant in `src/renderer/src/components/ui/`:** edit the `cva` definition (with maintainer approval).
4. **Wrapper components:** compose primitives with Base UI `render`:

```tsx
export function ConfirmDialog({ title, description, onConfirm, trigger }) {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={trigger} />
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm}>Confirm</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
```

## Checking for updates

Use `pnpm dlx shadcn@latest add <component> --dry-run` and `--diff <file>`. See [SKILL.md](./SKILL.md#updating-components).
