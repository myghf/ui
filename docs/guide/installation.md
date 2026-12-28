# Installation

## Requirements

| Dependency | Version | Notes |
| --- | --- | --- |
| `vue` | `^3.5.0` | Peer dependency |
| `tailwindcss` | `^3.4.0 \|\| ^4.0.0` | Peer dependency; Tailwind CSS v4 setup shown here |
| `@nuxtjs/tailwindcss` | `^6.0.0` | Optional peer, only for the Nuxt module's automatic Tailwind wiring |
| `@nuxt/kit` / `@nuxt/schema` | `>=3.0.0` | Optional peers, only for `@myghf/ui/nuxt` (usually already present in Nuxt) |

Both core peers are declared on the package, so your package manager will warn if they are
missing or out of range. The JavaScript preset is loaded in Tailwind 4 through the
`@config` directive; Tailwind 3 keeps working with the same preset for consumers such as
`@nuxtjs/tailwindcss` v6.

## Dependencies installed with the package

These runtime dependencies are declared on `@myghf/ui` and install automatically — you do
not list them yourself:

| Dependency | Used for |
| --- | --- |
| [`reka-ui`](https://reka-ui.com) | Accessible primitives behind Dialog, Select, DropdownMenu, Tabs, Tooltip, Popover, Accordion, Drawer, Toast, Checkbox, Switch, RadioGroup, Combobox, TreeSelect, Progress, and form controls |
| [`@lucide/vue`](https://lucide.dev) | The `Icon` component and built-in control glyphs (chevrons, check, close, calendar, eye, upload, etc.) |
| `@tanstack/vue-table` | `DataTable` sorting, filtering, expansion, selection, and pagination |
| `d3-scale` + `d3-shape` | `Sparkline` and `BarChart` geometry |
| `@internationalized/date` | `DatePicker` date arithmetic and calendar helpers |
| `clsx` + `tailwind-merge` | The exported `cn()` class-merging utility used by every component |
| `tailwind-variants` | Component variant recipes (`Button`, etc.) |
| [`vue-sonner`](https://github.com/xiaoluoboding/vue-sonner) | The bare `<Toaster />` bridge so AHC's existing `toast.*()` calls work unchanged |

### Optional: load the AHC fonts

The preset maps `font-sans` to **Instrument Sans Variable** (falling back to Instrument
Sans, then Helvetica Neue) and `font-mono` to **IBM Plex Mono**. Font files are not bundled
with the package; load them with Fontsource (or supply your own `@font-face` rules):

```bash
npm install @fontsource-variable/instrument-sans @fontsource/ibm-plex-mono
```

```ts
// main.ts
import '@fontsource-variable/instrument-sans'
import '@fontsource/ibm-plex-mono/400.css'
import '@fontsource/ibm-plex-mono/500.css'
import '@fontsource/ibm-plex-mono/600.css'
```

Without them, the preset's fallback stacks (Helvetica Neue / system monospace) still work.

### Optional: `vue-sonner` CSS

`vue-sonner` is installed as a dependency of `@myghf/ui`, but its stylesheet must be
imported once from your app CSS so the bare `<Toaster />` renders styled toasts:

```css
/* app.css — alongside Tailwind and the tokens */
@import 'vue-sonner/style.css';
```

AHC's `src/assets/main.css` already imports it. If your package manager does not expose
transitive CSS (strict pnpm/Yarn PnP) or you call `import { toast } from 'vue-sonner'`
directly, add it as a direct dependency: `npm install vue-sonner`.

## Install

```bash
npm install @myghf/ui
```

With the optional font and direct toast packages:

```bash
npm install @myghf/ui vue-sonner @fontsource-variable/instrument-sans @fontsource/ibm-plex-mono
```

The package is published to the public npm registry under the `@myghf` scope. This
repository commits `package-lock.json`, so use `npm`.

## Entry points

| Import | Contents |
| --- | --- |
| `@myghf/ui` | Components, composables, `buttonVariants`, utilities, and types |
| `@myghf/ui/tokens.css` | The `--myghf-*` CSS custom properties (light and dark) |
| `@myghf/ui/tailwind-preset` | The Tailwind preset (default export: colours, radii, shadows, spacing, fonts, motion) |
| `@myghf/ui/nuxt` | Optional Nuxt module (auto-imports + Tailwind wiring) |

```ts
import {
  Badge,
  Button,
  buttonVariants,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  DateInput,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Toaster,
  TooltipHint,
} from '@myghf/ui'
```

```css
@import '@myghf/ui/tokens.css';
```

```js
import myghfPreset from '@myghf/ui/tailwind-preset'
```

The package is ESM-only and ships bundled types at `dist/index.d.ts`, so no separate
`@types` package is needed.

## Next steps

- Continue with [Setup](/guide/setup) to wire the tokens, preset, fonts, and content globs
  into your app.
- Replacing AHC's local `src/components/ui` layer? See the
  [AHC drop-in guide](/guide/ahc-drop-in) for the import map and snippets.
