// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import Table from './Table.vue'
import TableBody from './TableBody.vue'
import TableCell from './TableCell.vue'
import TableHead from './TableHead.vue'
import TableHeader from './TableHeader.vue'
import TableRow from './TableRow.vue'

describe('Table', () => {
  it('defaults to no outer container and passes class to the scroll wrapper', () => {
    const wrapper = mount(Table, {
      props: { class: 'max-h-80' },
      slots: { default: () => h('tbody') },
    })
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['relative', 'w-full', 'overflow-auto', 'max-h-80']),
    )
    expect(wrapper.classes()).not.toContain('border')
    const contained = mount(Table, { props: { contained: true } })
    expect(contained.classes()).toEqual(
      expect.arrayContaining(['rounded-xl', 'border', 'border-border', 'bg-surface']),
    )
  })

  it('TableHead uses mono uppercase header styling and logical padding', () => {
    const th = mount(TableHead, { slots: { default: () => 'Patient' } })
    expect(th.classes()).toEqual(
      expect.arrayContaining([
        'h-10',
        'px-3',
        'text-start',
        'font-mono',
        'uppercase',
        'tracking-[0.1em]',
        'text-muted',
      ]),
    )
    expect(th.classes()).not.toContain('text-left')
  })

  it('TableRow uses hover and selected state styling; TableCell uses 12px padding', () => {
    expect(mount(TableRow).classes()).toEqual(
      expect.arrayContaining([
        'border-b',
        'border-border',
        'hover:bg-surface-muted/45',
        'data-[state=selected]:bg-surface-muted',
      ]),
    )
    expect(mount(TableCell, { slots: { default: () => 'Amina' } }).classes()).toEqual(
      expect.arrayContaining(['px-3', 'py-3', 'align-middle', 'text-sm']),
    )
  })

  it('TableHeader and TableBody apply the AHC hairline rules', () => {
    expect(mount(TableHeader).classes()).toEqual(
      expect.arrayContaining(['[&_tr]:border-b', '[&_tr]:border-border']),
    )
    expect(mount(TableBody).classes()).toContain('[&_tr:last-child]:border-0')
  })
})
