<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { DropdownMenuLabel as RekaLabel } from 'reka-ui'
import { cn } from '../../lib/cn'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()

const classes = computed(() =>
  cn(
    'px-2.5 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted',
    typeof props.class === 'string' ? props.class : undefined,
  ),
)
</script>

<template>
  <RekaLabel :class="classes">
    <slot />
  </RekaLabel>
</template>
