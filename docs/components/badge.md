<script setup lang="ts">
import BadgeVariants from '../.vitepress/theme/demos/badge/variants.vue'
</script>

# Badge

`Badge` is a compact AHC-style metadata label: mono uppercase text on a soft tinted
surface with a hairline border, rounded to 6px. Use it for statuses, categories, and
inline metadata that should read like a clinical report tag.

```vue
<script setup lang="ts">
import { Badge } from '@myghf/ui'
</script>

<template>
  <Badge>Default</Badge>
  <Badge variant="success">Stable</Badge>
  <Badge variant="destructive">Critical</Badge>
  <Badge variant="outline">Cardiology</Badge>
</template>
```

## Examples

### Variants

All eight tonal variants are soft tinted metadata labels: `default` and `secondary` use
the two brand scales, while `success`, `warning`, `info`, `destructive`, `accent` and
`outline` cover statuses and neutral metadata. Every variant pairs its light tint with a
`dark:` treatment.

<Demo>
  <BadgeVariants />
</Demo>

<<< ../.vitepress/theme/demos/badge/variants.vue

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'default' \| 'secondary' \| 'outline' \| 'success' \| 'warning' \| 'info' \| 'destructive' \| 'accent'` | `'default'` | Tonal style. Every variant is a soft tinted label with a paired `dark:` treatment; `default`/`secondary` use the primary and secondary brand scales. |
| `class` | `string` | — | Merged onto the root `<span>` via `cn`, so utilities can be added or overridden. |

## Slots

| Slot | Description |
| --- | --- |
| `default` | Badge label text (and optional inline icon, sized to 12px). |

## Accessibility

- Badges are inline text, not interactive controls. Do not attach click handlers to a
  `Badge`; use a `Button` when the action is clickable.
- Every variant carries explicit text colors in light and dark, and `dark:` variants for
  every brand tint (`darkCoverage` guard).

## Dark mode & RTL

- Every variant has `dark:` tint classes; the outline variant uses semantic `border-border`,
  `bg-surface`, and `text-foreground/80`.
- Badges use symmetric padding and no physical direction utilities, so they mirror cleanly
  in RTL.
