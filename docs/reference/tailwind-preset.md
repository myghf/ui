# Tailwind preset

The `@myghf/ui` preset maps every `--myghf-*` token to a Tailwind utility and sets the library's
`darkMode` strategy. It is the default export of `@myghf/ui/tailwind-preset` (built to
`dist/tailwindPreset.js`). In Tailwind CSS v4, load the JavaScript config from CSS with
`@config`:

```css
/* app.css */
@import 'tailwindcss';
@config './tailwind.config.js';
```

```js
// tailwind.config.js
import myghfPreset from '@myghf/ui/tailwind-preset'

export default {
  presets: [myghfPreset],
  content: [/* your globs */, './node_modules/@myghf/ui/dist/**/*.js'],
}
```

The preset provides:

- the brand colour scales — `primary`, `secondary`, `success`, `warning`, `error`, `info`
  (steps `50`–`900`);
- the semantic colours — `background`, `foreground`, `surface`, `surface-muted`, `border`,
  `muted` (plus the `grey` alias);
- the font families — `sans` (Instrument Sans Variable → Helvetica Neue), `mono` (IBM Plex
  Mono), `serif` (Trajan Pro), and `ar` (GE SS Two);
- the AHC radius scale — `sm` 4px, `md` 6px, `lg` 8px, `xl` 10px, `2xl` 12px;
- the spacing additions — `0.75` (3px), `4.5`, `5.5`, `8.5`, `9.5` (38px controls);
- shadows — `xs`, `sm`, `md`, `lg`, plus the legacy `popover` and `dialog` aliases;
- motion — `accordion-down`/`accordion-up`, `overlay-in`/`overlay-out`, `pop-in`/`pop-out`,
  and `progress-slide`;
- `darkMode: ['class', '.dark']`.

> Import `@myghf/ui/tokens.css` as well. Every colour value is
> `rgb(var(--myghf-*) / <alpha-value>)`, so without the tokens the palette has no value. See
> the [design tokens reference](/reference/tokens) and the [setup guide](/guide/setup).

## `darkMode`

```js
darkMode: ['class', '.dark'],
```

This is a top-level preset setting, not a `theme` extension. The `dark:` variant activates when an
ancestor carries the **`.dark`** class. The selector is named `.dark` because the token block uses
that class in addition to `[data-theme='dark']`.

| Applied on `<html>` | Token block (semantic colours) | Tailwind `dark:` utilities |
| --- | --- | --- |
| `class="dark"` | Applied | Active |
| `data-theme="dark"` only | Applied | **Inactive** |
| Both (the `useTheme()` default) | Applied | Active |

> **`dark:` utilities require the `.dark` class.** Setting `data-theme="dark"` by hand drives only
> the token block; every `dark:` variant stays inert. `useTheme()` writes both so the two always
> agree — if you apply a theme yourself, add `class="dark"` as well. See the
> [theming guide](/guide/theming).

## Colors

### Brand scales

Each brand scale defines the steps `50`–`900`. Every entry is
`'rgb(var(--myghf-<scale>-<step>) / <alpha-value>)'`.

| Utility family | Steps | Source tokens | Brand anchor |
| --- | --- | --- | --- |
| `primary-*` | `50`–`900` | `--myghf-primary-50` … `--myghf-primary-900` | MYGHF Blue at `500` |
| `secondary-*` | `50`–`900` | `--myghf-secondary-50` … `--myghf-secondary-900` | MYGHF Plum at `500` |
| `success-*` | `50`–`900` | `--myghf-success-50` … `--myghf-success-900` | MYGHF Teal at `500` |
| `warning-*` | `50`–`900` | `--myghf-warning-50` … `--myghf-warning-900` | MYGHF Gold at `500` |
| `error-*` | `50`–`900` | `--myghf-error-50` … `--myghf-error-900` | MYGHF Red at `500` |
| `info-*` | `50`–`900` | `--myghf-info-50` … `--myghf-info-900` | copy of `primary` |

Because Tailwind expands the scale, the usual prefixes apply: `bg-primary-500`, `text-error-600`,
`border-success-300`, `ring-warning-400`, `divide-secondary-200`, and so on.

### Semantic colors

| Common utility | Token | Role |
| --- | --- | --- |
| `bg-background` | `--myghf-background` | App/page background |
| `text-foreground` | `--myghf-foreground` | Body text and default icon colour |
| `bg-surface` | `--myghf-surface` | Cards, panels, popovers |
| `bg-surface-muted` | `--myghf-surface-muted` | Recessed surfaces, hovers |
| `border-border` | `--myghf-border` | Dividers and borders |
| `text-muted` | `--myghf-muted` | Secondary text, placeholders |
| `text-grey` | `--myghf-muted` | Alias for `muted` |

Each semantic colour is `'rgb(var(--myghf-<name>) / <alpha-value>)'`, so any Tailwind colour
prefix works (`bg-`, `text-`, `border-`, `from-`, `ring-`, …). Components should use these
semantic utilities so they adapt to dark mode automatically.

### Opacity modifiers

Every colour is defined with Tailwind's `<alpha-value>` placeholder, so the `/opacity` modifier
works on brand and semantic colours alike:

```html
<div class="bg-primary-500/50 text-foreground/70 border border-border/60">Translucent</div>
```

## Font families

| Utility | Stack | Use |
| --- | --- | --- |
| `font-sans` | `Instrument Sans Variable`, `Instrument Sans`, `Helvetica Neue`, `Helvetica`, `Arial`, `sans-serif` | Default UI/body copy (AHC-aligned) |
| `font-mono` | `IBM Plex Mono`, `ui-monospace`, `SFMono-Regular`, `Menlo`, `monospace` | Numerals, KPIs, table headers, eyebrows, timestamps, codes |
| `font-serif` | `Trajan Pro`, `Trajan`, `Times New Roman`, `serif` | Formal or ceremonial headlines |
| `font-ar` | `GE SS Two`, `Adobe Arabic`, `Segoe UI`, `Tahoma`, `sans-serif` | Arabic / RTL content (`<div dir="rtl" class="font-ar">`) |

The brand/UI fonts are not bundled — load Instrument Sans Variable and IBM Plex Mono with
Fontsource (or your own `@font-face` rules) to get the exact AHC look; otherwise the fallback
stacks apply. See [Installation](/guide/installation), the [RTL & bilingual guide](/guide/rtl), and
`DESIGN.md`.

## Radius

| Utility | Value | Use |
| --- | --- | --- |
| `rounded-sm` | `0.25rem` | Tiny chips/indicators |
| `rounded-md` | `0.375rem` | Checkboxes, badges, small inner controls |
| `rounded-lg` | `0.5rem` | Menu items, segmented triggers, small buttons |
| `rounded-xl` | `0.625rem` | Buttons, inputs, selects, pills, popovers |
| `rounded-2xl` | `0.75rem` | Cards, dialogs, large sheets |

## Spacing additions

The preset adds the AHC control sizes on top of Tailwind's default spacing scale:

| Key | Value | Example |
| --- | --- | --- |
| `0.75` | `0.1875rem` (3px) | `h-0.75` progress track |
| `4.5` | `1.125rem` | `size-4.5` checkbox/radio/switch thumb |
| `5.5` | `1.375rem` | `h-5.5` switch track |
| `8.5` | `2.125rem` | `size-8.5` avatars |
| `9.5` | `2.375rem` (38px) | `h-9.5` buttons/inputs/selects |

Because Tailwind spacing feeds `size-*`, `w-*`, `h-*`, and padding utilities, classes like
`h-9.5`, `w-9.5`, `size-4.5`, and `size-9.5` work in both Tailwind v3 and v4.

## Shadows

| Utility | Value | Use |
| --- | --- | --- |
| `shadow-xs` | `0 1px 2px rgb(0 0 0 / 0.05)` | Controls, buttons, inputs |
| `shadow-sm` | `0 4px 12px -2px rgb(0 0 0 / 0.08), 0 2px 4px -2px rgb(0 0 0 / 0.06)` | Cards, banners |
| `shadow-md` | same as `shadow-sm` | Mid-depth floating elements/tooltips |
| `shadow-lg` | `0 20px 25px -5px rgb(0 0 0 / 0.2)` | Popovers, menus, selects, dialogs, drawers, toasts |
| `shadow-popover` | same as `shadow-sm` | Legacy alias kept for existing consumers |
| `shadow-dialog` | `0 20px 25px -5px rgb(0 0 0 / 0.25)` | Legacy alias kept for existing consumers |

## Animations

| Utility | Keyframes | Use |
| --- | --- | --- |
| `animate-accordion-down` | `height: 0` → `var(--reka-accordion-content-height)` | Opening an accordion panel |
| `animate-accordion-up` | `var(--reka-accordion-content-height)` → `height: 0` | Closing an accordion panel |
| `animate-overlay-in` | `opacity: 0` → `1` (200ms ease-out) | Dialog/drawer/overlay enter |
| `animate-overlay-out` | `opacity: 1` → `0` (150ms ease-in forwards) | Overlay exit |
| `animate-pop-in` | `opacity: 0; scale: 0.95` → `opacity: 1; scale: 1` (200ms ease-out) | Popover/select/menu/tooltip enter |
| `animate-pop-out` | `opacity: 1; scale: 1` → `opacity: 0; scale: 0.95` (150ms ease-in forwards) | Popover/select/menu exit |
| `animate-progress-slide` | `translateX(-120%)` → `translateX(360%)` (1.1s ease-in-out infinite) | Indeterminate progress bar |

Components pair these with `motion-reduce:animate-none` (or `motion-safe:` on accordion) so
reduced-motion users get instant state changes.

Beyond the colour families and the extensions above, the rest of Tailwind's default scale stays
available.

## Notes

- **Tokens are required.** The preset only wires colour values; `@myghf/ui/tokens.css` supplies
  them. Both must be imported.
- **Brand scales are not re-declared in dark mode.** Only the six semantic tokens change, so
  consumer `:root` overrides survive. Tinted components add explicit `dark:` variants
  (`*-900/40` + `*-200`) instead.
- **`dark:` needs `.dark`.** `data-theme="dark"` alone changes tokens, not variants.
- **No raw hex in components.** Use these utilities or the `--myghf-*` variables directly; the
  channel values live in the [tokens reference](/reference/tokens).
