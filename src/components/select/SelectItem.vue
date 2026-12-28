<script setup lang="ts">
import { computed } from 'vue'
import { Check } from '@lucide/vue'
import {
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  type SelectItemProps,
} from 'reka-ui'
import { cn } from '../../lib/cn'

const props = defineProps<SelectItemProps & { class?: string }>()

const itemProps = computed(() => {
  const { class: _class, ...rest } = props
  return rest
})

const classes = computed(() =>
  cn(
    'relative flex w-full cursor-pointer select-none items-center gap-2 rounded-lg py-2 ps-2.5 pe-8 text-sm text-foreground/90 outline-none transition-colors data-[disabled]:pointer-events-none data-[highlighted]:bg-surface-muted data-[highlighted]:text-foreground data-[disabled]:opacity-50',
    props.class,
  ),
)
</script>

<template>
  <SelectItem v-bind="itemProps" :class="classes">
    <SelectItemText class="truncate">
      <slot />
    </SelectItemText>
    <SelectItemIndicator
      class="absolute end-2.5 flex size-4 items-center justify-center text-primary-500"
    >
      <Check class="size-3.5" />
    </SelectItemIndicator>
  </SelectItem>
</template>
