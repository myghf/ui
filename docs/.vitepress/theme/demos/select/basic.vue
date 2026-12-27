<script setup lang="ts">
import { ref } from 'vue'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@myghf/ui'

const department = ref<string | null>(null)
const departments = [
  { label: 'Cardiology', value: 'cardiology' },
  { label: 'Radiology', value: 'radiology' },
  { label: 'Surgery', value: 'surgery' },
]
</script>

<template>
  <div class="w-64">
    <Select v-model="department">
      <SelectTrigger clearable aria-label="Department">
        <SelectValue placeholder="Choose a department" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem v-for="item in departments" :key="item.value" :value="item.value">
          {{ item.label }}
        </SelectItem>
      </SelectContent>
    </Select>
  </div>
</template>
