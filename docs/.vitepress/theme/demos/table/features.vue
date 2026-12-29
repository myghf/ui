<script setup lang="ts">
import { ref } from 'vue'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@myghf/ui'

const selected = ref<number | null>(null)
const rows = [
  { id: 1, patient: 'Amina Farouk', clinic: 'Cardiology', note: 'Follow-up in two weeks after the latest echocardiogram.' },
  { id: 2, patient: 'Youssef Kamal', clinic: 'Radiology', note: 'Awaiting the chest CT report from the evening shift.' },
  { id: 3, patient: 'Layla Hassan', clinic: 'Oncology', note: 'Pre-op bloods completed; review before admission.' },
]
</script>

<template>
  <div class="space-y-3">
    <Table contained size="sm">
      <TableHeader>
        <TableRow>
          <TableHead sort-direction="ascending">Patient</TableHead>
          <TableHead align="center">Clinic</TableHead>
          <TableHead align="end">Note</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow
          v-for="row in rows"
          :key="row.id"
          clickable
          @click="selected = row.id"
        >
          <TableCell>{{ row.patient }}</TableCell>
          <TableCell align="center">{{ row.clinic }}</TableCell>
          <TableCell align="end" truncate class="max-w-52">{{ row.note }}</TableCell>
        </TableRow>
      </TableBody>
    </Table>

    <p class="text-sm text-muted">
      {{ selected ? `Selected row #${selected}` : 'Contained, compact table with aligned headers and a clickable row.' }}
    </p>
  </div>
</template>
