// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import Tabs from './Tabs.vue'
import TabsContent from './TabsContent.vue'
import TabsList from './TabsList.vue'
import TabsTrigger from './TabsTrigger.vue'

function mountTabs(props: Record<string, unknown> = {}) {
  return mount(Tabs, {
    props: { defaultValue: 'overview', ...props },
    slots: {
      default: () => [
        h(TabsList, { class: 'w-full' }, {
          default: () => [
            h(TabsTrigger, { value: 'overview', class: 'px-5' }, { default: () => 'Overview' }),
            h(TabsTrigger, { value: 'shared' }, { default: () => 'Shared' }),
          ],
        }),
        h(TabsContent, { value: 'overview' }, { default: () => 'Overview panel' }),
        h(TabsContent, { value: 'shared' }, { default: () => 'Shared panel' }),
      ],
    },
  })
}

describe('Tabs', () => {
  it('renders AHC pill tabs and switches the active panel', async () => {
    const wrapper = mountTabs()
    expect(wrapper.get('[role="tablist"]').classes()).toEqual(
      expect.arrayContaining([
        'rounded-xl',
        'border-border/70',
        'bg-surface-muted/70',
        'p-1',
      ]),
    )
    expect(wrapper.get('[role="tab"][data-state="active"]').text()).toBe('Overview')
    expect(wrapper.text()).toContain('Overview panel')
    expect(wrapper.get('[role="tabpanel"]').classes()).not.toContain('pt-4')
  })

  it('merges class on TabsList and TabsTrigger', () => {
    const wrapper = mountTabs()
    expect(wrapper.get('[role="tablist"]').classes()).toContain('w-full')
    expect(wrapper.get('[role="tab"]').classes()).toContain('px-5')
  })

  it('renders TabsContent padding only when opted in', () => {
    const wrapper = mount(Tabs, {
      props: { defaultValue: 'a' },
      slots: {
        default: () => [
          h(TabsList, null, { default: () => h(TabsTrigger, { value: 'a' }, { default: () => 'A' }) }),
          h(TabsContent, { value: 'a', padding: true }, { default: () => 'Panel' }),
        ],
      },
    })
    expect(wrapper.get('[role="tabpanel"]').classes()).toContain('pt-4')
  })
})
