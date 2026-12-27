// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import Stepper from './Stepper.vue'

const steps = [{ label: 'Details' }, { label: 'Payment' }, { label: 'Review' }]

describe('Stepper', () => {
  it('marks the current step', () => {
    const wrapper = mount(Stepper, { props: { modelValue: 1, steps } })
    expect(wrapper.get('[aria-current="step"]').text()).toContain('Payment')
  })

  it('renders a check for each completed step', () => {
    expect(mount(Stepper, { props: { modelValue: 2, steps } }).findAll('svg')).toHaveLength(2)
  })

  it('renders step content in the default slot', () => {
    const wrapper = mount(Stepper, { props: { modelValue: 0, steps }, slots: { default: '<p>Body</p>' } })
    expect(wrapper.text()).toContain('Body')
  })

  it('labels the step list', () => {
    expect(mount(Stepper, { props: { modelValue: 0, steps, label: 'Checkout' } }).get('ol').attributes('aria-label')).toBe('Checkout')
  })
})

describe('Stepper AHC styling', () => {
  it('uses AA-safe complete and current markers', () => {
    const wrapper = mount(Stepper, { props: { modelValue: 1, steps } })
    const items = wrapper.findAll('li')
    const complete = items[0].get('span')
    expect(complete.classes()).toEqual(expect.arrayContaining(['bg-primary-700', 'text-white']))
    const current = items[1].get('span')
    expect(current.classes()).toEqual(
      expect.arrayContaining(['border-primary-500', 'text-primary-600']),
    )
    expect(current.classes()).not.toContain('bg-primary-500')
  })
})
