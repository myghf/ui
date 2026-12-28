// @vitest-environment jsdom
import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { h, nextTick } from 'vue'
import Tooltip from './Tooltip.vue'

enableAutoUnmount(afterEach)

beforeEach(() => {
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  )
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('Tooltip', () => {
  it('renders the trigger slot and keeps the tooltip closed initially', () => {
    const wrapper = mount(Tooltip, {
      props: { text: 'Help' },
      slots: { default: () => h('button', 'Hover me') },
    })
    expect(wrapper.get('button').text()).toBe('Hover me')
    expect(wrapper.find('[role="tooltip"]').exists()).toBe(false)
  })

  it('forwards its own attributes through the as-child trigger', () => {
    const wrapper = mount(Tooltip, {
      props: { text: 'Help' },
      slots: { default: () => h('button', { 'data-test': 'trigger' }, 'x') },
    })
    expect(wrapper.find('[data-test="trigger"]').exists()).toBe(true)
  })

  it('renders the tooltip with the AHC dark recipe when opened', async () => {
    const wrapper = mount(Tooltip, {
      props: { text: 'Help', delayDuration: 0 },
      slots: { default: () => h('button', 'Hover me') },
      attachTo: document.body,
    })
    await wrapper.get('button').trigger('focus')
    await wrapper.get('button').trigger('pointermove')
    await nextTick()
    await new Promise((resolve) => setTimeout(resolve, 0))
    await nextTick()
    const tooltip = document.body.querySelector('[data-dismissable-layer]') as HTMLElement | null
    expect(tooltip).not.toBeNull()
    expect(tooltip?.textContent).toContain('Help')
    expect(tooltip?.className).toEqual(expect.stringContaining('bg-foreground'))
    expect(tooltip?.className).toEqual(expect.stringContaining('text-background'))
    expect(tooltip?.className).toEqual(expect.stringContaining('rounded-lg'))
  })
})
