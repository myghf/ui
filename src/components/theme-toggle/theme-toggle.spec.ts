// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import ThemeToggle from './ThemeToggle.vue'

describe('ThemeToggle', () => {
  it('exposes an accessible toggle state', () => {
    const wrapper = mount(ThemeToggle)
    const button = wrapper.get('button')
    expect(button.attributes('aria-label')).toBe('Toggle theme')
    expect(['true', 'false']).toContain(button.attributes('aria-pressed'))
  })

  it('offsets the focus ring against the dark background', () => {
    expect(mount(ThemeToggle).get('button').classes()).toContain('dark:focus-visible:ring-offset-background')
  })

  it('scales the icon with the control size', () => {
    expect(mount(ThemeToggle, { props: { size: 'sm' } }).get('button').classes()).toContain('[&_svg]:size-3.5')
    expect(mount(ThemeToggle).get('button').classes()).toContain('[&_svg]:size-4')
    expect(mount(ThemeToggle, { props: { size: 'lg' } }).get('button').classes()).toContain('[&_svg]:size-5')
  })
})

describe('ThemeToggle AHC styling', () => {
  it('uses the AHC ghost icon button recipe', () => {
    const button = mount(ThemeToggle).get('button')
    expect(button.classes()).toEqual(
      expect.arrayContaining([
        'size-9.5',
        'rounded-xl',
        'text-muted',
        'hover:bg-surface-muted',
        'hover:text-foreground',
        'focus-visible:ring-primary-500/40',
      ]),
    )
  })
})
