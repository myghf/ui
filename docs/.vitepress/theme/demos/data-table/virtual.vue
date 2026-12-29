<script setup lang="ts">
import { createColumnHelper } from '@tanstack/vue-table'
import { DataTable, type DataTableFeatures } from '@myghf/ui'

interface Referral {
  id: string
  patient: string
  unit: string
}

const data: Referral[] = Array.from({ length: 500 }, (_, index) => ({
  id: `r${index + 1}`,
  patient: `Patient ${String(index + 1).padStart(3, '0')}`,
  unit: ['Cardiology', 'Neurology', 'Oncology', 'Radiology'][index % 4],
}))

const columnHelper = createColumnHelper<DataTableFeatures, Referral>()
const columns = columnHelper.columns([
  columnHelper.accessor('patient', { header: 'Patient' }),
  columnHelper.accessor('unit', { header: 'Unit' }),
])
const getRowId = (row: Referral) => row.id
</script>

<template>
  <div class="space-y-3">
    <DataTable
      :data="data"
      :columns="columns"
      :get-row-id="getRowId"
      max-height="16rem"
      virtual
      :row-height="40"
    />
    <p class="text-sm text-muted">500 rows, only the visible window is rendered.</p>
  </div>
</template>
