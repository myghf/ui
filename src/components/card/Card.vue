<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../lib/cn'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
</script>

<template>
  <div :class="cn('rounded-2xl border border-border bg-surface text-foreground shadow-sm', props.class)">
    <slot />
  </div>
</template>
