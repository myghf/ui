# AHC-Aligned @myghf/ui Component System — Design Spec

- **Date:** 2026-12-27
- **Status:** Draft — awaiting approval
- **Package:** `@myghf/ui`
- **Scope:** Visual language + public API alignment of the whole library to the current AHC Analytics frontend so AHC can drop-replace its local `src/components/ui/*` components with `@myghf/ui`.
- **Visual reference (OpenDesign):** project `MYGHF UI AHC Component Gallery` (`myghf-ui-ahc-component-gallery-8773`), run `e470dc44-57bd-40b9-bf9e-a43d2433b9f0` (in progress at spec time). Its `index.html` + `DESIGN.md` are the visual handoff; the AHC frontend source remains the functional source of truth.

## 1. Intent & Why

`@myghf/ui` is the shared Vue 3 + Tailwind design system for MYGHF and Aswan Heart Centre. The AHC
Analytics frontend (`/home/basry/AHC/ahc-analytics/frontend`) already consumes `@myghf/ui/tokens.css`,
`@myghf/ui/tailwind-preset`, `cn`, `useTheme`, and `Accordion`, but keeps its own 75-file shadcn-vue
(Reka UI) component layer in `src/components/ui/*`. That duplicates primitives, drift between
accessibility fixes, and blocks shared visual language.

This change makes `@myghf/ui` look and operate like AHC's current components — and makes AHC's
component names, compound parts, props, slots, and events first-class `@myghf/ui` APIs — so that an
AHC consumer can replace `@/components/ui/*` imports with `@myghf/ui` without rewriting call sites.

The AHC frontend is **clinical-editorial analytics**: crisp MYGHF Blue accents (#00a2dd), white
surfaces on a `#f8f9fa` canvas, hairline `#e6e6e6` borders, 10px control radii, 12px card/dialog
radii, 38px controls, subtle layered shadows, segmented pill tabs, Instrument Sans for UI copy, and
IBM Plex Mono for numerals, table headers, eyebrows, timestamps, and codes.

## 2. Goals

1. **Visual parity** with AHC's current components across all `@myghf/ui` components, in light and
   dark themes, LTR and RTL: tokens, typography, spacing/radii/shadows, states, and motion.
2. **Exact API parity** for the component set AHC imports from `@/components/ui`: same export names,
   compound subcomponents, props, slots, events, `class` passthrough/merging, and `buttonVariants`.
3. **Fill the gap** by adding the components AHC needs that `@myghf/ui` does not ship yet (`Card*`,
   `Badge`, `Separator`, `TooltipHint`, `DateInput`, compound `Dialog*` and `Select*` parts).
4. **Restyle every existing `@myghf/ui` component** (including components AHC does not use yet, such
   as Accordion, CommandPalette, TransferList, TreeTable, charts, layout primitives) to the same
   AHC-aligned visual language.
5. Keep the library's existing contracts where they do not conflict with AHC's API: field
   integration, i18n/config labels, RTL, accessibility, Tailwind v3 + v4 support, Nuxt auto-imports,
   package build/exports.

## 3. Non-Goals / Anti-Goals

- **Not** modifying the AHC frontend repository in this pass. The deliverable is a drop-in-ready
  `@myghf/ui`; an AHC migration is a follow-up.
- **Not** porting AHC's app-specific wrappers into the library: `AppDialog`, `ConfirmDialog`, AHC's
  simple `DataTable.vue`, `FlipCard`, `AppSidebar`, `AppTopbar`, `BrandMark`, `PageHeader` (app), or
  router/stores/composables. `@myghf/ui`'s own `PageHeader`, `AppShell`, `Sidebar`, `Topbar` are
  restyled only.
- **Not** deleting or breaking the existing custom `Toaster`/`useToast()` store. Add `vue-sonner` as a dependency and bridge: `Toaster` renders a styled vue-sonner toaster when no custom `store` prop or default slot is supplied (so AHC's `<Toaster />` and `toast.success()` calls work unchanged), and keeps the custom store API when `store` or the default slot is present. AHC's vue-sonner call sites remain app-level.
- **Not** shipping a logo component or font binaries.
- **Not** adding new brand hues; only existing `--myghf-*` tokens (plus preset scale extensions).
- **Not** introducing Storybook or a new docs generator.
- **Anti-goal:** making `@myghf/ui` require AHC's `main.css` aliases (`bg-card`, `text-muted-foreground`,
  etc.) to render correctly. `@myghf/ui` components must work in any consumer that imports the tokens
  and preset.

## 4. Constraints

- Repo rules from `AGENTS.md`: `dist/` is generated; never hand-edit version or `CHANGELOG.md`;
  every user-visible change needs a changeset; use `npm`; new components must be exported from
  `src/index.ts` and registered in `src/nuxt.ts` auto-imports.
- Test guards that new/changed work must satisfy:
  - `src/index.spec.ts` (barrel `EXPECTED` list), `src/nuxt.spec.ts` (auto-import sync),
  - `src/lib/docsCoverage.spec.ts` (every runtime export mapped to an existing docs page),
  - `src/a11y.spec.ts` (axe catalog; new components/exported subcomponents need entries),
  - `src/lib/contrast.spec.ts` (**never** pair `bg-primary-500` with white text; white on
    `secondary-500`, `primary-700` must meet AA; brand tint pairs verified),
  - `src/lib/rtlCoverage.spec.ts` (logical utilities only; no physical `pl-`/`pr-`/`left-`/`right-`),
  - `src/lib/darkCoverage.spec.ts` (every light brand tint has a `dark:` variant),
  - `src/lib/tokens.spec.ts` (defined tokens = vars referenced in preset; dark block only overrides
    the semantic subset).
- Tailwind v3 and v4 support: utilities used in Vue templates must compile under both. Avoid relying
  on v4-only dynamic spacing/radius unless the preset supplies the scale for v3.
- CSS classes are compiled by consumers from the package's built JS content glob. Every utility used
  in components must exist in the preset or Tailwind defaults.

## 5. Decisions (confirmed with user)

| Topic | Decision |
| --- | --- |
| API compatibility | Mirror AHC's local shadcn-vue/Reka component API **exactly** for names, compound parts, props, slots, events, and variant helpers. Existing conflicting high-level APIs (`Dialog`, `Select`) are reworked to the compound form; docs/demos/tests move with them. Follow repo precedent for pre-1.0 breaking changes: a `minor` changeset (0.14.0 → 0.15.0), not 1.0.0. |
| Scope of restyle | Everything in `@myghf/ui` (all existing components) aligns to the AHC visual language; AHC's app-specific wrappers are out of scope. |
| Visual source of truth | Current AHC frontend (`src/assets/main.css`, `DESIGN.md`, `src/components/ui/**/*.vue`) — **not** the older teal direction in the `ahc-analytics-handoff` OpenDesign project. |
| OpenDesign deliverable | New OpenDesign project producing a component gallery (`index.html`) and porting spec (`DESIGN.md`) covering foundations and all components in light + dark, with working interactions and realistic AHC sample data. |
| Token vocabulary | Keep the existing `--myghf-*` tokens and MYGHF Tailwind class vocabulary (`bg-surface`, `bg-surface-muted`, `text-muted`, `border-border`, `bg-primary-500`). Map AHC's shadcn aliases onto these in component code (`card`→`surface`, `muted` surface→`surface-muted`, `muted-foreground`→`muted`, `accent`→`primary-50`/`primary-800` with dark `primary-900/40`/`primary-200`, `input`→`border`, `ring`→`primary-500`). Do not introduce a conflicting `muted` color name into the preset. |
| Preset scale extensions | Add to `src/tailwindPreset.js`: `fontFamily.sans` = Instrument Sans Variable → Instrument Sans → Helvetica Neue fallback; `fontFamily.mono` = IBM Plex Mono → ui-monospace fallback; `borderRadius` (`sm 4px`, `md 6px`, `lg 8px`, `xl 10px`, `2xl 12px`); `boxShadow` (`xs`, `sm`, `md`, `lg`, keeping existing `popover`/`dialog`); spacing keys needed for the AHC sizes (`0.75`, `4.5`, `5.5`, `8.5`, `9.5`). |
| Typography direction | Adopt AHC's app typography in the preset (Instrument Sans / IBM Plex Mono) and update `DESIGN.md` §4/§5 to reflect this approved direction, keeping Helvetica/GE SS Two fallbacks and Arabic rules. Consumers load the fonts, as AHC already does. |
| Solid primary button | Keep AA-safe `primary-700` with white text for solid primary buttons (library `DESIGN.md` §6 + `contrast.spec.ts` hard guard) while matching AHC's shape, shadow, press translation, hover intensity, and all other styling. Use `primary-500` for focus rings, links, selections, indicators, and non-text accents. This is a deliberate, documented accessibility deviation from AHC's bright-blue button. |
| Motion | Match AHC's subtle enter/exit and hover motion (150–220ms controls, 200–300ms overlays, press translation) without requiring `tw-animate-css`; implement with Tailwind transitions/keyframes that work in a plain consumer and respect `prefers-reduced-motion`. |
| Toast | Add `vue-sonner` as a dependency and bridge in `Toaster`: when called with no `store` prop and no default slot, render the AHC-configured vue-sonner `<Toaster>` (`position="top-right"`, `rich-colors`, `close-button`, duration `4200`, theme from `useTheme`, font/border-radius toast options) so AHC's `toast.success()`/`toast.error()` calls display unchanged; when `store` or the default slot is present, render the existing custom Reka toast store, restyled to AHC's white surface, hairline border, 12px radius, layered shadow, status icon treatment, and responsive positions. |

## 6. Architecture

### 6.1 Token & preset layer

- `src/tokens.css` keeps its current variable set and light/dark semantic blocks; add no new CSS
  variables unless a required shade truly has no token (prefer existing scales). Existing token test
  constraints stay intact.
- `src/tailwindPreset.js` gains the scale extensions from §5 and remains the single place mapping
  tokens to Tailwind. Keep existing `popover`/`dialog` shadows for existing consumers and add
  `xs`/`sm`/`md`/`lg`.
- AHC class translation cheat-sheet for component authors:
  - `bg-card` → `bg-surface`, `bg-popover` → `bg-surface`, `bg-muted` → `bg-surface-muted`,
    `text-muted-foreground` → `text-muted`, `border-input` → `border-border`,
    `focus-visible:ring-ring/xx` → `focus-visible:ring-primary-500/xx`,
    `bg-primary` → `bg-primary-700` (solid button) or `primary-500` (accents/rings/indicators),
    `text-primary` → `text-primary-500` / `primary-600` per contrast context,
    `bg-accent text-accent-foreground` → `bg-primary-50 text-primary-800 dark:bg-primary-900/40 dark:text-primary-200`,
    `bg-secondary` → `bg-secondary-500`, `bg-destructive` → `bg-error-500`,
    `rounded` scale is guaranteed by the preset extensions (AHC's 10px `xl`, 12px `2xl`).
- Dark mode: semantic surfaces adapt automatically; every light brand-tint (`*-50`/`*-100`, etc.) needs
  a dark variant per the dark-tint rule. Keep `dark:` variant activated by `.dark` class + tokens
  also react to `[data-theme='dark']`.

### 6.2 API layer & compatibility

- New/mirrored components live in `src/components/<name>/` alongside existing components; all public
  symbols are re-exported from `src/index.ts` and mirrored in `src/nuxt.ts`
  `AUTO_IMPORT_COMPONENTS`.
- Components use Vue 3 `<script setup lang="ts">`, Reka UI primitives, `cn()` merging, and merge
  incoming `class` props/attrs through `cn` so consumer classes can override. `defineOptions({
  inheritAttrs: false })` is used where attrs must target an inner primitive.
- Type exports for props/variants (`ButtonVariants`, `Step`, `DrawerPosition`, etc.) stay alongside
  components.
- Existing `@myghf/ui`-specific props remain additive where they do not collide with AHC's API
  (`Button` keeps `loading`/`icon`/`iconTrailing`/`iconPos`/`label`/`type`; `Input` keeps
  `leadingIcon`/`trailingIcon`/field integration; `Select` compounds remain the public API).
- Field integration (`useFieldControl`) and localized labels (`useMyGhfConfig`) remain wired into
  form controls.

### 6.3 Component inventory & required parity

#### A. AHC shadcn-compatible modules (mirror exactly; also restyled)

| Module | Required public exports | API / behavior notes (from AHC source) |
| --- | --- | --- |
| `Button` | `Button`, `buttonVariants`, `ButtonVariants` | Primitive-based (`as`, `asChild`), variants `default/destructive/success/warning/outline/secondary/ghost/link/soft`, sizes `default/sm/lg/icon/icon-sm/icon-lg`; 38px default height, 10px radius, shadow-xs + active translate on solid variants; keep `loading`/`icon`/`iconTrailing`/`iconPos`/`label`/`type` extras and `aria-busy`/disabled semantics. Default solid uses `primary-700` per §5. |
| `Input` | `Input` | Root is the `<input>` (wrappers for icon slots must not break class targeting); props `modelValue`/`defaultValue`, `class`, existing extra props; update:modelValue emits string/number; AHC focus ring/border/height styling. |
| `Label` | `Label` | Reka Label wrapper with `for`/attrs; 0.8rem medium `text-foreground/85`, flex/gap, `select-none`, peer-disabled; keep `required` marker + FormField `for` fallback. |
| `Select` | `Select`, `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem` | Compound Reka select: `Select` = `SelectRoot` props/emits + clear context; `SelectTrigger` relative wrapper with chevron and optional `clearable` X; `SelectContent` portal popper, z-100, 12px radius, 6px side offset, p-1.5 viewport; `SelectItem` check indicator in primary. Replace the old single-component `Select` (options API) with this compound API. |
| `Dialog` | `Dialog`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogFooter`, `DialogClose` | Mirror AHC parts: `Dialog` = `DialogRoot`; `DialogContent` portal + ink overlay (`bg-[#071817]/45 backdrop-blur-[2px]`), centered 12px radius white panel, p-6, shadow-lg, optional close (top-right), `persistent` interaction handling, `showClose`, emits `escapeKeyDown`/`pointerDownOutside`/`interactOutside`; `DialogFooter` right-aligned column-reverse on mobile. Replace old single-component `Dialog` (visible/title API). |
| `DropdownMenu` | `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuItem`, `DropdownMenuLabel`, `DropdownMenuSeparator` (+ keep `DropdownMenuGroup`) | Match AHC defaults (content align `end`, sideOffset 8, p-1.5, 10–12px radius, `z-100`; item `variant` destructive; label mono uppercase; trigger default asChild if AHC does). Verify current defaults against AHC source before implementing. |
| `Tabs` | `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent` | Keep existing compound names; align AHC styling: segmented pill track (`rounded-xl border border-border/70 bg-surface-muted/70 p-1`), active trigger white card + shadow-xs, `TabsContent` exists; pass through Reka props/class. `TabsContent` has no default padding (AHC parity); the existing `padding` prop remains opt-in. |
| `Table` | `Table`, `TableHeader`, `TableBody`, `TableRow`, `TableHead`, `TableCell` (+ keep `TableEmpty`, `TablePagination`) | `Table` renders scroll wrapper + table with no outer border/container by default (AHC parity; existing `contained` is opt-in, default `false`); header bottom hairlines, mono uppercase 0.68rem `text-muted`, row hover `bg-surface-muted/45`, 12px cell padding, `data-[state=selected]` support. Keep internal DataTable/Pagination working with the updated primitives. |
| `Card` (new) | `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter` | Simple style wrappers: `rounded-2xl border bg-surface shadow-sm`; header/footer/content padding 20px; title 16px semibold tracking-tight; description text-sm `text-muted`. |
| `Badge` (new) | `Badge` | cva-like variant function exposed internally or as helper; variants `default/secondary/outline/success/warning/info/destructive/accent`; mono uppercase 0.68rem, tracking 0.08em, rounded-md, soft tinted borders/backgrounds, icon sizing. |
| `Avatar` | `Avatar` | Mirror AHC props `src/alt/name/class/fallbackClass`; Reka Avatar root/image/fallback (or equivalent error fallback) with 36px default, accent background, mono initials, ring; keep `size`/`initials` extras if non-breaking. |
| `Checkbox` | `Checkbox` | Reka checkbox props + class; 18px (`size-4.5`), `rounded-md`, `border-input`, checked primary, Check icon; keep field integration (`invalid`/`required`/`id`). |
| `Switch` | `Switch` | Reka switch props + class; 38×22 track (`w-9.5 h-5.5`), 18px thumb, primary checked, shadow-inner track; keep field integration + optional `size`. |
| `Progress` | `Progress` | AHC props `indeterminate?: boolean` (default `undefined` in Vue so it can be resolved) + `class`; effective indeterminate when `indeterminate === true` or (`indeterminate` is unset and `modelValue` is null/undefined). This renders AHC's `<Progress />` indeterminate by default while keeping legacy `<Progress :model-value="45" />` determinate; explicit `indeterminate` always wins. Indeterminate uses AHC's sliding bar; determinate uses existing `modelValue`/`max`; `bg-primary-500` on `bg-primary-500/10`; keep `size`/`tone`/`label`. |
| `Skeleton` | `Skeleton` | `animate-pulse rounded-xl bg-surface-muted`; class passthrough merges; keep optional `width`/`height`/`rounded`. |
| `Separator` (new) | `Separator` | Reka Separator horizontal/vertical, `bg-border`, `shrink-0`, `decorative` default true. |
| `Tooltip` module | `TooltipHint` (new), `Tooltip` (existing) | `TooltipHint`: AHC-compatible props `text`, `side`, `delay`, content slot; dark inverted tooltip (`bg-foreground text-background`, rounded-lg, max-w-xs, shadow-md, arrow). Restyle existing `Tooltip` to the same visual treatment while keeping its API. |
| `DateInput` (new) | `DateInput` | Match AHC's editable ISO `YYYY-MM-DD` input + popover calendar (month/year/year-range views, Today/Clear, testids `date-input-*`), props `modelValue` (ISO string|null), `inputId`, `disabled`, `invalid`, `placeholder`; tokens for styling. Keep existing `DatePicker` intact and restyled. |
| `Sonner`/toast | `Toaster`, `Toast`, `useToast`, `createToastStore` | `Toaster` bridges both APIs: bare `<Toaster />` (no `store`, no default slot) renders a styled vue-sonner toaster so AHC's existing `toast.*()` calls work after swapping the import; custom store usage keeps rendering the custom `Toast` stack restyled to AHC's surface/hairline/layered shadow/status/near-viewport sizing and responsive positions. Add `vue-sonner` to `dependencies` (and import its CSS in docs/tests where needed). |

The `Button`/`Dialog`/`Select` API moves are breaking for existing `@myghf/ui` consumers; update
docs/demos/unit tests/harness accordingly and call them out in the changeset.

**Default-resolution rule:** where an AHC component's default collides with an existing `@myghf/ui`
default, AHC parity wins for the visible default (so AHC call sites behave identically). Existing
extras may remain as opt-in props when they do not change the AHC default (`Table.contained` now
defaults `false`; `TabsContent.padding` defaults `false`; `Progress.indeterminate` resolves as
described above). All such changes are documented in the changeset and migration notes.

#### B. Restyle all remaining `@myghf/ui` components to the same language

All other exported components must be audited and aligned to the AHC-aligned visual system:
`Accordion`, `Alert`/`Message`, `AppShell`, `BarChart`, `Breadcrumbs`, `Button`, `Checkbox`,
`Combobox`, `CommandPalette`, `Container`, `DataTable`, `DatePicker`, `Drawer`, `DropdownMenu`,
`FileUpload`, `FormErrors`, `FormField`/`FormDescription`/`FormMessage`, `Grid`, `Icon`, `Inline`,
`Input`, `InputNumber`, `Label`, `PageContent`, `PageHeader`, `Password`, `Popover`, `Progress`,
`RadioGroup`, `SelectButton`, `Sidebar`, `Skeleton`, `Sparkline`, `Spinner`, `Stack`, `StatCard`,
`StatusBadge`, `Stepper`, `Switch`, `Table` family, `Tabs`, `Tag`, `Textarea`, `ThemeToggle`,
`TimePicker`, `Timeline`/`TimelineItem`, `Toast`/`Toaster`, `Tooltip`, `Topbar`, `TransferList`,
`TreeSelect`, `TreeTable`.

Rules for the restyle:
- Use 10px radii on controls (`rounded-xl`), 12px on cards/panels/dialogs/overlays (`rounded-2xl`),
  8px on small inner items (`rounded-lg`), 6px on tiny chips/checkboxes.
- Controls at AHC heights (38px default, 32px small, 44px large); inputs/buttons pair with shadow-xs
  and AHC focus rings (`ring-2 ring-primary-500/20–45` with offset where needed).
- Hairline borders, layered shadows, clean hover/selected tints, mono uppercase metadata/headers,
  tabular numerals where figures appear, loading/empty/error states consistent with AHC.
- Replace legacy hard-coded sizes/radii/shadows and ensure dark-mode equivalents for all tints.
- Keep all component-specific logic, props, events, slots, i18n labels, and accessibility behavior.

### 6.4 Exports, docs, tests

- `src/index.ts`: add all new exports and re-export `buttonVariants`.
- `src/nuxt.ts`: add every new component export to `AUTO_IMPORT_COMPONENTS`.
- `src/index.spec.ts` (`EXPECTED`) and `src/lib/docsCoverage.spec.ts` (`MAP`) updated for all new
  exports.
- Add/refresh docs pages and live demos under `docs/components/*.md` and
  `docs/.vitepress/theme/demos/**` for every changed/new component, including AHC-style examples.
- Update `DESIGN.md` typography/component guidance to the approved AHC-aligned direction (keep brand
  logo/color rules intact).
- Tests:
  - Unit tests for parity behaviors: compound Select open/select/clear, compound Dialog open/close/
    persistent, DropdownMenu defaults, Tabs active state, Table/DataTable rendering, Card/Badge/
    Separator/Avatar/Checkbox/Switch/Progress/Skeleton/TooltipHint/DateInput interactions,
    Button `asChild`/variants/sizes/loading, Input class targeting.
  - `src/a11y.spec.ts`: mount every new component/subcomponent; overlay tests for Dialog content.
  - `src/lib/contrast.spec.ts`: keep passing; add any new solid/tint pairing guards.
  - Browser tests (`npm run test:browser`) green in light/dark × LTR/RTL.
  - `npm run typecheck`, `npm test`, `npm run build`, `npm run check:package`,
    `npm run test:consumer`.
- Changeset: one `minor` changeset summarizing AHC-aligned visual refresh + API alignment (note the
  breaking compound Dialog/Select changes and migration).

## 7. OpenDesign Gallery

- Project `myghf-ui-ahc-component-gallery-8773` is generating `index.html` + `DESIGN.md` using the
  exact AHC token/visual spec. When the run succeeds, pull the artifact and use it as the visual
  review reference (also compare against the live AHC frontend). Do not implement from the stale teal
  `ahc-analytics-handoff` doc.
- The gallery is a required visual handoff to review before merge. AHC source and tokens remain
  authoritative for components AHC uses; for components AHC does not use, the gallery recipes plus
  the AHC foundations/preset are the visual reference. If the gallery is missing or conflicts with
  AHC source, follow AHC source/tokens and record the deviation.

## 8. What's Left to the Builder

- Choose implementation order (suggested: preset/scale extensions + `Button`/`Input`/`Label`/`Badge`/
  `Card`/`Separator`/`Skeleton` first, then overlays `Dialog`/`Select`/`DropdownMenu`/`Tabs`/
  `Tooltip`/`Popover`, then tables/data, then the rest, then docs/tests/changeset).
- Decide whether to keep any legacy convenience aliases for removed single-component `Dialog`/`Select`
  (not required by the confirmed direction).
- Choose the concrete motion implementation for overlays without `tw-animate-css`.
- Decide the exact dark-mode mappings for each AHC `accent`/tinted variant while keeping
  `darkCoverage` and contrast tests green.
- Add any missing labels to `MyGhfConfig` if new components need i18n text.
- Update `tests/browser/Harness.vue` to cover new components and keep browser a11y coverage accurate.
- Verify docs live demos render in both light/dark and RTL.
