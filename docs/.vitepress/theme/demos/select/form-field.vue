<script setup lang="ts">
import { ref } from 'vue'
import {
  FormField,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@myghf/ui'

const unit = ref<string | null>(null)
const units = [
  { label: 'Cardiology', value: 'cardiology' },
  { label: 'Neurology', value: 'neurology' },
  { label: 'Oncology', value: 'oncology' },
  { label: 'Surgery', value: 'surgery', disabled: true },
]
</script>

<template>
  <div class="max-w-sm">
    <FormField
      label="Unit"
      description="Used for filtering dashboard cards."
      error="Choose a unit to continue."
      required
    >
      <Select v-model="unit">
        <SelectTrigger clearable aria-label="Unit">
          <SelectValue placeholder="Pick a unit" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem
            v-for="item in units"
            :key="item.value"
            :value="item.value"
            :disabled="item.disabled"
          >
            {{ item.label }}
          </SelectItem>
        </SelectContent>
      </Select>
    </FormField>
  </div>
</template>
