<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { TabsList as RekaTabsList, type TabsListProps } from 'reka-ui'
import { cn } from '../../lib/cn'

const props = defineProps<TabsListProps & { class?: HTMLAttributes['class'] }>()

const listProps = computed(() => {
  const { class: _class, ...rest } = props
  return rest
})

const classes = computed(() =>
  cn(
    'inline-flex items-center justify-center rounded-xl border border-border/70 bg-surface-muted/70 p-1 text-muted',
    typeof props.class === 'string' ? props.class : undefined,
  ),
)
</script>

<template>
  <RekaTabsList v-bind="listProps" :class="classes">
    <slot />
  </RekaTabsList>
</template>
