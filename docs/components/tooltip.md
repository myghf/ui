<script setup lang="ts">
import TooltipBasic from '../.vitepress/theme/demos/tooltip/basic.vue'
import TooltipHintDemo from '../.vitepress/theme/demos/tooltip/hint.vue'
</script>

# Tooltip

`Tooltip` shows a short label on hover and focus, built on reka-ui. Wrap a single focusable
element (a button, link, or icon) in the default slot; the trigger's attributes are merged onto
it.

```vue
<script setup lang="ts">
import { Button, Tooltip } from '@myghf/ui'
</script>

<template>
  <Tooltip text="Saves and closes">
    <Button>Save</Button>
  </Tooltip>
</template>
```

<Demo>
  <TooltipBasic />
</Demo>

<<< ../.vitepress/theme/demos/tooltip/basic.vue

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | — | Tooltip text. Falls back to the `content` slot. |
| `side` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'top'` | Preferred side. |
| `align` | `'start' \| 'center' \| 'end'` | `'center'` | Alignment along the side. |
| `sideOffset` | `number` | `6` | Gap from the trigger, in pixels. |
| `delayDuration` | `number` | `300` | Milliseconds before it opens on hover. |

## Slots

| Slot | Description |
| --- | --- |
| `default` | The trigger element (exactly one focusable node). |
| `content` | Overrides the `text` prop with rich content. |

## Accessibility

- reka-ui wires `aria-describedby` from the trigger to the tooltip and exposes the content with
  `role="tooltip"`; it opens on both hover and keyboard focus, and closes on <kbd>Esc</kbd>.
- The tooltip is supplementary: never put essential information in it. The trigger must already
  make sense on its own (e.g. an icon-only button with an `aria-label`).

## Dark mode & RTL

- Both `Tooltip` and `TooltipHint` use the AHC dark recipe: `bg-foreground`,
  `text-background`, `rounded-lg`, `max-w-xs`, `px-2.5 py-1.5`, `text-xs font-medium`,
  `shadow-md`, `z-[110]`, with a `fill-foreground` arrow and `animate-pop-in` motion
  (reduced-motion safe). Positioning comes from Reka's popper, which resolves the document
  direction and mirrors under `dir="rtl"`.

## TooltipHint (AHC drop-in)

`TooltipHint` mirrors the AHC Analytics tooltip helper: pass `text`, an optional `side`, and
a `delay` in milliseconds (default `250`), and put the single focusable trigger in the
default slot. Use the `content` slot to override the tooltip body.

```vue
<script setup lang="ts">
import { Button, TooltipHint } from '@myghf/ui'
</script>

<template>
  <TooltipHint text="Saves and closes" side="top" :delay="250">
    <Button>Save</Button>
  </TooltipHint>
</template>
```

Both `Tooltip` and `TooltipHint` render on the AHC dark tooltip surface: `bg-foreground`,
`text-background`, `rounded-lg`, `max-w-xs`, `px-2.5 py-1.5`, `text-xs font-medium`,
`shadow-md`, `z-[110]`, with a 9×5 arrow and `animate-pop-in` motion (reduced-motion safe).

<Demo>
  <TooltipHintDemo />
</Demo>

<<< ../.vitepress/theme/demos/tooltip/hint.vue
