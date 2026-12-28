<script setup lang="ts">
import { ref } from 'vue'
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@myghf/ui'

const open = ref(false)
const published = ref(false)

function publish() {
  open.value = false
  published.value = true
}
</script>

<template>
  <!-- Dialog portals need a browser, so keep the demo client-only. -->
  <ClientOnly>
    <Dialog v-model:open="open">
      <DialogTrigger as-child>
        <Button>Open dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Publish changes</DialogTitle>
          <DialogDescription>This will update the live site.</DialogDescription>
        </DialogHeader>
        <p class="text-sm text-muted">You can keep editing after publishing.</p>
        <DialogFooter>
          <Button variant="outline" @click="open = false">Cancel</Button>
          <Button @click="publish()">Publish</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>

    <p v-if="published" class="mt-3 text-sm text-muted">Published (demo only).</p>

    <template #fallback>
      <span class="text-sm text-muted">Loading dialog…</span>
    </template>
  </ClientOnly>
</template>
