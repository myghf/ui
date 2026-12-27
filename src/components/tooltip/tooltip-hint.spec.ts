// @vitest-environment jsdom
import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { h, nextTick } from 'vue'
import TooltipHint from './TooltipHint.vue'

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

async function openTooltip(slot: (() => unknown) | null, props: Record<string, unknown> = {}) {
  const wrapper = mount(TooltipHint, {
    props: { text: 'Help', delay: 0, ...props },
    slots: {
      default: () => h('button', { type: 'button' }, 'Hover me'),
      ...(slot ? { content: slot } : {}),
    },
    attachTo: document.body,
  })
  const button = wrapper.get('button')
  await button.trigger('focus')
  await button.trigger('pointermove')
  await nextTick()
  await new Promise((resolve) => setTimeout(resolve, 0))
  await nextTick()
  return wrapper
}

describe('TooltipHint', () => {
  it('renders the trigger slot and uses the AHC dark tooltip recipe when open', async () => {
    await openTooltip(null)
    const tooltip = document.body.querySelector('[data-dismissable-layer]') as HTMLElement | null
    expect(tooltip).not.toBeNull()
    expect(tooltip?.textContent).toContain('Help')
    expect(tooltip?.className).toEqual(expect.stringContaining('bg-foreground'))
    expect(tooltip?.className).toEqual(expect.stringContaining('text-background'))
    expect(tooltip?.className).toEqual(expect.stringContaining('rounded-lg'))
    expect(tooltip?.className).toEqual(expect.stringContaining('max-w-xs'))
  })

  it('accepts a content slot overriding text', async () => {
    await openTooltip(() => 'Slotted help')
    const tooltip = document.body.querySelector('[data-dismissable-layer]')
    expect(tooltip?.textContent).toContain('Slotted help')
  })
})
