import type { ComputedRef, InjectionKey } from 'vue'

export interface SelectContextValue {
  modelValue: ComputedRef<unknown>
  clear: () => void
}

export const SELECT_CONTEXT: InjectionKey<SelectContextValue> = Symbol('SelectContext')
