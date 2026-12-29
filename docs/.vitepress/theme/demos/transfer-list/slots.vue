<script setup lang="ts">
import { ref } from 'vue'
import { TransferList } from '@myghf/ui'

const ordered = ref<string[]>(['ecg'])
const options = [
  { value: 'echo', label: 'Echocardiography' },
  { value: 'ecg', label: 'ECG' },
  { value: 'mri', label: 'MRI' },
  { value: 'ct', label: 'CT scan' },
]
</script>

<template>
  <div class="max-w-2xl">
    <TransferList
      v-model="ordered"
      :options="options"
      source-label="Available services"
      target-label="Ordered"
    >
      <template #source-header>
        <span class="flex items-center gap-1.5">Available services</span>
      </template>
      <template #target-header>
        <span class="flex items-center gap-1.5">Ordered ({{ ordered.length }})</span>
      </template>
      <template #item="{ option }">
        <span class="flex items-center justify-between gap-2">
          <span>{{ option.label }}</span>
          <code class="text-[0.7rem] text-muted">{{ option.value }}</code>
        </span>
      </template>
    </TransferList>
  </div>
</template>
