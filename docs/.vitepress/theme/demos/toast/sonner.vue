<script setup lang="ts">
import { Button, Toaster } from '@myghf/ui'
import { toast } from 'vue-sonner'

function showSuccess() {
  toast.success('Saved', { description: 'Your changes were saved.' })
}

function showError() {
  toast.error('Upload failed', { description: 'Check your connection and retry.' })
}

function showWarning() {
  toast.warning('Unsaved changes', { description: 'Save before leaving.' })
}

function showInfo() {
  toast.info('Heads up', { description: 'A new result is available.' })
}
</script>

<template>
  <ClientOnly>
    <Toaster />

    <div class="flex flex-wrap gap-2">
      <Button variant="outline" size="sm" @click="showSuccess()">Success</Button>
      <Button variant="outline" size="sm" @click="showError()">Error</Button>
      <Button variant="outline" size="sm" @click="showWarning()">Warning</Button>
      <Button variant="outline" size="sm" @click="showInfo()">Info</Button>
      <Button variant="ghost" size="sm" @click="toast.dismiss()">Dismiss all</Button>
    </div>

    <template #fallback>
      <span class="text-sm text-muted">Loading toasts…</span>
    </template>
  </ClientOnly>
</template>
