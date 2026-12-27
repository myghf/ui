<script setup lang="ts">
import { computed, ref, useAttrs, watch } from 'vue'
import { cn } from '../../lib/cn'

defineOptions({ inheritAttrs: false })

const props = withDefaults(
  defineProps<{
    src?: string
    alt?: string
    name?: string
    initials?: string
    size?: 'sm' | 'default' | 'lg' | 'xl'
    fallbackClass?: string
    class?: string
  }>(),
  { size: 'default' },
)

const attrs = useAttrs()

const SIZE_CLASSES: Record<'sm' | 'default' | 'lg' | 'xl', string> = {
  sm: 'size-6',
  default: 'size-9',
  lg: 'size-10',
  xl: 'size-14',
}

function deriveInitials(name?: string): string {
  if (!name) return ''
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join('')
    .toUpperCase()
}

const initials = computed(() => props.initials ?? deriveInitials(props.name))
const sizeClass = computed(() => SIZE_CLASSES[props.size])

// `role="img"` requires a non-empty accessible name, so only expose the
// fallback as an image when one is available.
const accessibleName = computed(() => {
  const label = props.alt ?? props.name ?? initials.value
  return label === '' ? undefined : label
})

const restAttrs = computed(() => {
  const { class: _class, ...rest } = attrs
  return rest
})

const consumerClass = computed(() =>
  cn(props.class, typeof attrs.class === 'string' ? attrs.class : undefined),
)

const fallbackClasses = computed(() =>
  cn(
    sizeClass.value,
    'inline-flex shrink-0 items-center justify-center rounded-full bg-primary-50 font-mono text-[0.7rem] font-medium tracking-tight text-primary-800 ring-1 ring-primary-500/10 dark:bg-primary-900/40 dark:text-primary-200',
    props.fallbackClass,
    consumerClass.value,
  ),
)

const imageClasses = computed(() =>
  cn(sizeClass.value, 'shrink-0 rounded-full object-cover', consumerClass.value),
)

const errored = ref(false)
watch(
  () => props.src,
  () => {
    errored.value = false
  },
)
</script>

<template>
  <img
    v-if="src && !errored"
    v-bind="restAttrs"
    :src="src"
    :alt="alt ?? name ?? ''"
    :class="imageClasses"
    @error="errored = true"
  />
  <span
    v-else
    v-bind="restAttrs"
    :role="accessibleName ? 'img' : undefined"
    :aria-label="accessibleName"
    :class="fallbackClasses"
    >{{ initials }}</span
  >
</template>
