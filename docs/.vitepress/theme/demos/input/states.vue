<script setup lang="ts">
import { ref } from 'vue'
import { Input } from '@myghf/ui'

const locked = ref('Amina Farouk')
const reference = ref('MYG-001')
</script>

<template>
  <div class="grid max-w-md gap-4">
    <div class="grid gap-1.5">
      <label class="text-sm font-medium text-foreground" for="demo-input-locked">Patient</label>
      <Input id="demo-input-locked" v-model="locked" disabled />
    </div>

    <Input
      v-model="reference"
      leading-icon="search"
      trailing-icon="hash"
      placeholder="Search by reference"
      aria-label="Reference"
    />

    <Input
      v-model="reference"
      placeholder="Read-only lookup"
      readonly
      aria-label="Read-only lookup"
    />
  </div>
</template>
