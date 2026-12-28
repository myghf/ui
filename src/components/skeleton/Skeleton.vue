<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '../../lib/cn'

defineOptions({ inheritAttrs: false })

const ROUNDED: Record<string, string> = {
  none: '',
  sm: 'rounded-sm',
  md: 'rounded-md',
  lg: 'rounded-lg',
  xl: 'rounded-xl',
  full: 'rounded-full',
}

const props = withDefaults(
  defineProps<{
    rounded?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'
    width?: string
    height?: string
    class?: string
  }>(),
  { rounded: 'xl' },
)

const classes = computed(() => cn('animate-pulse bg-surface-muted', ROUNDED[props.rounded], props.class))
</script>

<template>
  <div :class="classes" :style="{ width, height }" v-bind="$attrs">
    <slot />
  </div>
</template>
