<script setup lang="ts">
import { cn } from '../../lib/cn'
import type { Tone } from '../../lib/tones'

const props = withDefaults(
  defineProps<{
    title?: string
    /** Timestamp shown next to the title. */
    time?: string
    tone?: Tone
  }>(),
  { tone: 'info' },
)

const BULLET_CLASSES: Record<Tone, string> = {
  info: 'bg-primary-500 ring-primary-500/10',
  success: 'bg-success-500 ring-success-500/10',
  warning: 'bg-warning-500 ring-warning-500/10',
  danger: 'bg-error-500 ring-error-500/10',
  secondary: 'bg-secondary-500 ring-secondary-500/10',
}
</script>

<template>
  <li
    class="relative !m-0 flex gap-3 after:absolute after:start-[4.5px] after:top-3.5 after:-bottom-5 after:w-px after:bg-border after:content-[''] last:after:hidden"
  >
    <span :class="cn('mt-1 block size-2.5 shrink-0 rounded-full ring-4', BULLET_CLASSES[props.tone])" aria-hidden="true" />
    <div class="min-w-0 flex-1">
      <div class="flex flex-wrap items-baseline gap-x-2">
        <span class="text-sm font-medium text-foreground">
          <slot name="title">{{ title }}</slot>
        </span>
        <time v-if="time" class="font-mono text-xs text-muted">{{ time }}</time>
      </div>
      <div v-if="$slots.default" class="mt-0.5 text-sm text-muted">
        <slot />
      </div>
    </div>
  </li>
</template>
