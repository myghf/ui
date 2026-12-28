<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { TabsContent as RekaTabsContent, type TabsContentProps } from 'reka-ui'
import { cn } from '../../lib/cn'

const props = withDefaults(
  defineProps<TabsContentProps & { padding?: boolean; class?: HTMLAttributes['class'] }>(),
  { padding: false },
)

const contentProps = computed(() => {
  const { padding: _padding, class: _class, ...rest } = props
  return rest
})

const classes = computed(() =>
  cn(
    'outline-none data-[state=inactive]:hidden',
    props.padding && 'pt-4',
    typeof props.class === 'string' ? props.class : undefined,
  ),
)
</script>

<template>
  <RekaTabsContent v-bind="contentProps" :class="classes">
    <slot />
  </RekaTabsContent>
</template>
