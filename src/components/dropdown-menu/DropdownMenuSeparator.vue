<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { DropdownMenuSeparator as RekaSeparator } from 'reka-ui'
import { cn } from '../../lib/cn'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()

const classes = computed(() =>
  cn(
    '-mx-1.5 my-1 h-px bg-border',
    typeof props.class === 'string' ? props.class : undefined,
  ),
)
</script>

<template>
  <RekaSeparator :class="classes" />
</template>
