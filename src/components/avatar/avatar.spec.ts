// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import Avatar from './Avatar.vue'

describe('Avatar', () => {
  it('renders an image with src and alt when src is provided', () => {
    const wrapper = mount(Avatar, { props: { src: '/magdi.png', alt: 'Magdi Yacoub' } })
    const img = wrapper.find('img')
    expect(img.exists()).toBe(true)
    expect(img.attributes('src')).toBe('/magdi.png')
    expect(img.attributes('alt')).toBe('Magdi Yacoub')
    expect(img.classes()).toContain('rounded-full')
    expect(img.classes()).toContain('object-cover')
  })

  it('defaults the image alt to the name, or an empty string', () => {
    expect(mount(Avatar, { props: { src: '/magdi.png', name: 'Magdi Yacoub' } }).find('img').attributes('alt')).toBe(
      'Magdi Yacoub',
    )
    expect(mount(Avatar, { props: { src: '/magdi.png' } }).find('img').attributes('alt')).toBe('')
  })

  it('forwards consumer class and attributes to whichever branch renders', () => {
    const attrs = { class: 'consumer-class', 'data-testid': 'avatar' }

    const img = mount(Avatar, { props: { src: '/magdi.png' }, attrs })
    expect(img.find('img').classes()).toContain('consumer-class')
    expect(img.find('img').attributes('data-testid')).toBe('avatar')

    const fallback = mount(Avatar, { props: { name: 'Magdi' }, attrs })
    expect(fallback.find('span').classes()).toContain('consumer-class')
    expect(fallback.find('span').attributes('data-testid')).toBe('avatar')
  })

  it('falls back to initials when the image fails to load', async () => {
    const wrapper = mount(Avatar, { props: { src: '/broken.png', name: 'Magdi Yacoub' } })
    await wrapper.find('img').trigger('error')
    expect(wrapper.find('img').exists()).toBe(false)
    expect(wrapper.find('span').text()).toBe('MY')
  })

  it('renders the image again once src changes after an error', async () => {
    const wrapper = mount(Avatar, { props: { src: '/broken.png', name: 'Magdi Yacoub' } })
    await wrapper.find('img').trigger('error')
    expect(wrapper.find('img').exists()).toBe(false)

    await wrapper.setProps({ src: '/fixed.png' })
    expect(wrapper.find('img').exists()).toBe(true)
    expect(wrapper.find('img').attributes('src')).toBe('/fixed.png')
  })

  it('derives initials from the first letter of up to two words', () => {
    const cases = [
      ['Magdi Yacoub', 'MY'],
      ['Magdi', 'M'],
      ['Magdi Yacoub Hassan', 'MY'],
      ['  magdi   yacoub  ', 'MY'],
      ['', ''],
    ] as const

    for (const [name, expected] of cases) {
      const wrapper = mount(Avatar, { props: { name } })
      expect(wrapper.find('span').text(), `name="${name}"`).toBe(expected)
    }
  })

  it('lets the initials prop override the derived value', () => {
    const wrapper = mount(Avatar, { props: { name: 'Magdi Yacoub', initials: 'zz' } })
    expect(wrapper.find('span').text()).toBe('zz')
  })

  it('exposes the fallback as an accessible image with an aria-label', () => {
    const named = mount(Avatar, { props: { name: 'Magdi Yacoub' } })
    expect(named.find('span').attributes('role')).toBe('img')
    expect(named.find('span').attributes('aria-label')).toBe('Magdi Yacoub')

    const labelled = mount(Avatar, { props: { name: 'Magdi Yacoub', alt: 'Profile photo' } })
    expect(labelled.find('span').attributes('aria-label')).toBe('Profile photo')

    const initial = mount(Avatar, { props: { initials: 'MY' } })
    expect(initial.find('span').attributes('aria-label')).toBe('MY')
  })

  it('omits role and aria-label when there is no accessible name', () => {
    const span = mount(Avatar).find('span')
    expect(span.attributes('role')).toBeUndefined()
    expect(span.attributes('aria-label')).toBeUndefined()
    expect(span.text()).toBe('')
  })

  it('defaults to the 36px AHC avatar and merges class/fallbackClass', () => {
    const wrapper = mount(Avatar, {
      props: { name: 'Amina Farouk', class: 'size-12', fallbackClass: 'text-xs' },
    })
    const span = wrapper.get('span')
    expect(span.classes()).toContain('size-12')
    expect(span.classes()).not.toContain('size-9')
    expect(span.classes()).toEqual(
      expect.arrayContaining(['font-mono', 'rounded-full', 'ring-primary-500/10']),
    )
    expect(span.classes()).toContain('text-xs')
  })

  it('maps each size to its utility classes', () => {
    const cases = [
      ['sm', 'size-6'],
      ['default', 'size-9'],
      ['lg', 'size-10'],
      ['xl', 'size-14'],
    ] as const

    for (const [size, expected] of cases) {
      const wrapper = mount(Avatar, { props: { size } })
      const classes = wrapper.find('span').classes()
      expect(classes, `size="${size}"`).toContain(expected)
    }

    expect(mount(Avatar).find('span').classes()).toContain('size-9')
  })

  it('uses the AHC accent tint for the fallback', () => {
    const classes = mount(Avatar, { props: { name: 'Magdi' } }).find('span').classes()
    expect(classes).toContain('bg-primary-50')
    expect(classes).toContain('text-primary-800')
    expect(classes.join(' ')).toMatch(/dark:/)
  })
})
