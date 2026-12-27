<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import {
  DialogClose,
  DialogContent,
  DialogOverlay,
  DialogPortal,
  type DialogContentEmits,
  type DialogContentProps,
} from 'reka-ui'
import { X } from '@lucide/vue'
import { cn } from '../../lib/cn'

defineOptions({ inheritAttrs: false })

const props = withDefaults(
  defineProps<
    DialogContentProps & {
      class?: HTMLAttributes['class']
      showClose?: boolean
    }
  >(),
  { showClose: true },
)

const emits = defineEmits<DialogContentEmits>()

const contentProps = computed(() => {
  const { showClose: _showClose, class: _class, ...rest } = props
  return rest
})

const persistent = computed(
  () => typeof props.class === 'string' && props.class.includes('persistent'),
)
</script>

<template>
  <DialogPortal>
    <DialogOverlay
      class="fixed inset-0 z-50 bg-[#071817]/45 backdrop-blur-[2px] data-[state=closed]:animate-overlay-out data-[state=open]:animate-overlay-in motion-reduce:animate-none"
    />
    <DialogContent
      v-bind="{ ...contentProps, ...$attrs }"
      :class="
        cn(
          'pointer-events-auto fixed left-1/2 top-1/2 z-[60] grid max-h-[90vh] w-[calc(100vw-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4 overflow-y-auto rounded-2xl border border-border bg-surface p-6 text-foreground shadow-lg outline-none data-[state=closed]:animate-overlay-out data-[state=open]:animate-pop-in motion-reduce:animate-none',
          props.class,
        )
      "
      @escape-key-down="
        (event) => {
          if (persistent) event.preventDefault()
          emits('escapeKeyDown', event)
        }
      "
      @pointer-down-outside="(event) => emits('pointerDownOutside', event)"
      @interact-outside="(event) => emits('interactOutside', event)"
    >
      <slot />
      <DialogClose
        v-if="props.showClose"
        class="absolute end-4 top-4 rounded-lg p-1.5 text-muted opacity-80 transition hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40"
        aria-label="Close dialog"
      >
        <X class="size-4" />
      </DialogClose>
    </DialogContent>
  </DialogPortal>
</template>
