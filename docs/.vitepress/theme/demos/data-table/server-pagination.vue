<script setup lang="ts">
import { computed, ref } from 'vue'
import { createColumnHelper } from '@tanstack/vue-table'
import { DataTable, type DataTableFeatures } from '@myghf/ui'

interface Referral {
  id: string
  patient: string
  unit: string
}

const units = ['Cardiology', 'Neurology', 'Oncology', 'Paediatrics']
const allRows: Referral[] = Array.from({ length: 42 }, (_, index) => ({
  id: `r${index + 1}`,
  patient: `Patient ${String(index + 1).padStart(2, '0')}`,
  unit: units[index % units.length],
}))

const columnHelper = createColumnHelper<DataTableFeatures, Referral>()
const columns = columnHelper.columns([
  columnHelper.accessor('patient', { header: 'Patient' }),
  columnHelper.accessor('unit', { header: 'Unit' }),
])
const getRowId = (row: Referral) => row.id

const pageIndex = ref(0)
const pageSize = ref(5)
const total = allRows.length
const pageRows = computed(() =>
  allRows.slice(pageIndex.value * pageSize.value, (pageIndex.value + 1) * pageSize.value),
)
</script>

<template>
  <div class="space-y-3">
    <DataTable
      v-model:page-index="pageIndex"
      v-model:page-size="pageSize"
      :data="pageRows"
      :columns="columns"
      :get-row-id="getRowId"
      :row-count="total"
      manual
    />
    <p class="text-sm text-muted">
      Page {{ pageIndex + 1 }} · server returned {{ pageRows.length }} of {{ total }} records
    </p>
  </div>
</template>
