<script setup lang="ts">
import { computed, inject } from 'vue'
import { ChevronDown, X } from '@lucide/vue'
import { SelectIcon, SelectTrigger, type SelectTriggerProps } from 'reka-ui'
import { cn } from '../../lib/cn'
import { useMyGhfConfig } from '../../lib/config'
import { useFieldControl } from '../../lib/formField'
import { SELECT_CONTEXT } from './context'

defineOptions({ inheritAttrs: false })

const props = withDefaults(
  defineProps<
    SelectTriggerProps & {
      class?: string
      clearable?: boolean
      invalid?: boolean
      required?: boolean
      id?: string
    }
  >(),
  // `invalid`/`required` default to `undefined` so Vue's Boolean casting does
  // not swallow them and they can fall through to the form field.
  { invalid: undefined, required: undefined },
)

const select = inject(SELECT_CONTEXT, null)
const labels = useMyGhfConfig().labels

const { id, invalid, required, describedBy } = useFieldControl({
  id: () => props.id,
  invalid: () => props.invalid,
  required: () => props.required,
})

const triggerProps = computed(() => {
  const {
    class: _class,
    clearable: _clearable,
    invalid: _invalid,
    required: _required,
    id: _id,
    ...rest
  } = props
  return rest
})

const hasValue = computed(() => {
  const value = select?.modelValue.value
  if (Array.isArray(value)) return value.length > 0
  return value !== undefined && value !== null && value !== ''
})

const canClear = computed(() => props.clearable && hasValue.value && !props.disabled)

const triggerClass = computed(() =>
  cn(
    'flex h-9.5 w-full items-center justify-between gap-2 rounded-xl border border-border bg-surface px-3 py-2 text-sm text-foreground shadow-xs outline-none transition-[color,box-shadow,border-color] placeholder:text-muted focus-visible:border-primary-500 focus-visible:ring-2 focus-visible:ring-primary-500/20 disabled:cursor-not-allowed disabled:opacity-55 data-[placeholder]:text-muted [&>span]:truncate',
    props.clearable && hasValue.value && 'pe-12',
    invalid.value ? 'border-error-500 focus-visible:ring-error-500/25' : '',
    props.class,
  ),
)

function clearSelection() {
  if (!props.disabled) select?.clear()
}
</script>

<template>
  <div class="relative w-full">
    <SelectTrigger
      v-if="props.asChild"
      v-bind="{ ...triggerProps, ...$attrs }"
      :id="id"
      :disabled="props.disabled"
      :required="required || undefined"
      :aria-invalid="invalid || undefined"
      :aria-required="required ? 'true' : undefined"
      :aria-describedby="describedBy"
      :class="triggerClass"
    >
      <slot />
    </SelectTrigger>
    <SelectTrigger
      v-else
      v-bind="{ ...triggerProps, ...$attrs }"
      :id="id"
      :disabled="props.disabled"
      :required="required || undefined"
      :aria-invalid="invalid || undefined"
      :aria-required="required ? 'true' : undefined"
      :aria-describedby="describedBy"
      :class="triggerClass"
    >
      <slot />
      <SelectIcon class="shrink-0 text-muted">
        <ChevronDown class="size-4" />
      </SelectIcon>
    </SelectTrigger>
    <button
      v-if="canClear"
      type="button"
      data-testid="select-clear"
      :aria-label="labels.clearSelection"
      :title="labels.clearSelection"
      class="absolute end-8 top-1/2 inline-flex size-5 -translate-y-1/2 items-center justify-center rounded-md text-muted transition hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40"
      @pointerdown.stop.prevent
      @click.stop="clearSelection"
    >
      <X class="size-3.5" />
    </button>
  </div>
</template>
