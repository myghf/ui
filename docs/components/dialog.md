<script setup lang="ts">
import DialogBasic from '../.vitepress/theme/demos/dialog/basic.vue'
import DialogSizes from '../.vitepress/theme/demos/dialog/sizes.vue'
import DialogForm from '../.vitepress/theme/demos/dialog/form.vue'
</script>

# Dialog

The `Dialog` family wraps Reka UI's dialog primitives with the AHC analytics visual
language: a centered white panel with a 12px radius, a soft ink overlay, a hairline
border, and layered `shadow-lg`. Compose dialogs from `Dialog`, `DialogTrigger`,
`DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogFooter`, and
`DialogClose`.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@myghf/ui'

const open = ref(false)
</script>

<template>
  <Dialog v-model:open="open">
    <DialogTrigger as-child>
      <Button>Open dialog</Button>
    </DialogTrigger>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Publish changes</DialogTitle>
        <DialogDescription>This updates the live site.</DialogDescription>
      </DialogHeader>
      <DialogFooter>
        <Button variant="outline" @click="open = false">Cancel</Button>
        <Button @click="open = false">Publish</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
```

## Examples

### Basic dialog

`DialogTrigger` renders its child `as-child`, so the element you provide becomes the
trigger. `DialogContent` portals the overlay and panel to `document.body` and includes a
close button (top-right) by default.

<Demo>
  <DialogBasic />
</Demo>

<<< ../.vitepress/theme/demos/dialog/basic.vue

### Widths and footer actions

Pass a max-width utility through `DialogContent`'s `class` (for example `max-w-2xl`); the
default panel is `max-w-lg` and scrolls its body when content exceeds `90vh`.

<Demo>
  <DialogSizes />
</Demo>

<<< ../.vitepress/theme/demos/dialog/sizes.vue

### Controlled form dialog

Combine the compound parts with `FormField`, `Input`, `Textarea`, and `DialogClose` for a
controlled form modal. `DialogClose as-child` closes the dialog from any custom control.

<Demo>
  <DialogForm />
</Demo>

<<< ../.vitepress/theme/demos/dialog/form.vue

## Parts

| Component | Description |
| --- | --- |
| `Dialog` | Root (`v-model:open`, `default-open`, `modal`, etc. — Reka `DialogRoot` props/emits). |
| `DialogTrigger` | Trigger element; renders `as-child` when requested. |
| `DialogContent` | Portalled overlay (`bg-[#071817]/45 backdrop-blur-[2px]`) + centered panel (`rounded-2xl border border-border bg-surface p-6 shadow-lg`, `z-[60]`). Props: Reka `DialogContentProps` + `class` + `showClose` (default `true`). |
| `DialogHeader` | `flex flex-col gap-1.5 text-start`. |
| `DialogTitle` | `text-lg font-semibold leading-none tracking-tight text-foreground`. |
| `DialogDescription` | `text-sm leading-relaxed text-muted`. |
| `DialogFooter` | `flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end`. |
| `DialogClose` | Reka `DialogClose` wrapper for custom close controls. |

## Accessibility

- Reka UI gives the panel `role="dialog"` and `aria-modal="true"`, traps focus, and
  restores focus to the trigger on close.
- Always include a `DialogTitle` (or `aria-label` on `DialogContent`). Use
  `DialogDescription` for supporting copy; both wire `aria-labelledby` / `aria-describedby`.
- The built-in close button is a real `<button>` with `aria-label="Close dialog"`.
- Adding `persistent` to `DialogContent`'s class prevents Escape dismissal; overlay
  dismissal follows the `pointer-down-outside`/`interact-outside` events you handle.
- `Esc` closes the dialog and clicking the overlay dismisses it by default.

## Dark mode & RTL

- The overlay uses the ink tint `bg-[#071817]/45` with a 2px blur; the panel uses semantic
  tokens (`bg-surface`, `border-border`, `text-foreground`, `text-muted`), so both themes
  are covered.
- The panel is centered with direction-neutral `left-1/2 -translate-x-1/2`; the close
  button uses logical `end-4`, and headings/footers use logical alignment.
- Overlay and panel animate with `overlay-in` / `overlay-out` / `pop-in` and respect
  `motion-reduce:animate-none`.
