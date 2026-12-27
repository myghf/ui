// @vitest-environment jsdom
import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { h, nextTick } from 'vue'
import FormField from '../form-field/FormField.vue'
import Select from './Select.vue'
import SelectContent from './SelectContent.vue'
import SelectItem from './SelectItem.vue'
import SelectTrigger from './SelectTrigger.vue'
import SelectValue from './SelectValue.vue'

enableAutoUnmount(afterEach)

function key(target: EventTarget, name: string) {
  target.dispatchEvent(new KeyboardEvent('keydown', { key: name, bubbles: true }))
}

function option(label: string, value: string) {
  return h(SelectItem, { value }, { default: () => label })
}

describe('Select', () => {
  it('renders trigger + value + content and portals the listbox', async () => {
    const wrapper = mount({
      components: { Select, SelectTrigger, SelectValue, SelectContent, SelectItem },
      template: `
        <Select>
          <SelectTrigger aria-label="Unit"><SelectValue placeholder="Pick a unit" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="cardio">Cardiology</SelectItem>
            <SelectItem value="neuro">Neurology</SelectItem>
          </SelectContent>
        </Select>`,
    })
    const trigger = wrapper.get('button[role="combobox"]')
    expect(trigger.classes()).toEqual(
      expect.arrayContaining(['h-9.5', 'rounded-xl', 'border-border', 'bg-surface', 'shadow-xs']),
    )
    await trigger.trigger('keydown', { key: 'Enter' })
    await nextTick()
    const listbox = document.body.querySelector('[role="listbox"]')
    expect(listbox).not.toBeNull()
    expect(wrapper.element.contains(listbox)).toBe(false)
  })

  it('emits update:modelValue when an item is selected', async () => {
    const onUpdate = vi.fn()
    mount(Select, {
      props: { modelValue: null, 'onUpdate:modelValue': onUpdate },
      slots: {
        default: () => [
          h(SelectTrigger, { 'aria-label': 'Unit' }, { default: () => h(SelectValue) }),
          h(SelectContent, null, {
            default: () => [option('Cardiology', 'cardio'), option('Neurology', 'neuro')],
          }),
        ],
      },
      attachTo: document.body,
    })
    const trigger = document.body.querySelector('button[role="combobox"]') as HTMLElement
    key(trigger, 'Enter')
    await nextTick()
    await new Promise((resolve) => setTimeout(resolve, 0))
    key(document.activeElement as Element, 'ArrowDown')
    await new Promise((resolve) => setTimeout(resolve, 0))
    await nextTick()
    const highlighted = document.body.querySelector('[role="option"][data-highlighted]') as HTMLElement
    expect(highlighted.textContent).toContain('Neurology')
    key(highlighted, 'Enter')
    await nextTick()
    await new Promise((resolve) => setTimeout(resolve, 0))
    expect(onUpdate).toHaveBeenCalledWith('neuro')
  })

  it('renders the clear button as a sibling of the trigger, not inside it', async () => {
    const onUpdate = vi.fn()
    const wrapper = mount(Select, {
      props: { modelValue: 'cardio', 'onUpdate:modelValue': onUpdate },
      slots: {
        default: () => [
          h(SelectTrigger, { clearable: true }, { default: () => h(SelectValue) }),
          h(SelectContent, { forceMount: true }, { default: () => option('Cardiology', 'cardio') }),
        ],
      },
      attachTo: document.body,
    })
    const trigger = wrapper.get('button[role="combobox"]')
    const clear = wrapper.get('[data-testid="select-clear"]')
    expect(clear.attributes('aria-label')).toBe('Clear selection')
    expect(trigger.element.contains(clear.element)).toBe(false)
    expect(clear.element.parentElement).toBe(trigger.element.parentElement)
    expect(clear.classes()).toContain('end-8')
    await clear.trigger('click')
    expect(onUpdate).toHaveBeenCalledWith(null)
  })

  it('wires id, describedby, invalid, and required from FormField', () => {
    const wrapper = mount(FormField, {
      props: {
        id: 'unit',
        label: 'Unit',
        description: 'Pick one',
        error: 'Required',
        required: true,
      },
      slots: {
        default: () =>
          h(
            Select,
            {},
            {
              default: () => [
                h(SelectTrigger, {}, { default: () => h(SelectValue) }),
                h(SelectContent, { forceMount: true }, { default: () => option('Cardiology', 'cardio') }),
              ],
            },
          ),
      },
      attachTo: document.body,
    })
    const trigger = wrapper.get('button[role="combobox"]')
    expect(trigger.attributes('id')).toBe('unit')
    expect(trigger.attributes('aria-describedby')).toBe('unit-description unit-error')
    expect(trigger.attributes('aria-invalid')).toBe('true')
    expect(trigger.attributes('aria-required')).toBe('true')
  })

  it('lands consumer class on the select trigger, not the wrapper', async () => {
    const wrapper = mount(Select, {
      slots: {
        default: () => [
          h(SelectTrigger, { class: 'w-60' }, { default: () => h(SelectValue) }),
          h(SelectContent, { forceMount: true }, { default: () => option('Cardiology', 'cardio') }),
        ],
      },
      attachTo: document.body,
    })
    const trigger = wrapper.get('button[role="combobox"]')
    expect(trigger.classes()).toContain('w-60')
    expect(wrapper.classes()).not.toContain('w-60')
  })
})
describe('SelectTrigger AHC/API parity', () => {
  it('forwards asChild and opens from the slotted child', async () => {
    const wrapper = mount(Select, {
      slots: {
        default: () => [
          h(
            SelectTrigger,
            { asChild: true, 'aria-label': 'Unit' },
            {
              default: () =>
                h(
                  'a',
                  { href: '/unit', onClick: (event: Event) => event.preventDefault() },
                  'Choose a unit',
                ),
            },
          ),
          h(SelectContent, null, { default: () => option('Cardiology', 'cardio') }),
        ],
      },
      attachTo: document.body,
    })
    const anchor = wrapper.get('a')
    expect(anchor.attributes('href')).toBe('/unit')
    expect(anchor.attributes('role')).toBe('combobox')
    expect(wrapper.find('button[role="combobox"]').exists()).toBe(false)
    await anchor.trigger('keydown', { key: 'Enter' })
    await nextTick()
    expect(document.body.querySelector('[role="listbox"]')).not.toBeNull()
  })
})
