<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { cn } from '../../lib/cn'

const props = withDefaults(
  defineProps<{
    striped?: boolean
    size?: 'sm' | 'default'
    contained?: boolean
    class?: HTMLAttributes['class']
  }>(),
  { size: 'default', contained: false },
)

const wrapperClasses = computed(() =>
  cn(
    'relative w-full overflow-auto',
    props.contained && 'overflow-hidden rounded-xl border border-border bg-surface',
    props.class,
  ),
)

const tableClasses = computed(() =>
  cn(
    'w-full caption-bottom text-sm text-foreground',
    props.size === 'sm' ? 'text-xs' : 'text-sm',
    props.striped && '[&_tbody>tr:nth-child(even)]:bg-surface-muted/40',
  ),
)
</script>

<template>
  <div :class="wrapperClasses">
    <table :class="tableClasses">
      <slot />
    </table>
  </div>
</template>
