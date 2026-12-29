<script setup lang="ts">
import { ref } from 'vue'
import { FormField, Textarea } from '@myghf/ui'

const note = ref('')
const summary = ref('')
</script>

<template>
  <div class="grid max-w-sm gap-6">
    <FormField
      label="Clinical note"
      description="Visible to the clinical team."
      error="A note is required."
      required
    >
      <Textarea v-model="note" placeholder="Add a note" />
    </FormField>

    <FormField label="Discharge summary">
      <Textarea v-model="summary" auto-resize :max-rows="4" placeholder="Type the summary…" />
    </FormField>
  </div>
</template>
