# DateInput

`DateInput` is the AHC Analytics drop-in date field: an editable ISO `YYYY-MM-DD` input
with a trailing calendar button and a portalled popover calendar. It supports month,
year, and year-range views, a Today shortcut, Clear, typed ISO dates, `invalid` and
`disabled` states, and the AHC `data-testid` hooks.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { DateInput } from '@myghf/ui'

const date = ref<string | null>('2026-12-27')
</script>

<template>
  <DateInput v-model="date" input-id="procedure-date" placeholder="YYYY-MM-DD" />
</template>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `modelValue` | `string \| null` | `null` | Selected date as an ISO `YYYY-MM-DD` string, or `null` when empty. |
| `inputId` | `string` | — | `id` applied to the text input for external labels. |
| `disabled` | `boolean` | `false` | Disables the input, calendar trigger, and footer actions. |
| `invalid` | `boolean` | `false` | Applies the error border/ring and sets `aria-invalid`. Typing an unparseable value also marks the input invalid. |
| `placeholder` | `string` | `'YYYY-MM-DD'` | Placeholder shown when empty. |

## Events

| Event | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `string \| null` | Emitted with an ISO date on valid typed input, day/month selection, or Today; `null` on Clear or clearing the text. |

## Features & test hooks

- Open/close the popover from the calendar button (`data-testid="date-input-trigger"`),
  input focus/click, Escape, or outside click.
- Month, year, and year-range pickers: `date-input-month-trigger`,
  `date-input-months-year-trigger`, `date-input-prev-years`, `date-input-next-years`,
  `date-input-year-range`, `date-input-year-${year}`, `date-input-month-${n}`,
  `date-input-day-${iso}`.
- Footer: Today and Clear (Clear only shown when there is a value).

## Accessibility

- The input is a native text input with `inputmode="numeric"`, `maxlength="10"`, and
  `aria-haspopup="dialog"`; the calendar button has `aria-label="Open datepicker"`.
- The calendar lives in a Reka `Popover` anchored to the field; focus moves into the
  popover on open and returns on close.
- Provide a visible `<Label>` via `input-id` or an `aria-label`.

## Dark mode & RTL

- The popover uses `bg-surface`, `border-border`, `text-foreground`, `text-muted`, and
  `shadow-lg` with `z-[100]`, so it adapts to dark mode automatically.
- Selected days/months/years use `bg-primary-700 text-white` (AA-safe); today/current
  periods use the primary-50 tint with a dark-mode variant.
- Layout is logical (`end-1`, `pe-10`), so the trigger sits at the inline-end edge in RTL.
