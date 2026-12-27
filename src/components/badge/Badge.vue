<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { cn } from '../../lib/cn'

type BadgeVariant =
  | 'default'
  | 'secondary'
  | 'outline'
  | 'success'
  | 'warning'
  | 'info'
  | 'destructive'
  | 'accent'

const props = withDefaults(
  defineProps<{
    variant?: BadgeVariant
    class?: HTMLAttributes['class']
  }>(),
  { variant: 'default' },
)

const BASE =
  'inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden whitespace-nowrap rounded-md border px-2.5 py-0.5 font-mono text-[0.68rem] font-medium uppercase tracking-[0.08em] transition-colors [&>svg]:pointer-events-none [&>svg]:size-3'

const VARIANTS: Record<BadgeVariant, string> = {
  default:
    'border-primary-500/15 bg-primary-500/10 text-primary-700 dark:border-primary-500/20 dark:bg-primary-500/15 dark:text-primary-300',
  secondary:
    'border-secondary-500/15 bg-secondary-500/10 text-secondary-700 dark:border-secondary-500/20 dark:bg-secondary-500/15 dark:text-secondary-300',
  outline: 'border-border bg-surface text-foreground/80',
  success:
    'border-success-500/15 bg-success-500/10 text-success-700 dark:border-success-500/20 dark:bg-success-500/15 dark:text-success-300',
  warning:
    'border-warning-500/20 bg-warning-500/10 text-warning-800 dark:border-warning-500/25 dark:bg-warning-500/15 dark:text-warning-300',
  info: 'border-primary-500/20 bg-primary-500/10 text-primary-700 dark:border-primary-500/25 dark:bg-primary-500/15 dark:text-primary-300',
  destructive:
    'border-error-500/15 bg-error-500/10 text-error-700 dark:border-error-500/20 dark:bg-error-500/15 dark:text-error-300',
  accent:
    'border-primary-500/15 bg-primary-50 text-primary-800 dark:border-primary-500/25 dark:bg-primary-900/40 dark:text-primary-200',
}

const classes = computed(() => cn(BASE, VARIANTS[props.variant], props.class))
</script>

<template>
  <span :class="classes"><slot /></span>
</template>
