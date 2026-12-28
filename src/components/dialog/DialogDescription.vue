<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { DialogDescription, type DialogDescriptionProps } from 'reka-ui'
import { cn } from '../../lib/cn'

const props = defineProps<DialogDescriptionProps & { class?: HTMLAttributes['class'] }>()
</script>

<template>
  <DialogDescription
    v-bind="props"
    :class="cn('text-sm leading-relaxed text-muted', props.class)"
  >
    <slot />
  </DialogDescription>
</template>
