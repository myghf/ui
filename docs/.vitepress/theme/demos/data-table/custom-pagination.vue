<script setup lang="ts">
import { ref } from 'vue'
import { createColumnHelper } from '@tanstack/vue-table'
import { DataTable, Pagination, type DataTableFeatures } from '@myghf/ui'

interface Referral {
  id: string
  patient: string
  unit: string
}

const units = ['Cardiology', 'Neurology', 'Oncology']
const data: Referral[] = Array.from({ length: 18 }, (_, index) => ({
  id: `r${index + 1}`,
  patient: `Patient ${index + 1}`,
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
</script>

<template>
  <DataTable
    v-model:page-index="pageIndex"
    v-model:page-size="pageSize"
    :data="data"
    :columns="columns"
    :get-row-id="getRowId"
    paginate
  >
    <template #pagination="{ pageIndex: index, pageSize: size, total }">
      <div class="flex flex-wrap items-center justify-between gap-3 px-3 py-2 text-sm text-muted">
        <span>{{ total }} referrals</span>
        <Pagination
          :page-index="index"
          :page-size="size"
          :total="total"
          show-first-last
          @update:page-index="pageIndex = $event"
        />
      </div>
    </template>
  </DataTable>
</template>
