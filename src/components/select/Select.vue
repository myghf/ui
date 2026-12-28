<script setup lang="ts">
import { computed, provide } from 'vue'
import {
  SelectRoot,
  useForwardPropsEmits,
  type SelectRootEmits,
  type SelectRootProps,
} from 'reka-ui'
import { SELECT_CONTEXT } from './context'
import { useFieldControl } from '../../lib/formField'

const props = withDefaults(defineProps<SelectRootProps>(), { required: undefined })
const emits = defineEmits<SelectRootEmits>()
const forwarded = useForwardPropsEmits(props, emits)

const { required: fieldRequired } = useFieldControl({
  required: () => props.required,
})

provide(SELECT_CONTEXT, {
  modelValue: computed(() => props.modelValue),
  clear: () => emits('update:modelValue', null),
})
</script>

<template>
  <SelectRoot v-bind="forwarded" :required="fieldRequired || undefined">
    <slot />
  </SelectRoot>
</template>
