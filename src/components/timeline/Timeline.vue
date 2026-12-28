<script setup lang="ts">
withDefaults(defineProps<{ label?: string }>(), { label: 'Activity' })
</script>

<template>
  <ol :aria-label="label" class="m-0 grid list-none gap-4 p-0">
    <slot />
  </ol>
</template>
