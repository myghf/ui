// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { defineComponent, h, nextTick, ref } from 'vue'
import Accordion from './Accordion.vue'
import AccordionItem from './AccordionItem.vue'

function mountAccordion(props: Record<string, unknown> = {}) {
  return mount(Accordion, {
    props: { modelValue: 'a', ...props },
    slots: {
      default: () => [
        h(AccordionItem, { value: 'a', title: 'Section A' }, { default: () => 'Body A' }),
        h(AccordionItem, { value: 'b', title: 'Section B' }, { default: () => 'Body B' }),
      ],
    },
  })
}

function mountStatefulAccordion(
  props: Record<string, unknown> = {},
  initialValue: string | string[] = 'a',
) {
  const Host = defineComponent({
    setup() {
      const open = ref<string | string[]>(initialValue)
      return () =>
        h(
          Accordion,
          {
            ...props,
            modelValue: open.value,
            'onUpdate:modelValue': (value: string | string[]) => {
              open.value = value
            },
          },
          {
            default: () => [
              h(AccordionItem, { value: 'a', title: 'Section A' }, { default: () => 'Body A' }),
              h(AccordionItem, { value: 'b', title: 'Section B' }, { default: () => 'Body B' }),
            ],
          },
        )
    },
  })
  return mount(Host)
}

describe('Accordion', () => {
  it('renders one trigger per item', () => {
    const wrapper = mountAccordion()
    expect(wrapper.findAll('button')).toHaveLength(2)
    expect(wrapper.text()).toContain('Section A')
    expect(wrapper.text()).toContain('Section B')
  })

  it('reflects the open item on its trigger', () => {
    const triggers = mountAccordion({ modelValue: 'a' }).findAll('button')
    expect(triggers[0].attributes('aria-expanded')).toBe('true')
    expect(triggers[1].attributes('aria-expanded')).toBe('false')
  })

  it('renders the open item content', () => {
    expect(mountAccordion({ modelValue: 'a' }).text()).toContain('Body A')
  })

  it('emits update:modelValue when a trigger is clicked', async () => {
    // Assert on a listener spy, not `wrapper.emitted()`: under this
    // Vue/VTU pair `emitted()` records nothing, even for a bare
    // component that emits.
    const onUpdate = vi.fn()
    const wrapper = mountAccordion({ modelValue: '', 'onUpdate:modelValue': onUpdate })
    await wrapper.findAll('button')[1].trigger('click')
    expect(onUpdate).toHaveBeenCalledWith('b')
  })

  it('wraps the trigger in a heading, default h3 and configurable', () => {
    expect(mountAccordion().find('h3').exists()).toBe(true)

    const custom = mount(Accordion, {
      props: { modelValue: 'a' },
      slots: { default: () => h(AccordionItem, { value: 'a', title: 'A', headingLevel: 2 }) },
    })
    expect(custom.find('h2').exists()).toBe(true)
    expect(custom.find('h3').exists()).toBe(false)
  })

  it('animates the content open and closed, only when motion is safe', () => {
    const content = mountAccordion({ modelValue: 'a' }).find('[role="region"]')
    expect(content.classes()).toContain('overflow-hidden')
    expect(content.classes()).toContain('motion-safe:data-[state=open]:animate-accordion-down')
    expect(content.classes()).toContain('motion-safe:data-[state=closed]:animate-accordion-up')
    expect(content.classes()).not.toContain('data-[state=closed]:hidden')
  })

  it('closes the other item when exclusive is enabled even if type is multiple', async () => {
    const wrapper = mountStatefulAccordion({ type: 'multiple', exclusive: true }, 'a')
    await wrapper.findAll('button')[1].trigger('click')
    await nextTick()

    const triggers = wrapper.findAll('button')
    expect(triggers[0].attributes('aria-expanded')).toBe('false')
    expect(triggers[1].attributes('aria-expanded')).toBe('true')
  })

  it('allows multiple open items when exclusive is false', async () => {
    const wrapper = mountStatefulAccordion({ exclusive: false }, ['a'])
    await wrapper.findAll('button')[1].trigger('click')
    await nextTick()

    const triggers = wrapper.findAll('button')
    expect(triggers[0].attributes('aria-expanded')).toBe('true')
    expect(triggers[1].attributes('aria-expanded')).toBe('true')
  })
})

describe('Accordion AHC styling', () => {
  it('uses the AHC surface, trigger and content recipes', () => {
    const wrapper = mountAccordion({ modelValue: 'a' })
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['divide-y', 'divide-border', 'rounded-xl', 'border-border', 'bg-surface']),
    )
    const trigger = wrapper.get('button')
    expect(trigger.classes()).toEqual(
      expect.arrayContaining(['text-sm', 'font-medium', 'text-foreground', 'hover:bg-surface-muted/50']),
    )
    const content = wrapper.get('[role="region"]')
    expect(content.classes()).toContain('text-muted')
  })
})
