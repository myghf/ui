<script setup lang="ts">
import { ref } from 'vue'
import { FormField, Password } from '@myghf/ui'

const invalid = ref('short')
const locked = ref('AswanHeart2026!')
</script>

<template>
  <div class="grid max-w-md gap-6">
    <FormField label="New password" description="At least 12 characters." error="Use at least 12 characters." required>
      <Password v-model="invalid" invalid placeholder="Enter a password" />
    </FormField>

    <FormField label="Locked password" description="Managed by your administrator.">
      <Password v-model="locked" disabled />
    </FormField>
  </div>
</template>
