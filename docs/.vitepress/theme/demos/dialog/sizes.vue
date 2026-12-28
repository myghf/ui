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
} from '@myghf/ui'

type DialogWidth = 'sm' | 'md' | 'lg' | 'xl'

const open = ref(false)
const width = ref<DialogWidth>('md')
const widths: DialogWidth[] = ['sm', 'md', 'lg', 'xl']
const widthClasses: Record<DialogWidth, string> = {
  sm: 'max-w-sm',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
  xl: 'max-w-4xl',
}

function openWith(next: DialogWidth) {
  width.value = next
  open.value = true
}
</script>

<template>
  <ClientOnly>
    <div class="flex flex-wrap gap-2">
      <Button v-for="w in widths" :key="w" variant="outline" @click="openWith(w)">
        {{ w }}
      </Button>
    </div>

    <Dialog v-model:open="open">
      <DialogContent :class="widthClasses[width]">
        <DialogHeader>
          <DialogTitle>Width: {{ width }}</DialogTitle>
          <DialogDescription>The panel max-width follows the class you pass.</DialogDescription>
        </DialogHeader>
        <p class="text-sm text-muted">
          <code>sm</code> → <code>max-w-sm</code>, <code>md</code> → <code>max-w-lg</code>,
          <code>lg</code> → <code>max-w-2xl</code>, <code>xl</code> → <code>max-w-4xl</code>.
        </p>
        <DialogFooter>
          <Button variant="outline" @click="open = false">Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>

    <template #fallback>
      <span class="text-sm text-muted">Loading dialog…</span>
    </template>
  </ClientOnly>
</template>
