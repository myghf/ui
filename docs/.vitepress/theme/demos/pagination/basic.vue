<script setup lang="ts">
import { computed, ref } from 'vue'
import { Pagination } from '@myghf/ui'

const items = Array.from({ length: 42 }, (_, index) => ({
  id: index + 1,
  label: `Patient ${String(index + 1).padStart(2, '0')}`,
  clinic: ['Cardiology', 'Radiology', 'Oncology'][index % 3],
}))

const pageIndex = ref(0)
const pageSize = 10

const visible = computed(() =>
  items.slice(pageIndex.value * pageSize, (pageIndex.value + 1) * pageSize),
)
</script>

<template>
  <div class="grid gap-3">
    <ul class="grid gap-1">
      <li
        v-for="item in visible"
        :key="item.id"
        class="flex items-center justify-between rounded-md border border-border bg-surface px-3 py-1.5 text-sm"
      >
        <span>{{ item.label }}</span>
        <span class="text-muted">{{ item.clinic }}</span>
      </li>
    </ul>

    <Pagination
      v-model:page-index="pageIndex"
      :page-size="pageSize"
      :total="items.length"
      show-first-last
    />
  </div>
</template>
