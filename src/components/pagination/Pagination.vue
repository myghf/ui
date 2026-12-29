<script setup lang="ts">
import { computed } from 'vue'
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from '@lucide/vue'
import Button from '../button/Button.vue'
import { useMyGhfConfig } from '../../lib/config'
import { pageRange, pageWindow, totalPages } from '../../lib/pagination'

const props = withDefaults(
  defineProps<{
    /** 0-based index of the current page. Bind with `v-model:page-index`. */
    pageIndex?: number
    pageSize?: number
    /** Total number of rows across all pages (client-side or from the server). */
    total?: number
    /** Choices shown in the rows-per-page select when `showPageSize` is set. */
    pageSizeOptions?: number[]
    /** Render the rows-per-page select. */
    showPageSize?: boolean
    /** Render the visible row range (for example `1–10 of 42`). */
    showRange?: boolean
    /** Render first-page and last-page buttons alongside previous/next. */
    showFirstLast?: boolean
    /** Number of numbered page buttons in the window. */
    windowSize?: number
    /** Accessible name for the pagination landmark. */
    paginationLabel?: string
    rowsPerPageLabel?: string
    ofLabel?: string
    previousLabel?: string
    nextLabel?: string
    firstLabel?: string
    lastLabel?: string
  }>(),
  {
    pageIndex: 0,
    pageSize: 10,
    total: 0,
    pageSizeOptions: () => [5, 10, 20],
    showPageSize: false,
    showRange: false,
    showFirstLast: false,
    windowSize: 5,
    paginationLabel: () => useMyGhfConfig().labels.pagination,
    rowsPerPageLabel: () => useMyGhfConfig().labels.rowsPerPage,
    ofLabel: () => useMyGhfConfig().labels.of,
    previousLabel: () => useMyGhfConfig().labels.previousPage,
    nextLabel: () => useMyGhfConfig().labels.nextPage,
    firstLabel: () => useMyGhfConfig().labels.firstPage,
    lastLabel: () => useMyGhfConfig().labels.lastPage,
  },
)

const emit = defineEmits<{
  'update:pageIndex': [value: number]
  'update:pageSize': [value: number]
}>()

const pageCount = computed(() => totalPages(props.total, props.pageSize))
const range = computed(() => pageRange(props.pageIndex, props.pageSize, props.total))
const pages = computed(() => pageWindow(props.pageIndex, pageCount.value, props.windowSize))

function goTo(index: number) {
  emit('update:pageIndex', Math.max(0, Math.min(index, pageCount.value - 1)))
}
</script>

<template>
  <nav
    :aria-label="paginationLabel"
    class="flex flex-wrap items-center justify-between gap-3 px-3 py-2 text-sm text-muted"
  >
    <div v-if="showPageSize" class="flex items-center gap-2">
      <span>{{ rowsPerPageLabel }}</span>
      <select
        :value="pageSize"
        :aria-label="rowsPerPageLabel"
        class="rounded-md border border-border bg-surface px-2 py-1 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
        @change="emit('update:pageSize', Number(($event.target as HTMLSelectElement).value))"
      >
        <option v-for="option in pageSizeOptions" :key="option" :value="option">{{ option }}</option>
      </select>
    </div>

    <div class="flex items-center gap-2">
      <span v-if="showRange">{{ range.from }}–{{ range.to }} {{ ofLabel }} {{ range.total }}</span>
      <div class="flex items-center gap-1">
        <Button
          v-if="showFirstLast"
          variant="ghost"
          size="icon-sm"
          :disabled="pageIndex <= 0"
          :aria-label="firstLabel"
          @click="goTo(0)"
        >
          <ChevronsLeft class="size-4 rtl:rotate-180" />
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          :disabled="pageIndex <= 0"
          :aria-label="previousLabel"
          @click="goTo(pageIndex - 1)"
        >
          <ChevronLeft class="size-4 rtl:rotate-180" />
        </Button>
        <Button
          v-for="page in pages"
          :key="page"
          :variant="page - 1 === pageIndex ? 'default' : 'ghost'"
          size="icon-sm"
          :aria-current="page - 1 === pageIndex ? 'page' : undefined"
          @click="goTo(page - 1)"
        >
          {{ page }}
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          :disabled="pageIndex >= pageCount - 1"
          :aria-label="nextLabel"
          @click="goTo(pageIndex + 1)"
        >
          <ChevronRight class="size-4 rtl:rotate-180" />
        </Button>
        <Button
          v-if="showFirstLast"
          variant="ghost"
          size="icon-sm"
          :disabled="pageIndex >= pageCount - 1"
          :aria-label="lastLabel"
          @click="goTo(pageCount - 1)"
        >
          <ChevronsRight class="size-4 rtl:rotate-180" />
        </Button>
      </div>
    </div>
  </nav>
</template>
