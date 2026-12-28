// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import Badge from './Badge.vue'

describe('Badge', () => {
  it('renders each AHC badge variant with tonal classes', () => {
    const base = mount(Badge, {
      props: { variant: 'success' },
      slots: { default: () => 'Stable' },
    })
    expect(base.classes()).toEqual(
      expect.arrayContaining([
        'font-mono',
        'uppercase',
        'tracking-[0.08em]',
        'rounded-md',
        'text-success-700',
      ]),
    )
    expect(base.classes().join(' ')).toMatch(/dark:/)
  })

  it('renders default and secondary as soft tinted badges', () => {
    const primary = mount(Badge, { slots: { default: () => 'Default' } })
    expect(primary.classes()).toEqual(
      expect.arrayContaining([
        'border-primary-500/15',
        'bg-primary-500/10',
        'text-primary-700',
      ]),
    )
    expect(primary.classes().join(' ')).toMatch(/dark:/)

    const secondary = mount(Badge, {
      props: { variant: 'secondary' },
      slots: { default: () => 'Secondary' },
    })
    expect(secondary.classes()).toEqual(
      expect.arrayContaining([
        'border-secondary-500/15',
        'bg-secondary-500/10',
        'text-secondary-700',
      ]),
    )
    expect(secondary.classes().join(' ')).toMatch(/dark:/)
  })

  it('merges consumer class', () => {
    const badge = mount(Badge, {
      props: { class: 'bg-error-500' },
      slots: { default: () => 'Error' },
    })
    expect(badge.classes()).toContain('bg-error-500')
  })
})
