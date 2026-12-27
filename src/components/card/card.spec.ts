// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import Card from './Card.vue'
import CardContent from './CardContent.vue'
import CardDescription from './CardDescription.vue'
import CardFooter from './CardFooter.vue'
import CardHeader from './CardHeader.vue'
import CardTitle from './CardTitle.vue'

describe('Card', () => {
  it('renders the card shell with AHC radius, border, surface and shadow', () => {
    const wrapper = mount(Card, { props: { class: 'p-6' }, slots: { default: () => 'Body' } })
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['rounded-2xl', 'border', 'border-border', 'bg-surface', 'shadow-sm']),
    )
    expect(wrapper.classes()).toContain('p-6')
    expect(wrapper.text()).toContain('Body')
  })

  it('renders header/title/description/content/footer recipes', () => {
    const header = mount(CardHeader)
    expect(header.classes()).toEqual(
      expect.arrayContaining(['flex', 'flex-col', 'gap-1.5', 'p-5']),
    )
    const title = mount(CardTitle)
    expect(title.element.tagName).toBe('H3')
    expect(title.classes()).toContain('text-base')
    expect(mount(CardDescription).classes()).toContain('text-muted')
    expect(mount(CardContent).classes()).toEqual(expect.arrayContaining(['p-5', 'pt-0']))
    expect(mount(CardFooter).classes()).toEqual(
      expect.arrayContaining(['flex', 'items-center', 'gap-2', 'p-5', 'pt-0']),
    )
  })
})
