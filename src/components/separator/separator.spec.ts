// @vitest-environment jsdom
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import Separator from './Separator.vue'

describe('Separator', () => {
  it('renders a horizontal hairline by default and a vertical one on demand', () => {
    expect(mount(Separator).classes()).toEqual(
      expect.arrayContaining(['shrink-0', 'bg-border', 'h-px', 'w-full']),
    )
    expect(mount(Separator, { props: { orientation: 'vertical' } }).classes()).toEqual(
      expect.arrayContaining(['h-full', 'w-px']),
    )
  })
})
