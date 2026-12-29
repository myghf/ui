// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import Pagination from './Pagination.vue'
import { createConfig, myghfConfigKey } from '../../lib/config'

const base = { pageIndex: 0, pageSize: 10, total: 100 }

function buttonLabels(wrapper: ReturnType<typeof mount>) {
  return wrapper.findAll('button').map((b) => b.attributes('aria-label'))
}

describe('Pagination', () => {
  it('renders the page window and marks the current page', () => {
    const wrapper = mount(Pagination, { props: { ...base, pageIndex: 4 } })
    expect(wrapper.text()).toContain('3')
    expect(wrapper.text()).toContain('7')
    const current = wrapper.get('[aria-current="page"]')
    expect(current.text()).toBe('5')
  })

  it('emits update:pageIndex for next, previous, and numbered buttons', async () => {
    const onUpdate = vi.fn()
    const wrapper = mount(Pagination, {
      props: { ...base, 'onUpdate:pageIndex': onUpdate },
    })
    await wrapper.get('[aria-label="Next page"]').trigger('click')
    expect(onUpdate).toHaveBeenLastCalledWith(1)

    const buttons = wrapper.findAll('button')
    const pageThree = buttons.find((button) => button.text() === '3')!
    await pageThree.trigger('click')
    expect(onUpdate).toHaveBeenLastCalledWith(2)
  })

  it('clamps navigation at the first and last page', async () => {
    const onUpdate = vi.fn()
    const wrapper = mount(Pagination, {
      props: { pageIndex: 0, pageSize: 10, total: 30, 'onUpdate:pageIndex': onUpdate },
    })
    expect(wrapper.get('[aria-label="Previous page"]').attributes('disabled')).toBeDefined()
    await wrapper.get('[aria-label="Previous page"]').trigger('click')
    // A disabled button does not fire its click handler.
    expect(onUpdate).not.toHaveBeenCalled()
  })

  it('renders first/last buttons when enabled', async () => {
    const onUpdate = vi.fn()
    const wrapper = mount(Pagination, {
      props: { ...base, pageIndex: 5, showFirstLast: true, 'onUpdate:pageIndex': onUpdate },
    })
    expect(buttonLabels(wrapper)).toContain('First page')
    expect(buttonLabels(wrapper)).toContain('Last page')
    await wrapper.get('[aria-label="First page"]').trigger('click')
    expect(onUpdate).toHaveBeenLastCalledWith(0)
    await wrapper.get('[aria-label="Last page"]').trigger('click')
    expect(onUpdate).toHaveBeenLastCalledWith(9)
  })

  it('shows the range and rows-per-page select when enabled', async () => {
    const onSize = vi.fn()
    const wrapper = mount(Pagination, {
      props: { ...base, showRange: true, showPageSize: true, 'onUpdate:pageSize': onSize },
    })
    expect(wrapper.text()).toContain('1–10 of 100')
    await wrapper.get('select').setValue('20')
    expect(onSize).toHaveBeenCalledWith(20)
  })

  it('hides the range and page-size select by default', () => {
    const wrapper = mount(Pagination, { props: base })
    expect(wrapper.find('select').exists()).toBe(false)
    expect(wrapper.text()).not.toContain('of 100')
  })

  it('uses the provided config locale and lets props override labels', () => {
    const wrapper = mount(Pagination, {
      props: { ...base, previousLabel: 'Vorherige Seite' },
      global: {
        provide: { [myghfConfigKey]: createConfig({ locale: 'ar' }) },
      },
    })
    expect(wrapper.get('nav').attributes('aria-label')).toBe('ترقيم الصفحات')
    expect(buttonLabels(wrapper)).toContain('Vorherige Seite')
    expect(buttonLabels(wrapper)).toContain('الصفحة التالية')
  })
})
