<script setup lang="ts">
import { computed } from 'vue'
import {
  SwitchRoot,
  SwitchThumb,
  type SwitchRootEmits,
  type SwitchRootProps,
} from 'reka-ui'
import { cn } from '../../lib/cn'
import { useFieldControl } from '../../lib/formField'

const props = withDefaults(
  defineProps<
    SwitchRootProps & {
      class?: string
      invalid?: boolean
      size?: 'default' | 'sm'
    }
  >(),
  // `invalid`/`required` default to `undefined` so Boolean casting does not
  // swallow them and they can fall through to the form field.
  { invalid: undefined, required: undefined, size: 'default' },
)

const emit = defineEmits<SwitchRootEmits>()

const { id, invalid, required, describedBy } = useFieldControl({
  id: () => props.id as string | undefined,
  invalid: () => props.invalid,
  required: () => props.required,
})

const rootProps = computed(() => {
  const { class: _class, invalid: _invalid, size: _size, ...rest } = props
  return rest
})

const trackClasses = computed(() =>
  cn(
    'peer inline-flex shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent bg-surface-muted shadow-inner transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary-500/35 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary-500',
    props.size === 'sm' ? 'h-4 w-7' : 'h-5.5 w-9.5',
    invalid.value ? 'border-error-500' : '',
    props.class,
  ),
)

const thumbClasses = computed(() =>
  cn(
    'pointer-events-none block rounded-full bg-white shadow-sm ring-0 transition-transform',
    props.size === 'sm'
      ? 'size-3 data-[state=checked]:translate-x-3 rtl:data-[state=checked]:-translate-x-3'
      : 'size-4.5 data-[state=checked]:translate-x-4 rtl:data-[state=checked]:-translate-x-4',
    'data-[state=unchecked]:translate-x-0',
  ),
)
</script>

<template>
  <SwitchRoot
    v-bind="rootProps"
    :id="id"
    :required="required || undefined"
    :aria-invalid="invalid || undefined"
    :aria-required="required ? 'true' : undefined"
    :aria-describedby="describedBy"
    :class="trackClasses"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <SwitchThumb :class="thumbClasses" />
  </SwitchRoot>
</template>
