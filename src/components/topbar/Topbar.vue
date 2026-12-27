<script setup lang="ts">
import { Menu } from '@lucide/vue'
import { useAppShell } from '../../lib/appShell'

withDefaults(
  defineProps<{
    /** Accessible name for the sidebar toggle button. */
    label?: string
  }>(),
  { label: 'Toggle navigation' },
)

const shell = useAppShell()
</script>

<template>
  <header
    class="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-3 border-b border-border bg-background/85 px-4 backdrop-blur-xl sm:px-6"
  >
    <button
      v-if="shell?.collapsible"
      type="button"
      class="inline-flex size-9.5 items-center justify-center rounded-xl text-foreground transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40 lg:hidden"
      :aria-label="label"
      :aria-expanded="shell.open.value"
      :aria-controls="shell.sidebarId"
      @click="shell.toggle()"
    >
      <Menu class="size-4" aria-hidden="true" />
    </button>
    <slot />
  </header>
</template>
