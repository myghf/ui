<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '../../lib/cn'

const props = withDefaults(
  defineProps<{
    sortDirection?: 'ascending' | 'descending' | 'none'
    width?: string
    align?: 'start' | 'center' | 'end'
  }>(),
  { align: 'start' },
)

const ariaSort = computed(() =>
  props.sortDirection && props.sortDirection !== 'none' ? props.sortDirection : undefined,
)
</script>

<template>
  <th
    scope="col"
    :aria-sort="ariaSort"
    :style="width ? { width } : undefined"
    :class="cn(
      'h-10 whitespace-nowrap px-3 text-start align-middle font-mono text-[0.68rem] font-medium uppercase tracking-[0.1em] text-muted [&:has([role=checkbox])]:pe-0',
      align === 'center' && 'text-center',
      align === 'end' && 'text-end',
    )"
  >
    <slot />
  </th>
</template>
