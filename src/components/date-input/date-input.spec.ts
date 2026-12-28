// @vitest-environment jsdom
import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import { h } from 'vue'
import FormField from '../form-field/FormField.vue'
import DateInput from './DateInput.vue'

enableAutoUnmount(afterEach)

describe('DateInput', () => {
  it('renders placeholder and opens a calendar with the AHC test hooks', async () => {
    const wrapper = mount(DateInput, { attachTo: document.body })
    expect(wrapper.get('input').attributes('placeholder')).toBe('YYYY-MM-DD')
    await wrapper.get('[data-testid="date-input-trigger"]').trigger('click')
    await nextTick()
    expect(document.body.querySelector('[data-testid="date-input-month"]')).not.toBeNull()
    expect(
      document.body.querySelectorAll('[data-testid^="date-input-day-"]').length,
    ).toBeGreaterThan(0)
  })

  it('selects a day, emits an ISO date and closes', async () => {
    const onUpdate = vi.fn()
    const wrapper = mount(DateInput, {
      props: { modelValue: '2026-12-27', 'onUpdate:modelValue': onUpdate },
      attachTo: document.body,
    })
    await wrapper.get('[data-testid="date-input-trigger"]').trigger('click')
    await nextTick()
    ;(document.body.querySelector('[data-testid="date-input-day-2026-12-15"]') as HTMLButtonElement).click()
    await nextTick()
    await new Promise((resolve) => setTimeout(resolve, 0))
    await nextTick()
    expect(onUpdate).toHaveBeenCalledWith('2026-12-15')
    expect(document.body.querySelector('[data-testid="date-input-month"]')).toBeNull()
  })

  it('accepts typed ISO values and clears to null', async () => {
    const onUpdate = vi.fn()
    const wrapper = mount(DateInput, {
      props: { modelValue: null, 'onUpdate:modelValue': onUpdate },
      attachTo: document.body,
    })
    await wrapper.get('input').setValue('2026-12-20')
    expect(onUpdate).toHaveBeenCalledWith('2026-12-20')

    const controlled = mount(DateInput, {
      props: { modelValue: '2026-12-20', 'onUpdate:modelValue': onUpdate },
      attachTo: document.body,
    })
    await controlled.get('[data-testid="date-input-trigger"]').trigger('click')
    await nextTick()
    const clear = Array.from(document.body.querySelectorAll('button')).find(
      (btn) => btn.textContent?.trim() === 'Clear',
    ) as HTMLButtonElement | undefined
    expect(clear).toBeTruthy()
    clear?.click()
    await nextTick()
    expect(onUpdate).toHaveBeenCalledWith(null)
  })

  it('switches to month and year views via the header triggers', async () => {
    const wrapper = mount(DateInput, {
      props: { modelValue: '2026-12-27' },
      attachTo: document.body,
    })
    await wrapper.get('[data-testid="date-input-trigger"]').trigger('click')
    await nextTick()
    ;(document.body.querySelector('[data-testid="date-input-month-trigger"]') as HTMLButtonElement).click()
    await nextTick()
    expect(document.body.querySelector('[data-testid="date-input-month-1"]')).not.toBeNull()
    ;(document.body.querySelector('[data-testid="date-input-months-year-trigger"]') as HTMLButtonElement).click()
    await nextTick()
    expect(document.body.querySelector('[data-testid="date-input-year-range"]')).not.toBeNull()
    expect(document.body.querySelector('[data-testid="date-input-year-2026"]')).not.toBeNull()
  })
})
describe('DateInput invalid state and FormField wiring', () => {
  it('applies the AHC error border and ring when invalid', () => {
    const wrapper = mount(DateInput, { props: { invalid: true }, attachTo: document.body })
    const input = wrapper.get('input')
    expect(input.attributes('aria-invalid')).toBe('true')
    expect(input.classes()).toEqual(
      expect.arrayContaining(['border-error-500', 'focus-visible:ring-error-500/25']),
    )
  })

  it('wires id, describedby, invalid and required from FormField', () => {
    const wrapper = mount(FormField, {
      props: {
        id: 'admission',
        label: 'Admission date',
        description: 'Help',
        error: 'Required',
        required: true,
      },
      slots: { default: () => h(DateInput) },
      attachTo: document.body,
    })
    const input = wrapper.get('input')
    expect(input.attributes('id')).toBe('admission')
    expect(input.attributes('aria-describedby')).toBe('admission-description admission-error')
    expect(input.attributes('aria-invalid')).toBe('true')
    expect(input.attributes('required')).toBeDefined()
    expect(input.classes()).toEqual(
      expect.arrayContaining(['border-error-500', 'focus-visible:ring-error-500/25']),
    )
  })
})
