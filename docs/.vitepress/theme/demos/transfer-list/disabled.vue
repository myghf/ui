<script setup lang="ts">
import { ref } from 'vue'
import { TransferList } from '@myghf/ui'

const ordered = ref<string[]>(['ecg'])
const options = [
  { value: 'echo', label: 'Echocardiography' },
  { value: 'ecg', label: 'ECG' },
  { value: 'mri', label: 'MRI' },
]
</script>

<template>
  <div class="max-w-2xl">
    <TransferList
      v-model="ordered"
      :options="options"
      source-label="Available services"
      target-label="Ordered"
      disabled
    />
    <p class="mt-3 text-sm text-muted">Disabled: both panels and all move buttons are inert.</p>
  </div>
</template>
