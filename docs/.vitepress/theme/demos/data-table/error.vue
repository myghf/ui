<script setup lang="ts">
import { ref } from 'vue'
import { createColumnHelper } from '@tanstack/vue-table'
import { Button, DataTable, type DataTableFeatures } from '@myghf/ui'

interface Referral {
  id: string
  patient: string
  clinic: string
}

const referrals: Referral[] = [
  { id: 'r1', patient: 'Amina Farouk', clinic: 'Cardiology' },
  { id: 'r2', patient: 'Youssef Kamal', clinic: 'Radiology' },
]

const columnHelper = createColumnHelper<DataTableFeatures, Referral>()
const columns = columnHelper.columns([
  columnHelper.accessor('patient', { header: 'Patient' }),
  columnHelper.accessor('clinic', { header: 'Clinic' }),
])
const getRowId = (row: Referral) => row.id

const error = ref('Could not load referrals. The server returned 503.')
</script>

<template>
  <div class="space-y-3">
    <DataTable
      :data="referrals"
      :columns="columns"
      :get-row-id="getRowId"
      :error="error || undefined"
    >
      <template #error>
        <div class="flex flex-col items-center gap-2 py-2">
          <span class="text-sm text-error-600">{{ error }}</span>
          <Button size="sm" variant="outline" @click="error = ''">Retry</Button>
        </div>
      </template>
    </DataTable>

    <Button v-if="!error" size="sm" variant="outline" @click="error = 'Could not load referrals. The server returned 503.'">
      Show error again
    </Button>
  </div>
</template>
