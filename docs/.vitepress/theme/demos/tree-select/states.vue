<script setup lang="ts">
import { ref } from 'vue'
import { TreeSelect, type TreeNode } from '@myghf/ui'

const nodes: TreeNode[] = [
  {
    value: 'cardiology',
    label: 'Cardiology',
    children: [
      { value: 'echo', label: 'Echocardiography' },
      { value: 'ecg', label: 'ECG' },
    ],
  },
  {
    value: 'radiology',
    label: 'Radiology',
    children: [
      { value: 'mri', label: 'MRI' },
      { value: 'ct', label: 'CT scan' },
    ],
  },
]

const compact = ref<string[]>(['echo'])
const parents = ref<string[]>(['cardiology'])
const locked = ref<string[]>(['mri'])
</script>

<template>
  <div class="grid max-w-sm gap-5">
    <div class="grid gap-1.5">
      <span class="text-sm font-medium text-foreground">Compact with custom filter label</span>
      <TreeSelect
        v-model="compact"
        :nodes="nodes"
        size="sm"
        filter-placeholder="Filter services…"
        placeholder="Choose services"
      />
    </div>

    <div class="grid gap-1.5">
      <span class="text-sm font-medium text-foreground">Parent keys selectable</span>
      <TreeSelect
        v-model="parents"
        :nodes="nodes"
        :leaf-only="false"
        placeholder="Choose groups or services"
      />
    </div>

    <div class="grid gap-1.5">
      <span class="text-sm font-medium text-foreground">Disabled</span>
      <TreeSelect v-model="locked" :nodes="nodes" disabled placeholder="Selection locked" />
    </div>
  </div>
</template>
