<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { Label as RekaLabel, type LabelProps } from 'reka-ui'
import { cn } from '../../lib/cn'
import { useFormField } from '../../lib/formField'

const props = defineProps<
  LabelProps & {
    /** Renders an accessible-hidden required marker. */
    required?: boolean
    class?: HTMLAttributes['class']
  }
>()

const field = useFormField()
const forId = computed(() => props.for ?? field?.id.value)

const labelProps = computed(() => {
  const { required: _required, class: _class, for: _for, ...rest } = props
  return rest
})

const classes = computed(() =>
  cn(
    'flex items-center gap-2 text-[0.8rem] font-medium leading-none text-foreground/85 select-none peer-disabled:cursor-not-allowed peer-disabled:opacity-60',
    props.class,
  ),
)
</script>

<template>
  <RekaLabel v-bind="labelProps" :for="forId" :class="classes">
    <slot />
    <span v-if="required" class="text-error-600" aria-hidden="true">*</span>
  </RekaLabel>
</template>
