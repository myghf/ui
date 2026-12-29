<script setup lang="ts">
import { ref } from 'vue'
import { Combobox, FormField } from '@myghf/ui'

const options = [
  { label: 'Cardiology', value: 'cardio' },
  { label: 'Neurology', value: 'neuro' },
  { label: 'Oncology', value: 'onco' },
]
const invalid = ref('')
const disabled = ref('cardio')
</script>

<template>
  <div class="grid max-w-md gap-5">
    <FormField label="Referring unit" description="Start typing to filter." error="Choose a unit." required>
      <Combobox
        v-model="invalid"
        :options="options"
        invalid
        size="sm"
        placeholder="Pick a unit"
      />
    </FormField>

    <div class="grid gap-1.5">
      <span class="text-sm font-medium text-foreground">Disabled</span>
      <Combobox v-model="disabled" :options="options" disabled placeholder="Selection locked" />
    </div>
  </div>
</template>
