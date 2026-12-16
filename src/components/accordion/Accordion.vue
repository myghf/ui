<script setup lang="ts">
import { computed } from 'vue'
import { AccordionRoot } from 'reka-ui'

const props = withDefaults(
  defineProps<{
    /** Open item value(s). Bind with `v-model`. */
    modelValue?: string | string[]
    type?: 'single' | 'multiple'
    /**
     * Keep only one item open at a time: opening another closes the rest.
     * Overrides `type` when set; defaults to `true` unless `type="multiple"`.
     */
    exclusive?: boolean
    /** When `single`, allow closing the open item. */
    collapsible?: boolean
    disabled?: boolean
  }>(),
  { exclusive: undefined, collapsible: true, disabled: false },
)

const resolvedType = computed<'single' | 'multiple'>(() => {
  const exclusive = props.exclusive ?? props.type !== 'multiple'
  return exclusive ? 'single' : 'multiple'
})

const emit = defineEmits<{ 'update:modelValue': [value: string | string[]] }>()
</script>

<template>
  <AccordionRoot
    :type="resolvedType"
    :collapsible="collapsible"
    :disabled="disabled"
    :model-value="modelValue"
    class="divide-y divide-border overflow-hidden rounded-md border border-border bg-surface"
    @update:model-value="emit('update:modelValue', $event as string | string[])"
  >
    <slot />
  </AccordionRoot>
</template>
