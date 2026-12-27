<script setup lang="ts">
import MinimalForm from '../.vitepress/theme/demos/setup/minimal-form.vue'
</script>

# Setup

Wiring the library into an app takes three steps: import the tokens, load the Tailwind
preset, and make sure Tailwind can see the library's classes.

## 1. Import the tokens (and toast CSS)

Import the token stylesheet **once**, from your app entry stylesheet:

```css
/* app.css */
@import 'tailwindcss';
@import 'vue-sonner/style.css';   /* required only for the bare <Toaster /> bridge */
@import '@myghf/ui/tokens.css';
@config './tailwind.config.js';
```

`tokens.css` defines the `--myghf-*` custom properties on `:root` and a dark block under
both `[data-theme='dark']` and `.dark`. Import it before your own rules so your overrides
win by source order. The [preset step](#2-load-the-tailwind-preset) below adds Tailwind
itself.

## 2. Load the Tailwind preset

Tailwind CSS v4 loads JavaScript config files from CSS. Import Tailwind and point it at your
config with `@config` (adjust the path if your config lives elsewhere):

```css
/* app.css */
@import 'tailwindcss';
@import 'vue-sonner/style.css';
@import '@myghf/ui/tokens.css';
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

On Tailwind CSS v3, use the same `tailwind.config.js` and keep the `@tailwind base;`,
`@tailwind components;`, and `@tailwind utilities;` directives instead of `@import 'tailwindcss';`
and `@config`.

The preset provides:

- the brand colour scales — `primary`, `secondary`, `success`, `warning`, `error`, `info`
  (steps `50`–`900`);
- the semantic colours — `background`, `foreground`, `surface`, `surface-muted`, `border`,
  `muted` (plus the `grey` alias);
- the font families — `sans` (Instrument Sans Variable → Helvetica Neue), `mono` (IBM Plex
  Mono), `serif` (Trajan Pro), and `ar` (GE SS Two);
- the radius scale — `sm` 4px, `md` 6px, `lg` 8px, `xl` 10px (controls), `2xl` 12px
  (cards/dialogs);
- the spacing additions used by the controls — `0.75` (3px), `4.5`, `5.5`, `8.5`, `9.5`
  (38px controls);
- the shadows — `xs`, `sm`, `md`, `lg`, plus `popover` and `dialog`;
- the motion scales — `accordion-down`/`accordion-up`, `overlay-in`/`overlay-out`,
  `pop-in`/`pop-out`, and `progress-slide`;
- `darkMode: ['class', '.dark']`.

### Load the AHC fonts (optional)

The preset names Instrument Sans Variable and IBM Plex Mono first in its stacks. Font files
are not bundled; install them with Fontsource (see [Installation](/guide/installation)) and
import them once in your entry:

```ts
// main.ts
import '@fontsource-variable/instrument-sans'
import '@fontsource/ibm-plex-mono/400.css'
import '@fontsource/ibm-plex-mono/500.css'
import '@fontsource/ibm-plex-mono/600.css'
import './app.css'
```

## 3. Include the library in `content`

Tailwind generates only the classes it can find, and the package ships built JavaScript.
Add its output to `content`:

```js
content: [
  './index.html',
  './src/**/*.{vue,js,ts,jsx,tsx}',
  './node_modules/@myghf/ui/dist/**/*.js',
]
```

In a monorepo or workspace, point at the resolved path instead — for example
`'../../node_modules/@myghf/ui/dist/**/*.js'`.

## Minimal working example

Import components from `@myghf/ui` and use them with `v-model` as usual:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Button, Input, Label } from '@myghf/ui'

const email = ref('')
</script>

<template>
  <form class="flex max-w-md flex-col gap-3" @submit.prevent>
    <Label for="myghf-email">Email</Label>
    <Input id="myghf-email" v-model="email" type="email" placeholder="you@example.com" />
    <Button type="submit" class="self-start">Continue</Button>
  </form>
</template>
```

The same example, rendered live:

<Demo>
  <MinimalForm />
</Demo>

<<< ../.vitepress/theme/demos/setup/minimal-form.vue

## Compound AHC-compatible APIs

`Dialog`, `Select`, `Card`, `Table`, and `Tabs` use the same composable APIs as AHC's local
shadcn-vue layer. For example:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@myghf/ui'

const open = ref(false)
const unit = ref<string | null>(null)
</script>

<template>
  <Card class="max-w-md">
    <CardHeader>
      <CardTitle>Unit filter</CardTitle>
    </CardHeader>
    <CardContent class="grid gap-4">
      <Select v-model="unit">
        <SelectTrigger clearable aria-label="Unit">
          <SelectValue placeholder="Choose a unit" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="cardiology">Cardiology</SelectItem>
          <SelectItem value="neurology">Neurology</SelectItem>
        </SelectContent>
      </Select>

      <Dialog v-model:open="open">
        <DialogTrigger as-child>
          <Button variant="outline" class="w-fit">Open dialog</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Publish changes</DialogTitle>
            <DialogDescription>This updates the live site.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" @click="open = false">Cancel</Button>
            <Button @click="open = false">Publish</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </CardContent>
  </Card>
</template>
```

## Wire the Toaster

Mount `<Toaster />` once near the app root. A bare `<Toaster />` renders the styled
`vue-sonner` bridge (AHC-compatible `toast.success()` etc.); wrapping children in
`<Toaster>...</Toaster>` or passing `:store` uses the built-in Reka toast store instead.

```vue
<script setup lang="ts">
import { Toaster } from '@myghf/ui'
</script>

<template>
  <Toaster />
  <RouterView />
</template>
```

Remember the `vue-sonner/style.css` import from step 1 when using the bridge.

> **Tokens are not optional.** Without `tokens.css`, `rgb(var(--myghf-*))` has no value and
> the palette collapses. Import the stylesheet even if you only use a few components.
