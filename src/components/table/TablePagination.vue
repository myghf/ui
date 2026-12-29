<script setup lang="ts">
import { useMyGhfConfig } from '../../lib/config'
import Pagination from '../pagination/Pagination.vue'

withDefaults(
  defineProps<{
    pageIndex: number
    pageSize: number
    total: number
    pageSizeOptions?: number[]
    rowsPerPageLabel?: string
    ofLabel?: string
    previousLabel?: string
    nextLabel?: string
  }>(),
  {
    pageSizeOptions: () => [5, 10, 20],
    rowsPerPageLabel: () => useMyGhfConfig().labels.rowsPerPage,
    ofLabel: () => useMyGhfConfig().labels.of,
    previousLabel: () => useMyGhfConfig().labels.previousPage,
    nextLabel: () => useMyGhfConfig().labels.nextPage,
  },
)

const emit = defineEmits<{
  'update:pageIndex': [value: number]
  'update:pageSize': [value: number]
}>()
</script>

<template>
  <Pagination
    :page-index="pageIndex"
    :page-size="pageSize"
    :total="total"
    :page-size-options="pageSizeOptions"
    :rows-per-page-label="rowsPerPageLabel"
    :of-label="ofLabel"
    :previous-label="previousLabel"
    :next-label="nextLabel"
    show-page-size
    show-range
    @update:page-index="emit('update:pageIndex', $event)"
    @update:page-size="emit('update:pageSize', $event)"
  />
</template>
