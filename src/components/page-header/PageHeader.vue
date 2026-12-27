<script setup lang="ts">
defineProps<{
  title?: string
  description?: string
}>()
</script>

<template>
  <header class="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
    <div class="min-w-0 space-y-1.5">
      <slot name="breadcrumbs" />
      <p v-if="$slots.eyebrow" class="font-mono text-[0.68rem] font-medium uppercase tracking-[0.16em] text-muted">
        <slot name="eyebrow" />
      </p>
      <h1
        v-if="title || $slots.title"
        class="truncate text-[1.65rem] font-semibold leading-tight tracking-[-0.025em] text-foreground sm:text-[1.85rem]"
      >
        <slot name="title">{{ title }}</slot>
      </h1>
      <p
        v-if="description || $slots.description"
        class="max-w-2xl text-sm leading-relaxed text-muted"
      >
        <slot name="description">{{ description }}</slot>
      </p>
    </div>
    <div v-if="$slots.actions" class="flex shrink-0 flex-wrap items-center gap-2">
      <slot name="actions" />
    </div>
  </header>
</template>
