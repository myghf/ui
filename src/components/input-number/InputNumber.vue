<script setup lang="ts">
import {
  NumberFieldDecrement,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldRoot,
} from 'reka-ui'
import { computed, useAttrs } from 'vue'
import Icon from '../icon/Icon.vue'
import { useProvidedLocale } from '../../lib/config'
import { mergeFormatOptions, toNumberOrNull } from '../../lib/number'
import { useFieldControl } from '../../lib/formField'
import { browserLocale } from '../../lib/locale'

defineOptions({ inheritAttrs: false })

const props = withDefaults(
  defineProps<{
    modelValue?: number | null
    min?: number
    max?: number
    step?: number
    stepSnapping?: boolean
    integer?: boolean
    locale?: string
    formatOptions?: Intl.NumberFormatOptions
    currency?: string
    prefix?: string
    suffix?: string
    showButtons?: boolean
    placeholder?: string
    disabled?: boolean
    readonly?: boolean
    invalid?: boolean
    required?: boolean
    size?: 'sm' | 'default' | 'lg'
    id?: string
    name?: string
  }>(),
  // `invalid`/`required` default to `undefined` so Boolean casting does not
  // swallow them and they can fall through to the form field context.
  {
    step: 1,
    size: 'default',
    invalid: undefined,
    required: undefined,
    // Resolves the `locale` prop, then the provided config's locale, then the
    // runtime locale.
    locale: () => useProvidedLocale() ?? browserLocale(),
  },
)

const emit = defineEmits<{ 'update:modelValue': [value: number | null] }>()
const attrs = useAttrs()

const { id, invalid, required, describedBy } = useFieldControl({
  id: () => props.id,
  invalid: () => props.invalid,
  required: () => props.required,
})

/** Never hand reka a non-positive or non-finite step; it would loop or divide by zero. */
const safeStep = computed(() => (Number.isFinite(props.step) && props.step > 0 ? props.step : 1))

const resolvedFormatOptions = computed(() =>
  mergeFormatOptions({
    currency: props.currency,
    formatOptions: props.formatOptions,
    integer: props.integer,
  }),
)

/** Locale-formatted value for `aria-valuetext`; `undefined` when empty. */
const valuetext = computed<string | undefined>(() => {
  if (props.modelValue == null) return undefined
  try {
    return new Intl.NumberFormat(props.locale, resolvedFormatOptions.value).format(props.modelValue)
  } catch {
    return undefined
  }
})
</script>

<template>
  <div
    class="relative flex w-full items-center rounded-xl border border-border bg-surface px-3 text-sm text-foreground shadow-xs transition-[color,box-shadow,border-color] focus-within:border-primary-500 focus-within:ring-2 focus-within:ring-primary-500/20"
    :class="[
      size === 'sm' ? 'h-8 text-xs' : size === 'lg' ? 'h-11' : 'h-9.5',
      invalid ? 'border-error-500 focus-within:ring-error-500/25' : '',
      disabled ? 'cursor-not-allowed opacity-55' : '',
    ]"
  >
    <NumberFieldRoot
      :model-value="modelValue"
      :min="min"
      :max="max"
      :step="safeStep"
      :step-snapping="stepSnapping"
      :format-options="resolvedFormatOptions"
      :locale="locale"
      :disabled="disabled"
      :readonly="readonly"
      :id="id"
      :name="name"
      class="flex min-w-0 flex-1 items-center gap-1"
      @update:model-value="emit('update:modelValue', toNumberOrNull($event))"
    >
      <span v-if="prefix" class="shrink-0 select-none text-muted">{{ prefix }}</span>

      <NumberFieldInput
        v-bind="attrs"
        :placeholder="placeholder"
        :aria-invalid="invalid || undefined"
        :aria-required="required || undefined"
        :aria-describedby="describedBy"
        :aria-valuetext="valuetext"
        class="min-w-0 flex-1 border-0 bg-transparent p-0 text-inherit outline-none placeholder:text-muted focus-visible:outline-none disabled:cursor-not-allowed"
      />

      <span v-if="suffix" class="shrink-0 select-none text-muted">{{ suffix }}</span>

      <div v-if="showButtons" class="ms-1 flex shrink-0 flex-col">
        <NumberFieldIncrement
          class="flex size-4 items-center justify-center rounded-md text-muted transition-colors hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Icon name="chevron-up" :size="12" />
        </NumberFieldIncrement>
        <NumberFieldDecrement
          class="flex size-4 items-center justify-center rounded-md text-muted transition-colors hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Icon name="chevron-down" :size="12" />
        </NumberFieldDecrement>
      </div>
    </NumberFieldRoot>
  </div>
</template>
