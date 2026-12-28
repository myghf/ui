import { describe, expect, it } from 'vitest'
// @ts-expect-error - the Tailwind preset is plain JS with no declaration file.
import preset from '../tailwindPreset.js'

const extend = (preset as { theme: { extend: Record<string, any> } }).theme.extend

describe('AHC-aligned Tailwind preset scales', () => {
  it('sets AHC typography stacks with brand fallbacks', () => {
    expect(extend.fontFamily.sans[0]).toBe('Instrument Sans Variable')
    expect(extend.fontFamily.sans).toContain('Helvetica Neue')
    expect(extend.fontFamily.mono[0]).toBe('IBM Plex Mono')
  })

  it('exposes the AHC radius scale', () => {
    expect(extend.borderRadius).toMatchObject({
      sm: '0.25rem',
      md: '0.375rem',
      lg: '0.5rem',
      xl: '0.625rem',
      '2xl': '0.75rem',
    })
  })

  it('exposes AHC shadow and spacing sizes needed by controls', () => {
    expect(extend.boxShadow.xs).toBe('0 1px 2px rgb(0 0 0 / 0.05)')
    expect(extend.boxShadow.lg).toBe('0 20px 25px -5px rgb(0 0 0 / 0.2)')
    expect(extend.spacing['9.5']).toBe('2.375rem')
    expect(extend.spacing['4.5']).toBe('1.125rem')
  })

  it('defines the overlay motion animations used by portals', () => {
    for (const name of ['overlay-in', 'overlay-out', 'pop-in', 'pop-out', 'progress-slide']) {
      expect(extend.keyframes[name]).toBeDefined()
      expect(extend.animation[name]).toContain(name)
    }
  })
})
