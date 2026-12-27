<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { DropdownMenuItem as RekaItem, type DropdownMenuItemEmits, type DropdownMenuItemProps } from 'reka-ui'
import { cn } from '../../lib/cn'
import Icon from '../icon/Icon.vue'

const props = withDefaults(
  defineProps<
    DropdownMenuItemProps & {
      variant?: 'default' | 'destructive'
      icon?: string
      disabled?: boolean
      class?: HTMLAttributes['class']
    }
  >(),
  { variant: 'default', disabled: false },
)

const emits = defineEmits<DropdownMenuItemEmits>()

const itemProps = computed(() => {
  const { variant: _variant, icon: _icon, class: _class, ...rest } = props
  return rest
})

const classes = computed(() =>
  cn(
    'relative flex w-full cursor-pointer select-none items-center gap-2 rounded-lg px-2.5 py-2 text-sm outline-none transition-colors focus:bg-surface-muted data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0',
    props.variant === 'destructive'
      ? 'text-error-600 focus:bg-error-500/10 focus:text-error-600 dark:text-error-400 dark:focus:text-error-400'
      : 'text-foreground/90 focus:bg-surface-muted focus:text-foreground',
    typeof props.class === 'string' ? props.class : undefined,
  ),
)

function onSelect(event: Event) {
  if (!props.disabled) emits('select', event)
}
</script>

<template>
  <RekaItem v-bind="itemProps" :class="classes" @select="onSelect">
    <Icon v-if="icon" :name="icon" class="size-4 shrink-0" />
    <slot />
  </RekaItem>
</template>
