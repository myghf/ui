<script setup lang="ts">
import { computed, ref } from 'vue'
import { Pagination } from '@myghf/ui'

const rows = Array.from({ length: 57 }, (_, index) => ({
  id: index + 1,
  ref: `MYG-${String(index + 1).padStart(3, '0')}`,
  clinic: ['Cardiology', 'Radiology', 'Oncology'][index % 3],
}))

const pageIndex = ref(0)
const pageSize = ref(10)

const visible = computed(() =>
  rows.slice(pageIndex.value * pageSize.value, (pageIndex.value + 1) * pageSize.value),
)
</script>

<template>
  <div class="grid gap-3">
    <ul class="grid gap-1">
      <li
        v-for="row in visible"
        :key="row.id"
        class="flex items-center justify-between rounded-md border border-border bg-surface px-3 py-1.5 text-sm"
      >
        <span>{{ row.ref }}</span>
        <span class="text-muted">{{ row.clinic }}</span>
      </li>
    </ul>

    <Pagination
      v-model:page-index="pageIndex"
      v-model:page-size="pageSize"
      :total="rows.length"
      :page-size-options="[10, 20, 50]"
      show-range
      show-page-size
    />
  </div>
</template>
