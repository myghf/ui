<script setup lang="ts">
import { ref } from 'vue'
import { Checkbox, FormField } from '@myghf/ui'

const consent = ref(false)
const reminders = ref(true)
</script>

<template>
  <div class="grid max-w-sm gap-6">
    <FormField
      label="Patient consent"
      description="Required before sharing records with the care team."
      error="Consent is required to continue."
      required
    >
      <div class="flex items-center gap-2 text-sm text-foreground">
        <Checkbox v-model="consent" />
        I consent to share my records
      </div>
    </FormField>

    <FormField label="Reminders" description="Sent by email or SMS.">
      <label class="flex items-center gap-2 text-sm text-foreground">
        <Checkbox v-model="reminders" />
        Send appointment reminders
      </label>
    </FormField>
  </div>
</template>
