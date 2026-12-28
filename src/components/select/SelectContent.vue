<script setup lang="ts">
import { computed } from 'vue'
import {
  SelectContent,
  SelectPortal,
  SelectViewport,
  type SelectContentEmits,
  type SelectContentProps,
} from 'reka-ui'
import { cn } from '../../lib/cn'

defineOptions({ inheritAttrs: false })

const props = withDefaults(
  defineProps<SelectContentProps & { class?: string }>(),
  { position: 'popper', sideOffset: 6 },
)

const emits = defineEmits<SelectContentEmits>()

const contentProps = computed(() => {
  const { class: _class, ...rest } = props
  return rest
})
</script>

<template>
  <SelectPortal>
    <SelectContent
      v-bind="{ ...contentProps, ...$attrs }"
      :body-lock="false"
      :class="
        cn(
          'pointer-events-auto relative z-[100] max-h-72 min-w-[var(--reka-select-trigger-width)] overflow-hidden rounded-xl border border-border bg-surface text-foreground shadow-lg data-[state=closed]:animate-pop-out data-[state=open]:animate-pop-in motion-reduce:animate-none',
          props.class,
        )
      "
      @pointer-down-outside="emits('pointerDownOutside', $event)"
      @escape-key-down="emits('escapeKeyDown', $event)"
    >
      <SelectViewport class="p-1.5">
        <slot />
      </SelectViewport>
    </SelectContent>
  </SelectPortal>
</template>
