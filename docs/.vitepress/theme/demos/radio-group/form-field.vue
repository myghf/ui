<script setup lang="ts">
import { ref } from 'vue'
import { FormField, RadioGroup } from '@myghf/ui'

const priority = ref('normal')
const options = [
  { label: 'Low', value: 'low' },
  { label: 'Normal', value: 'normal' },
  { label: 'High', value: 'high' },
]
</script>

<template>
  <div class="max-w-md">
    <FormField
      label="Triage priority"
      description="Choose the urgency of the referral."
      required
    >
      <RadioGroup v-model="priority" :options="options">
        <template #option="{ label, option }">
          <span :class="option.disabled ? 'text-muted' : undefined">{{ label }}</span>
        </template>
      </RadioGroup>
    </FormField>
  </div>
</template>
