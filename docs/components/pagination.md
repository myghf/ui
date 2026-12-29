<script setup lang="ts">
import BasicDemo from '../.vitepress/theme/demos/pagination/basic.vue'
import RangeDemo from '../.vitepress/theme/demos/pagination/with-range.vue'
</script>

# Pagination

`Pagination` is a standalone, controlled page navigator for any list, card grid, or custom
view. It is the shared primitive behind [`TablePagination`](/components/table#tablepagination)
and [`DataTable`](/components/data-table#pagination-and-server-side-mode) pagination, and it
works for both client-side slices and server-side pages.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Pagination } from '@myghf/ui'

const pageIndex = ref(0)
</script>

<template>
  <Pagination v-model:page-index="pageIndex" :page-size="10" :total="42" />
</template>
```

## Examples

### Page window and edge jump buttons

Numbered buttons are windowed around the current page. Set `showFirstLast` to add
first-page and last-page buttons when the range is long.

<Demo>
  <BasicDemo />
</Demo>

<<< ../.vitepress/theme/demos/pagination/basic.vue

### With a range and rows-per-page select

`showRange` renders the visible row range, and `showPageSize` renders the rows-per-page
select bound to `v-model:page-size`.

<Demo>
  <RangeDemo />
</Demo>

<<< ../.vitepress/theme/demos/pagination/with-range.vue

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `pageIndex` | `number` | `0` | 0-based index of the current page. Bind with `v-model:page-index`. |
| `pageSize` | `number` | `10` | Rows per page. Bind with `v-model:page-size`. |
| `total` | `number` | `0` | Total number of rows across all pages. |
| `pageSizeOptions` | `number[]` | `[5, 10, 20]` | Options shown in the rows-per-page select. |
| `showPageSize` | `boolean` | `false` | Render the rows-per-page select. |
| `showRange` | `boolean` | `false` | Render the visible row range (`1–10 of 42`). |
| `showFirstLast` | `boolean` | `false` | Render first-page and last-page buttons. |
| `windowSize` | `number` | `5` | Number of numbered page buttons in the window. |
| `paginationLabel` | `string` | `'Pagination'` | Accessible name for the `<nav>` landmark. |
| `rowsPerPageLabel` | `string` | `'Rows per page'` | Label beside the rows-per-page select. |
| `ofLabel` | `string` | `'of'` | Word between the visible range and the total. |
| `previousLabel` | `string` | `'Previous page'` | `aria-label` of the previous button. |
| `nextLabel` | `string` | `'Next page'` | `aria-label` of the next button. |
| `firstLabel` | `string` | `'First page'` | `aria-label` of the first button. |
| `lastLabel` | `string` | `'Last page'` | `aria-label` of the last button. |

Label props default to the nearest [`MyGhfConfig`](/guide/i18n) values and can be overridden
per instance.

## Events

| Event | Payload | Description |
| --- | --- | --- |
| `update:pageIndex` | `number` | Requested page change (0-based, clamped to the valid range). |
| `update:pageSize` | `number` | Requested page-size change from the rows-per-page select. |

## Slots

`Pagination` renders no slots.

## Exposed methods

None. `Pagination` does not call `defineExpose`.

## Accessibility

- The root is a `<nav>` landmark named by `paginationLabel` (default `'Pagination'`).
- Every control is a real `<button>`; the active page gets `aria-current="page"`.
- Previous/next and optional first/last buttons have `aria-label`s and are disabled at the
  first and last page.
- The rows-per-page control is a native `<select>` associated with `rowsPerPageLabel`.

## Dark mode & RTL

- Text, surfaces, borders, and focus rings use semantic tokens, so the control adapts to
  light and dark themes automatically.
- Flex layout and symmetric spacing are direction-neutral. Previous/next and first/last
  chevrons use `rtl:rotate-180`, so they point the correct way in RTL layouts.
