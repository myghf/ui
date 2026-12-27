<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '../../lib/cn'

const props = withDefaults(defineProps<{ clickable?: boolean }>(), { clickable: false })

const classes = computed(() =>
  cn(
    'border-b border-border transition-colors hover:bg-surface-muted/45 data-[state=selected]:bg-surface-muted',
    props.clickable && 'cursor-pointer',
  ),
)
</script>

<template>
  <tr :class="classes">
    <slot />
  </tr>
</template>
