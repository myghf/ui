<script setup lang="ts">
import CardBasic from '../.vitepress/theme/demos/card/basic.vue'
</script>

# Card

The `Card` family provides AHC-style surfaces: a white `surface` panel with a hairline
border, 12px radius, and subtle shadow. Compose it from `Card`, `CardHeader`,
`CardTitle`, `CardDescription`, `CardContent`, and `CardFooter`.

```vue
<script setup lang="ts">
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@myghf/ui'
</script>

<template>
  <Card class="max-w-md">
    <CardHeader>
      <CardTitle>Referral volumes</CardTitle>
      <CardDescription>Cardiology procedures this quarter.</CardDescription>
    </CardHeader>
    <CardContent>Body content</CardContent>
    <CardFooter>
      <Button variant="outline" size="sm">Export</Button>
    </CardFooter>
  </Card>
</template>
```

## Examples

### Composed cards

Stack `CardHeader` (title + description), `CardContent`, and `CardFooter` actions. The
grid below shows two independent cards; each part accepts `class` for local overrides.

<Demo>
  <CardBasic />
</Demo>

<<< ../.vitepress/theme/demos/card/basic.vue

## Parts

| Component | Element | Recipe |
| --- | --- | --- |
| `Card` | `div` | `rounded-2xl border border-border bg-surface text-foreground shadow-sm` |
| `CardHeader` | `div` | `flex flex-col gap-1.5 p-5` |
| `CardTitle` | `h3` | `text-base font-semibold leading-none tracking-tight` |
| `CardDescription` | `p` | `text-sm text-muted` |
| `CardContent` | `div` | `p-5 pt-0` |
| `CardFooter` | `div` | `flex items-center gap-2 p-5 pt-0` |

Each part accepts `class` and merges it with `cn` so padding or layout utilities can be
overridden. `Card` and its parts are plain elements; they render whatever slots content you
pass and do not add extra landmarks.

## Accessibility

- Use a single `CardTitle` per card where the card has a heading; it renders an `<h3>`, so
  keep heading levels sensible in context.
- `CardDescription` renders a paragraph and uses the `muted` token, which is secondary text.
- If a card is clickable, wrap the interactive element in a link/button inside `CardContent`
  or `CardFooter` rather than making the whole card a click target with no keyboard focus.

## Dark mode & RTL

- Every part styles with semantic tokens (`bg-surface`, `border-border`, `text-foreground`,
  `text-muted`) so dark mode works automatically.
- The recipes use symmetric padding (`p-5`) and no directional utilities, so cards render
  identically in LTR and RTL.
