import tailwindcss from '@tailwindcss/postcss'
import { fileURLToPath } from 'node:url'

/** Split a selector list on top-level commas (ignoring `:is(...)`/attribute commas). */
function splitSelectorList(selector) {
  const parts = []
  let depth = 0
  let quote = null
  let start = 0
  for (let i = 0; i < selector.length; i++) {
    const ch = selector[i]
    if (quote) {
      if (ch === '\\') i++
      else if (ch === quote) quote = null
      continue
    }
    if (ch === '"' || ch === "'") {
      quote = ch
    } else if (ch === '(' || ch === '[') {
      depth++
    } else if (ch === ')' || ch === ']') {
      depth--
    } else if (ch === ',' && depth === 0) {
      parts.push(selector.slice(start, i))
      start = i + 1
    }
  }
  parts.push(selector.slice(start))
  return parts
}

/**
 * VitePress's `.vp-doc` prose styles are unlayered and use selectors such as
 * `.vp-doc ul` (specificity 0,1,1), which outrank single-class Tailwind
 * utilities (0,1,0) inside component demos. That leaks markdown typography into
 * `<Demo>` previews (list bullets, margins, link colours). Exclude elements
 * inside `.myghf-demo` from every `.vp-doc` selector so demos receive only
 * Tailwind preflight and the components' own utilities.
 */
function excludeDemoPreviews() {
  const scope = ':not(.myghf-demo *)'
  const pseudoElement = /(::[\w-]+(?:\([^)]*\))?|:(?:before|after|first-line|first-letter))\s*$/
  return {
    postcssPlugin: 'exclude-demo-previews',
    Rule(rule) {
      if (!rule.selector || !rule.selector.includes('.vp-doc')) return
      rule.selector = splitSelectorList(rule.selector)
        .map((raw) => {
          const selector = raw.trim()
          if (!selector.includes('.vp-doc') || selector.includes('myghf-demo')) return selector
          const pseudo = selector.match(pseudoElement)
          if (pseudo) {
            return `${selector.slice(0, pseudo.index)}${scope}${pseudo[0]}`
          }
          return `${selector}${scope}`
        })
        .join(', ')
    },
  }
}

export default {
  plugins: [
    excludeDemoPreviews(),
    tailwindcss({
      base: fileURLToPath(new URL('.', import.meta.url)),
    }),
  ],
}
