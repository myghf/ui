---
'@myghf/ui': minor
---

Add a standalone `Pagination` component

- New `Pagination` export: controlled page navigation (`v-model:page-index`) with a windowed
  page list, previous/next buttons, optional first/last buttons, range text, and rows-per-page
  select. Labels use the shared config and can be overridden per instance.
- `TablePagination` now composes `Pagination`, and `DataTable` continues to render it for both
  client-side pagination (`paginate`) and server-side mode (`manual` + `rowCount`).
- Add `pagination`, `firstPage`, and `lastPage` labels to the config provider (English and Arabic).
