# MYGHF Design Guidelines

Machine-readable design system for the **Magdi Yacoub Global Heart Foundation (MYGHF)** and the
**Aswan Heart Centre (AHC)**, applied to the `@myghf/ui` component library.

Source: MYGHF brand manual, adapted for this repository.

> This file is written for AI agents and developers. Follow it literally when building UI with
> `@myghf/ui` or producing any MYGHF-branded material. If a request conflicts with these rules,
> follow the rules unless a human explicitly overrides them.

---

## 1. Brand Identity

- **Organization:** Magdi Yacoub Global Heart Foundation (MYGHF)
- **Facility:** Aswan Heart Centre (AHC)
- **Also in use:** Aswan Research Centre (ARC)
- **Bilingual:** English and Arabic are both first-class. Arabic is RTL.
- **Website:** https://myglobalheart.org
- **Tone:** Humanitarian, clinical, trustworthy, warm, dignified. Not playful, not corporate-cold.

### Brand name forms

| Context | Correct form |
| --- | --- |
| Full name | Magdi Yacoub Global Heart Foundation |
| Short name | MYGHF |
| Facility | Aswan Heart Centre |
| Facility short | AHC |

Do not invent abbreviations (e.g. never "MJHF", never "MY Heart Foundation").

---

## 2. Logo

### 2.1 What the logo is

A stylized **heart outline** formed by two strokes (blue swoosh + red loop) sitting above a set of
**golden mountain peaks**, with a stacked wordmark below:

```
MAGDI YACOUB GLOBAL      <- Trajan Pro, letterspaced caps
HEART FOUNDATION         <- Trajan Pro, letterspaced caps
ASWAN HEART CENTRE / ASWAN RESEARCH CENTRE  <- Trajan Pro, letterspaced caps, smallest
```

Do **not** recreate the logo from fonts/CSS primitives. Always place the official raster or vector
asset. If no asset is available, ask for it — do not approximate.

**This library does not ship the logo or a logo component.** Logo rules apply to the applications
and materials that consume `@myghf/ui`.

### 2.2 Variations

Pick based on audience and language:

| Variation | Use |
| --- | --- |
| Aswan Heart Centre — English | Default for English materials about AHC |
| Aswan Heart Centre — Arabic | Default for Arabic materials about AHC |
| Aswan Research Centre — English | Materials about the research arm (ARC) |

Never mix the AHC and ARC sub-lines, and never mix English and Arabic sub-lines within one lockup.

### 2.3 Color usage

- **Primary (full color):** blue + red + gold mark with black wordmark. Use on white or light backgrounds.
- **Black monochrome:** permitted on white/light backgrounds.
- **White (reversed):** permitted only on these backgrounds:
  - Black `#000000`
  - MYGHF Blue `#00A2DD`
  - MYGHF Gold `#EDA827`
  - MYGHF Red `#E9322B`

Do not place the reversed (white) logo on mid-tone colors, photographs, or gradients.

### 2.4 Clear space

Minimum clear space on all four sides = **`x`**, where `x` is the cap-height of the
"HEART FOUNDATION" line in the wordmark (~1/8 of the logo's total height).

Practical rule: leave clear space equal to the height of the "HEART FOUNDATION" text block on every
side. No text, image edge, or other logo may enter this zone.

### 2.5 Minimum size

- **Minimum width: 2 cm (≈ 0.79 in / ≈ 57 px at 72 dpi).** Never render the logo smaller.
- For print below this, use the mono version only after checking legibility of the wordmark.

### 2.6 Logo don'ts (hard rules)

Never:

1. Squeeze (non-uniform scale)
2. Stretch (non-uniform scale)
3. Change the font of the wordmark
4. Outline / stroke the logo
5. Change any logo color
6. Place on a distracting or busy background

Always scale proportionally. Always preserve the aspect ratio of the source asset.

---

## 3. Color Palette

These values are implemented as CSS custom properties (`--myghf-*`) in
[`src/tokens.css`](./src/tokens.css) and exposed to Tailwind via
[`src/tailwindPreset.js`](./src/tailwindPreset.js). **Use the token or Tailwind class, never a raw
hex value, in component code.**

### Primary

| Name | Hex | Token | Tailwind | Role |
| --- | --- | --- | --- | --- |
| MYGHF Blue | `#00A2DD` | `--myghf-primary-500` | `primary-500` | Primary brand color, CTAs, headers, sub-brand sections |
| MYGHF Gold | `#EDA827` | `--myghf-warning-500` | `warning-500` | Accent, highlights, the mountain mark |
| MYGHF Red | `#E9322B` | `--myghf-error-500` | `error-500` | Accent, the heart loop, emphasis, alerts |

### Secondary

| Name | Hex | Token | Tailwind | Role |
| --- | --- | --- | --- | --- |
| MYGHF Plum | `#984C7C` | `--myghf-secondary-500` | `secondary-500` | Supporting sections, charts |
| MYGHF Teal | `#0DA79E` | `--myghf-success-500` | `success-500` | Supporting sections, charts, success |
| MYGHF Black | `#000000` | `--myghf-foreground` | `foreground` | Text, reversed logo backgrounds |

### Neutrals

| Name | Hex | Token | Tailwind | Role |
| --- | --- | --- | --- | --- |
| White | `#FFFFFF` | `--myghf-surface` | `surface` | Cards, default surface |
| Light gray | `#E6E6E6` | `--myghf-border` | `border` | Dividers, borders |
| Mid gray | `#808080` | `--myghf-muted` | `muted` / `grey` | Secondary text, placeholders |
| Page background | `#f8f9fa` | `--myghf-background` | `background` | App background (see divergences) |

### Tints

Every brand color is implemented as an **11-step scale (`50`–`900`, `500` = the brand value)**.
Use lighter steps for backgrounds and hover states, darker steps for text on light tints and for
emphasis. Never introduce new hues.

### Color rules

- Blue is the dominant brand color. Gold and red are accents; don't let them dominate.
- Maximum of **two** primary brand colors plus neutrals in a single layout.
- Text: black on light, white on blue/black. Never red text on blue, never gold text on white at
  small sizes (contrast fails).
- Maintain WCAG AA contrast (4.5:1 body, 3:1 large text) — verify before shipping.

### Dark Mode

Dark mode activates via `[data-theme="dark"]` or `.dark` on `<html>`. The shared
[`tokens.css`](./src/tokens.css) block remaps **only** the semantic layer and sets
`color-scheme: dark` (so native controls match). The brand scales (`primary`…`info`, steps
`50`–`900`) are **unchanged** in dark mode — never re-declare them in a dark block, or you shadow a
consumer's `:root` overrides whenever dark mode is active.

| Token | Light (`:root`) | Dark | Role |
| --- | --- | --- | --- |
| `--myghf-background` | `248 249 250` | `15 18 23` | App background |
| `--myghf-foreground` | `0 0 0` | `243 244 246` | Body text |
| `--myghf-surface` | `255 255 255` | `26 30 37` | Cards, panels |
| `--myghf-surface-muted` | `243 244 246` | `39 44 53` | Muted surfaces |
| `--myghf-border` | `230 230 230` | `55 61 71` | Dividers, borders |
| `--myghf-muted` | `128 128 128` | `156 163 175` | Secondary text, placeholders |

Brand-tinted surfaces must not reuse light tints on dark. The rule: dark tints pair a **`*-900/40`
background with `*-200` text** (and `*-700` borders for outlines), e.g.
`dark:bg-primary-900/40 dark:text-primary-200`. This is codified in
[`src/lib/tones.ts`](./src/lib/tones.ts) and consumed by `Tag`, `Alert`/`Message`, and `Toast`.

Components that style with semantic utilities (`bg-surface`, `text-foreground`, `border-border`)
adapt automatically; only tinted or edge-case components need explicit `dark:` variants.

> Tailwind `dark:` utilities require the `.dark` class. `[data-theme="dark"]` alone drives the token
> block only — see Divergences & Known Gaps.

---

## 4. Typography

### 4.1 English

| Font | Weights | Tailwind | Use |
| --- | --- | --- | --- |
| **Instrument Sans Variable** | Variable (400–700) | `font-sans` (default) | All English body copy, UI, headings (AHC-aligned UI typeface) |
| **Helvetica Neue** | Light, Regular, Medium, Bold | `font-sans` fallback | Fallback when Instrument Sans is not loaded |
| **IBM Plex Mono** | 400, 500, 600 | `font-mono` | Numerals, KPIs, table headers, eyebrows, timestamps, codes |
| **Trajan Pro** | Regular, Bold | `font-serif` | Formal / ceremonial headlines, invitations, the wordmark |

### 4.2 Arabic

| Font | Weights | Tailwind | Use |
| --- | --- | --- | --- |
| **GE SS Two** | Light, Medium, Bold | `font-ar` | Primary Arabic typeface (headings + body) |
| **Adobe Arabic** | Regular, Bold | `font-ar` (fallback) | Secondary Arabic typeface |

### 4.3 Type rules

- Instrument Sans is the default UI typeface (AHC Analytics-aligned, falling back to Helvetica
  Neue when not loaded); IBM Plex Mono is the metadata/numeral face. Use Trajan Pro only for
  formal pieces.
- Do not substitute fonts silently. If a brand font is unavailable, use the fallback stack and tell
  the human which font is missing.
- Wordmark letterforms are Trajan Pro — never re-render the wordmark in another font.
- Arabic and English are not mixed within one sentence or one logo lockup.
- Letter-spacing is part of the identity: wordmark and formal headlines use wide tracking; body copy
  is normal tracking.
- Set the Arabic font on RTL content: `<div dir="rtl" class="font-ar">…</div>`.

---

## 5. Applying This To This Library (AI Instructions)

1. **Tokens first.** Use the `--myghf-*` custom properties or the Tailwind classes from the preset.
   Do not hard-code hex values in components. Add a new token only if no existing token fits.
   `Alert`/`Message`, `Toast`, `InputNumber`, `Drawer`, and `ThemeToggle` (Button-style ghost styling
   plus semantic tokens) style from the shared semantic tokens (and the `lib/tones.ts` map) rather than
   raw colors; use the `*-900/40` / `*-200` dark-tint rule from §3 when a brand tint is needed.
2. **Blue as primary.** Use `primary-500` for brand surfaces and interactive accents
   (focus rings, links, selected-state borders); the primary **button** uses `primary-700`
   with white text so it meets WCAG AA. `warning-500` and `error-500` as accents only.
3. **Logo handling.** The library ships no logo. Consumers must use an official asset, preserve
   aspect ratio, respect the 2 cm minimum width and `x` clear space, and only use the white version
   on the four approved backgrounds.
4. **Typography.** Default to `font-sans` (Instrument Sans Variable → Helvetica Neue); use
   `font-mono` (IBM Plex Mono) for numerals, KPIs, table headers, eyebrows, timestamps, and codes;
   use `font-serif` (Trajan Pro) only for formal pieces. Arabic uses `font-ar` (GE SS Two).
5. **Bilingual / RTL.** Support `dir="rtl"` and never mix scripts inside a lockup. Prefer
   **logical** utilities (`ps-*`, `pe-*`, `ms-*`, `me-*`, `start-*`, `end-*`, `text-start`,
   `text-end`) over physical ones (`pl-*`, `pr-*`, `ml-*`, `mr-*`, `left-*`, `right-*`).
   Directional icons use the `rtl:` variant (e.g. `rtl:rotate-180`). Newer components follow this:
   `Drawer` exposes logical `start`/`end` positions that mirror and flip in RTL, `Toaster` viewports
   use `start-*`/`end-*` (one per logical position), `InputNumber` places `prefix`/`suffix` with
   logical spacing, and `DatePicker`'s nav chevrons use `rtl:rotate-180`.
6. **Accessibility.** Check contrast against the palette above; do not invent colors to fix
   contrast — switch to black/white text instead. Interactive elements must be keyboard reachable
   and expose accessible names.
7. **Restraint.** White space is part of the brand. Do not fill the layout. Never add gradients,
   drop shadows, bevels, or decorative effects to the logo.
8. **Component visual contract (AHC-aligned).** Controls are 38px (`h-9.5`) with `rounded-xl`
   (10px), `border-border`, `bg-surface`, `shadow-xs`, and a blue `ring-2 ring-primary-500/20`
   focus treatment (invalid: `border-error-500` + `ring-error-500/25`). Cards/dialogs use
   `rounded-2xl` (12px) with `shadow-sm`/`shadow-lg`; overlays use the ink tint `#071817/45`
   with a 2px blur; floating menus/popovers/drawers use `shadow-lg` at `z-[100]` (dialog `z-60`,
   tooltip `z-110`). Export APIs mirror the AHC shadcn-vue layer: `buttonVariants` + Button
   variants `default/destructive/success/warning/outline/secondary/ghost/link/soft`; compound
   `Dialog*`, `Select*`, `DropdownMenu*`, `Tabs*`, `Table*`, plus `Card*`, `Badge`, `Separator`,
   `TooltipHint`, `DateInput`. Solid primary buttons stay `primary-700` (§6); selected calendar
   and picker cells also use `primary-700` so white text stays AA-safe. `Table` is borderless by
   default (use `contained` or wrap in a card); `TabsContent` has no default padding.

---

## 6. Divergences & Known Gaps

Where this implementation intentionally differs from, or does not yet fully satisfy, the brand
manual:

- **Page background.** The brand's default background is pure white; the library uses `#f8f9fa`
  so white surfaces (`surface`) remain visually distinct. Override `--myghf-background` to
  `255 255 255` for strict brand-white.
- **Destructive button contrast.** White text on `error-500` (`#E9322B`) is ≈4.2:1 — just under
  AA for small text. For small destructive labels prefer `error-600` (≈5.3:1) or larger text.
- **Primary button contrast (resolved — was issue #12).** White text on
  `primary-500` (MYGHF Blue `#00A2DD`) is ≈2.9:1 — below AA and the 3:1
  large-text threshold. The primary action therefore uses `primary-700`
  (≈6.6:1) with white text, and `primary-800` on hover. `src/lib/contrast.spec.ts`
  asserts the pair meets AA and fails the suite if any component pairs
  `bg-primary-500` with white text.
- **Muted text contrast.** `--myghf-muted` (`#808080`, the brand mid-gray) is ≈3.95:1 on
  `surface` — below AA for normal text (it passes for large text and non-text UI). Keep
  `text-muted` to short, non-essential text, or use `text-foreground` where the text matters;
  it is pinned as a known exception in `src/lib/contrast.spec.ts`.
- **Typography.** The library previously shipped `DM Sans`; it is not a brand font and has been
  replaced by the AHC-aligned stack: Instrument Sans Variable (fallback Helvetica Neue) as
  `font-sans`, IBM Plex Mono as `font-mono`, plus the Trajan Pro / GE SS Two / Adobe Arabic
  families. These webfonts (Instrument Sans, IBM Plex Mono, Helvetica Neue, Trajan Pro, GE SS
  Two, Adobe Arabic) are not bundled here — consumers load them (for example via `@fontsource`)
  or rely on the fallbacks.
- **Logo.** No logo asset or component is included in the package.
- **Dark mode selector.** Tailwind `dark:` utilities require the `.dark` class. The
  `[data-theme="dark"]` selector drives the token block only, so applying `data-theme="dark"` by
  hand without `.dark` yields dark tokens but keeps `dark:` variants inactive. `useTheme` (default
  `attribute: 'both'`) sets both so the two agree.
- **Dark tint contrast.** Dark brand tints use `*-900/40` backgrounds with `*-200` text. WCAG AA
  for these pairs — and for the light `*-800` on `*-100` tint pair — is asserted by
  `src/lib/contrast.spec.ts`, which parses these tokens.
- **Drawer scroll lock.** `preventScroll: false` is only effective with `backdrop: false`, because
  reka's dialog overlay owns the body scroll lock whenever a backdrop is rendered.
- **RTL coverage.** Directional icon flips and logical-property fixes are in place — including
  `Drawer`'s `start`/`end` positions, `Toaster`'s logical viewports, `DatePicker`'s
  `rtl:rotate-180` chevrons, and `TransferList`'s logical `text-start` row labels. New components
  must be checked against rule 5 above. A source-level guard against physical utilities is planned;
  there is still no automated RTL visual test.
- **Fonts.** No `@font-face` declarations are shipped.

---

## 7. Scope Notes

This file covers brand identity, logo usage, color, and typography as they apply to the
`@myghf/ui` library, plus the rules for building with it. The source brand manual's stationery,
templates, and communication-guide sections are not included, so they are not specified here.

Extend this file rather than creating separate design docs. If a token or component changes the
brand rules, update the relevant section here in the same pull request.
