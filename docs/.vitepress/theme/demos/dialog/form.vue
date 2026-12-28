<script setup lang="ts">
import { ref } from 'vue'
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  FormField,
  Input,
  Label,
  Textarea,
} from '@myghf/ui'

const open = ref(false)
const name = ref('')
const notes = ref('')

function save() {
  open.value = false
}
</script>

<template>
  <ClientOnly>
    <Dialog v-model:open="open">
      <DialogTrigger as-child>
        <Button variant="outline">Edit note</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit clinical note</DialogTitle>
          <DialogDescription>Update the note before saving the visit.</DialogDescription>
        </DialogHeader>

        <div class="grid gap-4">
          <FormField label="Patient name" required>
            <Input v-model="name" placeholder="Amina Farouk" />
          </FormField>
          <div class="grid gap-2">
            <Label for="dialog-note">Note</Label>
            <Textarea id="dialog-note" v-model="notes" rows="3" placeholder="Progress note" />
          </div>
        </div>

        <DialogFooter>
          <DialogClose as-child>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button @click="save">Save note</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>

    <template #fallback>
      <span class="text-sm text-muted">Loading dialog…</span>
    </template>
  </ClientOnly>
</template>
