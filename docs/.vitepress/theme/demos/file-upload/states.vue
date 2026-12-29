<script setup lang="ts">
import { ref } from 'vue'
import { FileUpload, FormField } from '@myghf/ui'

const photo = ref<File[]>([])
const referral = ref<File[]>([])
const locked = ref<File[]>([])
</script>

<template>
  <div class="grid max-w-md gap-6">
    <FormField label="Profile photo" description="One image file, up to 2 MB." required>
      <FileUpload v-model="photo" accept="image/*" />
    </FormField>

    <FormField label="Referral letter" error="Attach a PDF or DOCX." required>
      <FileUpload v-model="referral" accept=".pdf,.docx" multiple />
    </FormField>

    <FormField label="Locked upload">
      <FileUpload v-model="locked" disabled />
    </FormField>
  </div>
</template>
