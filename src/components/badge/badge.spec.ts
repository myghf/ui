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

  it('merges consumer class', () => {
    const badge = mount(Badge, {
      props: { class: 'bg-error-500' },
      slots: { default: () => 'Error' },
    })
    expect(badge.classes()).toContain('bg-error-500')
  })
})
