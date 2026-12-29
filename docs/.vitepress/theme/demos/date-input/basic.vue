<script setup lang="ts">
import { ref } from 'vue'
import { DateInput, FormField, Label } from '@myghf/ui'

const admissionDate = ref<string | null>('2026-12-27')
const requiredDate = ref<string | null>(null)
const dischargeDate = ref<string | null>('2026-12-29')
</script>

<template>
  <div class="grid max-w-sm gap-5">
    <FormField
      label="Admission date"
      description="Choose the date or type YYYY-MM-DD."
      required
    >
      <DateInput v-model="admissionDate" placeholder="YYYY-MM-DD" />
    </FormField>

    <div class="grid gap-2">
      <Label for="date-input-invalid">Required date (invalid example)</Label>
      <DateInput
        v-model="requiredDate"
        input-id="date-input-invalid"
        invalid
        placeholder="YYYY-MM-DD"
      />
      <p class="text-xs font-medium text-error-600">Enter a valid date.</p>
    </div>

    <div class="grid gap-2">
      <Label for="date-input-disabled">Discharge date (locked)</Label>
      <DateInput v-model="dischargeDate" input-id="date-input-disabled" disabled />
    </div>
  </div>
</template>
