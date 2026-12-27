<script setup lang="ts">
import { computed } from 'vue'
import {
  CheckboxIndicator,
  CheckboxRoot,
  type CheckboxRootEmits,
  type CheckboxRootProps,
} from 'reka-ui'
import { Check } from '@lucide/vue'
import { cn } from '../../lib/cn'
import { useFieldControl } from '../../lib/formField'

const props = withDefaults(
  defineProps<CheckboxRootProps & { class?: string; invalid?: boolean }>(),
  // `invalid`/`required` default to `undefined` so Boolean casting does not
  // swallow them and they can fall through to the form field.
  { invalid: undefined, required: undefined },
)

const emit = defineEmits<CheckboxRootEmits>()

const { id, invalid, required, describedBy } = useFieldControl({
  id: () => props.id as string | undefined,
  invalid: () => props.invalid,
  required: () => props.required,
})

const rootProps = computed(() => {
  const { class: _class, invalid: _invalid, ...rest } = props
  return rest
})

const classes = computed(() =>
  cn(
    'peer size-4.5 shrink-0 rounded-md border border-border bg-surface shadow-xs outline-none transition-colors focus-visible:ring-2 focus-visible:ring-primary-500/35 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:border-primary-500 data-[state=checked]:bg-primary-500',
    invalid.value ? 'border-error-500' : '',
    props.class,
  ),
)
</script>

<template>
  <CheckboxRoot
    v-bind="rootProps"
    :id="id"
    :required="required || undefined"
    :aria-invalid="invalid || undefined"
    :aria-required="required ? 'true' : undefined"
    :aria-describedby="describedBy"
    :class="classes"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <CheckboxIndicator class="flex items-center justify-center text-white">
      <Check class="size-3.5 stroke-[2.5]" />
    </CheckboxIndicator>
  </CheckboxRoot>
</template>
