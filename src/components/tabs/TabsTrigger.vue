<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { TabsTrigger as RekaTabsTrigger, type TabsTriggerProps } from 'reka-ui'
import { cn } from '../../lib/cn'

const props = defineProps<TabsTriggerProps & { class?: HTMLAttributes['class'] }>()

const triggerProps = computed(() => {
  const { class: _class, ...rest } = props
  return rest
})

const classes = computed(() =>
  cn(
    'inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium text-muted outline-none transition-all hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary-500/35 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-surface data-[state=active]:text-foreground data-[state=active]:shadow-xs',
    typeof props.class === 'string' ? props.class : undefined,
  ),
)
</script>

<template>
  <RekaTabsTrigger v-bind="triggerProps" :class="classes">
    <slot />
  </RekaTabsTrigger>
</template>
