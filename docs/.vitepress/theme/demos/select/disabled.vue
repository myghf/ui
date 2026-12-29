<script setup lang="ts">
import { ref } from 'vue'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@myghf/ui'

const unit = ref<string | null>('cardiology')
const options = [
  { label: 'Cardiology', value: 'cardiology' },
  { label: 'Neurology', value: 'neurology' },
  { label: 'Oncology', value: 'oncology' },
]
</script>

<template>
  <div class="w-64">
    <Select v-model="unit" disabled>
      <SelectTrigger aria-label="Locked unit">
        <SelectValue placeholder="Choose a unit" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem v-for="item in options" :key="item.value" :value="item.value">
          {{ item.label }}
        </SelectItem>
      </SelectContent>
    </Select>
  </div>
</template>
