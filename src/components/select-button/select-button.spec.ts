// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { h } from 'vue'
import FormField from '../form-field/FormField.vue'
import SelectButton from './SelectButton.vue'

const options = [
  { label: 'Alpha', value: 'a' },
  { label: 'Beta', value: 'b' },
]

describe('SelectButton', () => {
  it('renders one radio per option and exposes the group role', () => {
    const wrapper = mount(SelectButton, { props: { modelValue: 'a', options } })
    expect(wrapper.attributes('role')).toBe('radiogroup')
    expect(wrapper.findAll('[role="radio"]')).toHaveLength(2)
  })

  it('marks the model value as checked', () => {
    const wrapper = mount(SelectButton, { props: { modelValue: 'b', options } })
    const radios = wrapper.findAll('[role="radio"]')
    expect(radios[0].attributes('data-state')).toBe('unchecked')
    expect(radios[1].attributes('data-state')).toBe('checked')
  })

  it('emits update:modelValue when the group value changes', () => {
    const onUpdate = vi.fn()
    const wrapper = mount(SelectButton, {
      props: { modelValue: 'a', options, 'onUpdate:modelValue': onUpdate },
    })
    wrapper.findComponent({ name: 'RadioGroupRoot' }).vm.$emit('update:modelValue', 'b')
    expect(onUpdate).toHaveBeenCalledWith('b')
  })

  it('disables every option when the group is disabled', () => {
    const wrapper = mount(SelectButton, { props: { modelValue: 'a', options, disabled: true } })
    for (const radio of wrapper.findAll('[role="radio"]')) {
      expect(radio.attributes('data-disabled')).toBeDefined()
    }
  })

  it('sizes to its content width by default but lets options grow to fill the track', () => {
    const wrapper = mount(SelectButton, { props: { modelValue: 'a', options } })
    expect(wrapper.classes()).toContain('w-fit')
    expect(wrapper.classes()).not.toContain('w-full')
    for (const radio of wrapper.findAll('[role="radio"]')) {
      expect((radio.element as HTMLElement).style.flex).toBe('1 1 auto')
    }
  })

  it('fills the container and stretches options evenly when block is set', () => {
    const wrapper = mount(SelectButton, { props: { modelValue: 'a', options, block: true } })
    expect(wrapper.classes()).toContain('w-full')
    expect(wrapper.classes()).not.toContain('w-fit')
    for (const radio of wrapper.findAll('[role="radio"]')) {
      expect((radio.element as HTMLElement).style.flex).toBe('1 1 0%')
    }
  })
})

describe('SelectButton form-field wiring', () => {
  it('wires id, describedby, invalid and required from a FormField', () => {
    const wrapper = mount(FormField, {
      props: { id: 'density', description: 'Help', error: 'Required', required: true },
      slots: { default: () => h(SelectButton, { modelValue: 'a', options }) },
    })
    const group = wrapper.get('[role="radiogroup"]')
    expect(group.attributes('id')).toBe('density')
    expect(group.attributes('aria-describedby')).toBe('density-description density-error')
    expect(group.attributes('aria-invalid')).toBe('true')
    expect(group.attributes('aria-required')).toBe('true')
  })

  it('renders without aria wiring when there is no FormField', () => {
    const group = mount(SelectButton, { props: { modelValue: 'a', options } }).get('[role="radiogroup"]')
    expect(group.attributes('aria-invalid')).toBeUndefined()
    expect(group.attributes('aria-describedby')).toBeUndefined()
  })
})

describe('SelectButton AHC styling', () => {
  it('uses the AHC segmented track and active item recipe', () => {
    const wrapper = mount(SelectButton, { props: { modelValue: 'a', options } })
    const group = wrapper.get('[role="radiogroup"]')
    expect(group.classes()).toEqual(
      expect.arrayContaining([
        'rounded-xl',
        'border-border/70',
        'bg-surface-muted/70',
        'p-1',
      ]),
    )
    const active = wrapper.get('[role="radio"][data-state="checked"]')
    expect(active.classes()).toEqual(
      expect.arrayContaining(['rounded-lg', 'data-[state=checked]:text-foreground']),
    )
    const indicator = wrapper.get('[aria-hidden="true"]')
    expect(indicator.classes()).toEqual(
      expect.arrayContaining(['rounded-lg', 'bg-surface', 'shadow-xs']),
    )
  })
})
