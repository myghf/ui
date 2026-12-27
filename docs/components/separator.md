# Separator

`Separator` is a hairline divider built on Reka UI's `Separator`. It defaults to a
horizontal, decorative 1px line; set `orientation="vertical"` for a column divider.

```vue
<script setup lang="ts">
import { Separator } from '@myghf/ui'
</script>

<template>
  <div>
    <p>Passengers</p>
    <Separator class="my-4" />
    <p>Seats</p>
  </div>
</template>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Horizontal renders `h-px w-full`; vertical renders `h-full w-px`. |
| `decorative` | `boolean` | `true` | Reka UI's decorative flag. When false the separator is exposed with `role="separator"`. |
| `class` | `string` | — | Merged onto the root via `cn`. |

## Accessibility

- The default `decorative` separator is hidden from assistive technology; it is purely
  visual spacing.
- Use `decorative="false"` when the separator conveys a meaningful grouping boundary.

## Dark mode & RTL

- Styling uses `bg-border`, which adapts to dark mode and has no directional properties,
  so it works identically in LTR and RTL.
