<script setup lang="ts">
import { computed, provide, useSlots } from 'vue'
import { ToastProvider, ToastViewport } from 'reka-ui'
import { Toaster as SonnerToaster } from 'vue-sonner'
import { useTheme } from '../../lib/theme'
import { createToastStore, toastKey, type ToastPosition, type ToastStore } from './useToast'
import Toast from './Toast.vue'

const props = withDefaults(
  defineProps<{
    position?: ToastPosition
    max?: number
    duration?: number
    gap?: string
    label?: string
    store?: ToastStore
  }>(),
  {
    position: 'top-end',
    max: 4,
    duration: 4200,
    gap: '0.5rem',
    label: 'Notifications',
  },
)

const slots = useSlots()
const { isDark } = useTheme()
const isSonner = computed(() => !props.store && !slots.default)

const toastStore = props.store ?? createToastStore({
  max: props.max,
  duration: props.duration,
  position: props.position,
})

provide(toastKey, toastStore)

const POSITIONS: ToastPosition[] = [
  'top-start', 'top-center', 'top-end',
  'bottom-start', 'bottom-center', 'bottom-end',
]

const viewportPosition: Record<ToastPosition, string> = {
  'top-start': 'top-0 start-0',
  'top-center': 'top-0 inset-x-0 mx-auto',
  'top-end': 'top-0 end-0',
  'bottom-start': 'bottom-0 start-0',
  'bottom-center': 'bottom-0 inset-x-0 mx-auto',
  'bottom-end': 'bottom-0 end-0',
}

function itemsFor(position: ToastPosition) {
  return toastStore.visible.value.filter((item) => (item.position ?? props.position) === position)
}
</script>

<template>
  <SonnerToaster
    v-if="isSonner"
    :theme="isDark ? 'dark' : 'light'"
    position="top-right"
    :rich-colors="true"
    :close-button="true"
    :duration="4200"
    :toast-options="{
      style: {
        fontFamily: 'var(--font-sans)',
        borderRadius: '0.75rem',
      },
    }"
  />
  <ToastProvider v-else :label="label" :duration="duration">
    <slot />
    <template v-for="pos in POSITIONS" :key="pos">
      <ToastViewport
        v-if="itemsFor(pos).length > 0"
        :label="label"
        :class="[
          'pointer-events-none fixed z-50 flex max-h-screen w-full max-w-sm flex-col',
          viewportPosition[pos],
        ]"
        :style="{ gap }"
      >
        <Toast
          v-for="item in itemsFor(pos)"
          :key="item.id"
          :item="item"
          :duration="duration"
          @close="toastStore.remove(item.id)"
        />
      </ToastViewport>
    </template>
  </ToastProvider>
</template>
