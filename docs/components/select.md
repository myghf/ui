<script setup lang="ts">
import SelectBasic from '../.vitepress/theme/demos/select/basic.vue'
import SelectMultiple from '../.vitepress/theme/demos/select/multiple.vue'
import SelectFormField from '../.vitepress/theme/demos/select/form-field.vue'
import SelectDisabled from '../.vitepress/theme/demos/select/disabled.vue'
</script>

# Select

`Select` is a compound Reka UI select built from `Select`, `SelectTrigger`,
`SelectValue`, `SelectContent`, and `SelectItem`. It mirrors the AHC Analytics select:
a 38px rounded-xl trigger with a hairline border and shadow-xs, a portalled popper list
with a selected check, optional clear button, and form-field integration.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@myghf/ui'

const department = ref<string | null>(null)
</script>

<template>
  <Select v-model="department">
    <SelectTrigger clearable aria-label="Department">
      <SelectValue placeholder="Choose" />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="cardiology">Cardiology</SelectItem>
      <SelectItem value="radiology">Radiology</SelectItem>
    </SelectContent>
  </Select>
</template>
```

## Examples

### Single selection

`SelectTrigger` renders the combobox and chevron; `clearable` adds a sibling clear button
that emits `null` while a value is selected. `SelectValue` shows the selected item text or
the placeholder.

<Demo>
  <SelectBasic />
</Demo>

<<< ../.vitepress/theme/demos/select/basic.vue

### Multiple selection

Pass `multiple` to `Select` and bind an array. Reka UI keeps selected items in the listbox
and emits the new array on `update:modelValue`.

<Demo>
  <SelectMultiple />
</Demo>

<<< ../.vitepress/theme/demos/select/multiple.vue

### Form field integration and disabled options

Wrap the `Select` in [`FormField`](/components/form-field) to inherit `id`,
`aria-describedby`, `invalid`, and `required`; `SelectTrigger` reads the field context via
`useFieldControl`. Items can be individually `disabled`.

<Demo>
  <SelectFormField />
</Demo>

<<< ../.vitepress/theme/demos/select/form-field.vue

### Disabled select

Set `disabled` on the `Select` root to lock the trigger and prevent opening the listbox.

<Demo>
  <SelectDisabled />
</Demo>

<<< ../.vitepress/theme/demos/select/disabled.vue

## Parts

| Component | Description |
| --- | --- |
| `Select` | Root (`SelectRootProps`/emits): `modelValue`, `defaultValue`, `multiple`, `disabled`, `required`, `name`, `dir`. Provides the clear context (`null`) used by a clearable trigger and form-field `required` wiring. |
| `SelectTrigger` | Relative wrapper + combobox button (`h-9.5 rounded-xl border-border bg-surface shadow-xs`, blue focus ring). Props: all Reka `SelectTriggerProps` (including `asChild`/`as`, forwarded to the trigger; `asChild` renders the single slotted child) + `class`, `clearable`, `invalid`, `required`, `id`. Uses `useFieldControl` for `FormField` wiring. |
| `SelectValue` | Reka `SelectValue` wrapper; pass `placeholder`. |
| `SelectContent` | Portalled popper (`z-[100]`, `rounded-xl`, `border-border`, `bg-surface`, `shadow-lg`, max height 72, min width = trigger width, `p-1.5` viewport). Defaults `position="popper"`, `sideOffset=6`. Accepts `class` and Reka `SelectContent` props. |
| `SelectItem` | Reka `SelectItem` with `rounded-lg` row, highlighted `surface-muted`, and a trailing check in `primary-500`. Accepts Reka `SelectItemProps` + `class`. |

## Events

| Event | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `AcceptableValue \| AcceptableValue[] \| null` | Selected value(s); `null` when cleared from the trigger. |

## Accessibility

- Reka UI gives the trigger `role="combobox"`, the listbox keyboard navigation (arrows,
  typeahead, <kbd>Enter</kbd>, <kbd>Esc</kbd>), and a portalled popup that escapes
  overflow-clipped ancestors.
- Give the trigger a name with `aria-label` or `aria-labelledby`, or wrap it in a
  [`FormField`](/components/form-field) to inherit `id`, `aria-describedby`,
  `aria-invalid`, and `aria-required`.
- The clear button is a real `<button>` with `aria-label="Clear selection"`; it is a
  sibling of the trigger, not nested inside it, so pointerdown does not reopen the popup.
- Consumer `class` on `SelectTrigger` targets the combobox button (not the outer wrapper)
  and merges via `cn`.

## Dark mode & RTL

- Trigger, content, items, and check use semantic tokens (`bg-surface`, `border-border`,
  `text-foreground`, `text-muted`, `bg-surface-muted`, `text-primary-500`) so dark mode is
  automatic.
- Layout is logical: trigger padding (`ps-3 pe-3`, `pe-8` when clearable), clear button
  `end-2`, item `ps-2.5 pe-8`, and item indicator `end-2.5`, so the control mirrors under
  RTL.
