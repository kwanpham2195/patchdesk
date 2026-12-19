# Component Composition

## Items always inside their Group component

Never render items directly inside the content container:

| Item                                                       | Group               |
| ---------------------------------------------------------- | ------------------- |
| `SelectItem`, `SelectLabel`                                | `SelectGroup`       |
| `DropdownMenuItem`, `DropdownMenuLabel`, `DropdownMenuSub` | `DropdownMenuGroup` |
| `CommandItem`                                              | `CommandGroup`      |

## Callouts use `Alert`

```tsx
<Alert>
  <AlertTitle>Warning</AlertTitle>
  <AlertDescription>Something needs attention.</AlertDescription>
</Alert>
```

## Empty states use `Empty`

```tsx
<Empty>
  <EmptyHeader>
    <EmptyMedia variant="icon">
      <FolderIcon />
    </EmptyMedia>
    <EmptyTitle>No projects yet</EmptyTitle>
    <EmptyDescription>Get started by creating a new project.</EmptyDescription>
  </EmptyHeader>
  <EmptyContent>
    <Button>Create Project</Button>
  </EmptyContent>
</Empty>
```

## Choosing between overlay components

- Modal blocking the page: `Dialog`.
- Side panel: `Sheet`.
- Destructive or irreversible confirmation: `AlertDialog`.
- Lightweight anchored panel: `Popover`.
- Action menu: `DropdownMenu`.
- Hover hint: `Tooltip`.

## Overlays always need a Title

`DialogTitle`, `SheetTitle`, and `AlertDialogTitle` are required. Use `className="sr-only"` if visually hidden.

## `Card` structure

Use `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, and `CardFooter` rather than dumping everything in `CardContent`.

## `Button` has no `isPending` or `isLoading` prop

Compose with `Spinner`, `data-icon="inline-start"`, and `disabled`.

## `TabsTrigger` must be inside `TabsList`

Never render `TabsTrigger` directly inside `Tabs`.

## `Avatar` always needs `AvatarFallback`

Provide fallback text or initials for failed loads.

## Replace custom markup

| Avoid                             | Use             |
| --------------------------------- | --------------- |
| `<div className="border-t">`      | `<Separator />` |
| `<div className="animate-pulse">` | `<Skeleton />`  |
| Custom pill/status `<span>`       | `<Badge />`     |
