<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import { Primitive, type PrimitiveProps } from 'reka-ui'
import { cn } from '../../lib/cn'
import Icon from '../icon/Icon.vue'
import { buttonVariants, type ButtonVariants } from './variants'

defineOptions({ inheritAttrs: false })

const props = withDefaults(
  defineProps<{
    variant?: ButtonVariants['variant']
    size?: ButtonVariants['size']
    type?: 'button' | 'submit' | 'reset'
    disabled?: boolean
    loading?: boolean
    /** Text label; equivalent to slot content. PrimeVue parity for the app migration. */
    label?: string
    /** Leading icon name (lucide). Ignored while `loading` shows the spinner. */
    icon?: string
    /** Trailing icon name (lucide); implies end placement. */
    iconTrailing?: string
    /** Side the `icon` renders on. Defaults to `start`. */
    iconPos?: 'start' | 'end'
    /** Element/component to render as. */
    as?: PrimitiveProps['as']
    /** Render as the single child element instead of wrapping it. */
    asChild?: boolean
  }>(),
  {
    variant: 'default',
    size: 'default',
    type: 'button',
    disabled: false,
    loading: false,
    iconPos: 'start',
    as: 'button',
    asChild: false,
  },
)

const attrs = useAttrs()
const isDisabled = computed(() => props.disabled || props.loading || Boolean(attrs.disabled))
const isNativeButton = computed(
  () => !props.asChild && (props.as === 'button' || props.as === undefined),
)

const passAttrs = computed(() => {
  const { class: _class, ...rest } = attrs
  return rest
})

const mergedClass = computed(() =>
  cn(
    buttonVariants({ variant: props.variant, size: props.size }),
    attrs.class as string | undefined,
  ),
)
</script>

<template>
  <Primitive
    v-if="props.asChild"
    :as-child="true"
    :class="mergedClass"
    v-bind="passAttrs"
  >
    <slot>{{ label }}</slot>
  </Primitive>
  <Primitive
    v-else
    :as="props.as"
    :type="isNativeButton ? props.type : undefined"
    :disabled="isNativeButton ? isDisabled : undefined"
    :aria-disabled="!isNativeButton && isDisabled ? 'true' : undefined"
    :data-loading="props.loading || undefined"
    :aria-busy="props.loading || undefined"
    :class="mergedClass"
    v-bind="passAttrs"
  >
    <Icon v-if="loading" name="loader-circle" class="animate-spin" aria-hidden="true" />
    <Icon v-else-if="iconPos === 'start' && icon" :name="icon" aria-hidden="true" />
    <slot>{{ label }}</slot>
    <Icon v-if="iconTrailing" :name="iconTrailing" aria-hidden="true" />
    <Icon v-else-if="iconPos === 'end' && icon" :name="icon" aria-hidden="true" />
  </Primitive>
</template>
