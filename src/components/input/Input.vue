<script setup lang="ts">
import { computed, ref, useAttrs, watch } from 'vue'
import { cn } from '../../lib/cn'
import { useFieldControl } from '../../lib/formField'
import Icon from '../icon/Icon.vue'

defineOptions({ inheritAttrs: false })

const props = withDefaults(
  defineProps<{
    modelValue?: string | number | null
    defaultValue?: string | number
    placeholder?: string
    disabled?: boolean
    invalid?: boolean
    leadingIcon?: string
    trailingIcon?: string
    size?: 'sm' | 'default' | 'lg'
    type?: string
    id?: string
    name?: string
    autocomplete?: string
    required?: boolean
  }>(),
  // `invalid`/`required` default to `undefined` (not `false`) so Vue's Boolean
  // casting does not swallow them and they can fall through to the form field.
  { size: 'default', type: 'text', invalid: undefined, required: undefined },
)

const emit = defineEmits<{ 'update:modelValue': [value: string] }>()
const attrs = useAttrs()
const inputRef = ref<HTMLInputElement>()
const inner = ref(props.defaultValue != null ? String(props.defaultValue) : '')

watch(
  () => props.modelValue,
  (value) => {
    if (value === undefined) return
    inner.value = value == null ? '' : String(value)
  },
  { immediate: true },
)

const { id, invalid, required, describedBy } = useFieldControl({
  id: () => props.id,
  invalid: () => props.invalid,
  required: () => props.required,
})

const displayValue = computed(() => {
  if (props.modelValue !== undefined) return props.modelValue == null ? '' : props.modelValue
  return inner.value
})

const passAttrs = computed(() => {
  const { class: _class, ...rest } = attrs
  return rest
})

const mergedClass = computed(() =>
  cn(
    'flex w-full rounded-xl border border-border bg-surface px-3 py-1 text-sm text-foreground shadow-xs transition-[color,box-shadow,border-color] placeholder:text-muted focus-visible:border-primary-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/20 disabled:cursor-not-allowed disabled:opacity-55',
    props.size === 'sm' ? 'h-8 text-xs' : props.size === 'lg' ? 'h-11' : 'h-9.5',
    props.leadingIcon ? 'ps-9' : 'ps-3',
    props.trailingIcon ? 'pe-9' : 'pe-3',
    invalid.value ? 'border-error-500 focus-visible:ring-error-500/25' : '',
    attrs.class as string | undefined,
  ),
)

function onInput(event: Event) {
  const value = (event.target as HTMLInputElement).value
  inner.value = value
  emit('update:modelValue', value)
}

defineExpose({ focus: () => inputRef.value?.focus() })
</script>

<template>
  <div class="relative w-full">
    <Icon
      v-if="leadingIcon"
      :name="leadingIcon"
      class="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted"
    />
    <input
      ref="inputRef"
      :id="id"
      :type="type"
      :name="name"
      :autocomplete="autocomplete"
      :value="displayValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :required="required"
      :aria-invalid="invalid || undefined"
      :aria-describedby="describedBy"
      :class="mergedClass"
      v-bind="passAttrs"
      @input="onInput"
    />
    <Icon
      v-if="trailingIcon"
      :name="trailingIcon"
      class="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-muted"
    />
  </div>
</template>
