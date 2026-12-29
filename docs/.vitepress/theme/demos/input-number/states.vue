<script setup lang="ts">
import { ref } from 'vue'
import { InputNumber } from '@myghf/ui'

const small = ref<number | null>(4)
const budget = ref<number | null>(1250)
const invalid = ref<number | null>(120)
const disabled = ref<number | null>(12)
</script>

<template>
  <div class="grid max-w-xs gap-4">
    <InputNumber v-model="small" size="sm" show-buttons aria-label="Small quantity" />
    <InputNumber v-model="budget" size="lg" prefix="$" suffix="/mo" aria-label="Monthly budget" />
    <InputNumber
      v-model="invalid"
      :min="0"
      :max="100"
      invalid
      show-buttons
      aria-label="Out-of-range dose"
    />
    <InputNumber v-model="disabled" disabled aria-label="Locked quantity" />
  </div>
</template>
