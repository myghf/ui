<script setup lang="ts">
import { Button, Badge, Card, CardContent, CardHeader, CardTitle } from '@myghf/ui'
</script>

# AHC Analytics drop-in guide

`@myghf/ui` mirrors the current AHC Analytics frontend component layer
(`ahc-analytics/frontend/src/components/ui/*`) so those local files can be replaced with
imports from `@myghf/ui`. The visual language, props/slots/events, compound subcomponents,
`class` merging, and accessibility wiring all match the AHC implementation.

## Dependencies needed by AHC

AHC's existing setup already covers most requirements. Confirm these pieces:

1. **Tokens + preset + fonts:** `@myghf/ui/tokens.css`, `@myghf/ui/tailwind-preset`, and
   the Instrument Sans / IBM Plex Mono font imports in `main.ts` (Fontsource packages
   already listed in AHC's `package.json`).
2. **Toast CSS:** AHC already imports `vue-sonner/style.css` in `src/assets/main.css` — keep
   that line when replacing the local sonner `Toaster` wrapper. `vue-sonner` is a dependency
   of `@myghf/ui`; AHC also lists it directly.
3. **No extra icon/primitive packages needed:** `reka-ui`, `@lucide/vue`,
   `@tanstack/vue-table`, `d3-scale`/`d3-shape`, `@internationalized/date`, `clsx`,
   `tailwind-merge`, and `tailwind-variants` come with `@myghf/ui`. Remove AHC's local
   `src/components/ui/*` + `src/lib/utils.ts` only after replacing their imports; other app
   code may still import `cn` from `@/lib/utils` (it already re-exports `@myghf/ui`'s `cn`).

## Import map

| AHC local import | Replace with from `@myghf/ui` |
| --- | --- |
| `button` (`Button`, `buttonVariants`) | `Button`, `buttonVariants` |
| `input` (`Input`) | `Input` |
| `label` (`Label`) | `Label` |
| `badge` (`Badge`) | `Badge` |
| `card` (`Card*`) | `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter` |
| `checkbox` (`Checkbox`) | `Checkbox` |
| `switch` (`Switch`) | `Switch` |
| `progress` (`Progress`) | `Progress` |
| `skeleton` (`Skeleton`) | `Skeleton` |
| `separator` (`Separator`) | `Separator` |
| `avatar/Avatar.vue` | `Avatar` |
| `select` (`Select*`) | `Select`, `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem` |
| `dialog` (`Dialog*`) | `Dialog`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogFooter`, `DialogClose` |
| `dropdown-menu` (`DropdownMenu*`) | `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuItem`, `DropdownMenuLabel`, `DropdownMenuSeparator`, `DropdownMenuGroup` |
| `tabs` (`Tabs*`) | `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent` |
| `table` (`Table*`) | `Table`, `TableHeader`, `TableBody`, `TableRow`, `TableHead`, `TableCell` |
| `tooltip` (`TooltipHint`) | `TooltipHint` (also `Tooltip` for the generic wrapper) |
| `date-input` (`DateInput`) | `DateInput` |
| `sonner` (`Toaster`) | `Toaster` (bare `<Toaster />` bridges to styled `vue-sonner`) |

AHC's app-specific wrappers stay in AHC: `AppDialog`, `ConfirmDialog`, AHC's simple
`DataTable.vue`/`DataTableColumn`, `FlipCard`, `layout/AppSidebar`, `AppTopbar`,
`BrandMark`, and the app's `PageHeader`. They can keep consuming the primitives above; the
library's own `DataTable`, `Dialog`, `PageHeader`, `AppShell`, `Sidebar`, and `Topbar` are
also available and aligned.

## Code snippets

### Button, buttonVariants, and as-child

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Button, buttonVariants } from '@myghf/ui'

const saving = ref(false)
</script>

<template>
  <Button>Primary</Button>
  <Button variant="success">Stable</Button>
  <Button variant="soft" size="sm">Soft action</Button>
  <Button variant="destructive" :loading="saving">Delete</Button>
  <Button as-child variant="outline">
    <RouterLink to="/reports">Reports</RouterLink>
  </Button>
  <RouterLink :class="buttonVariants({ variant: 'ghost', size: 'sm' })" to="/reports">
    Reports
  </RouterLink>
</template>
```

### Select

```vue
<script setup lang="ts">
import { ref } from 'vue'
import {
  FormField,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@myghf/ui'

const unit = ref<string | null>(null)
</script>

<template>
  <FormField label="Unit" description="Used for dashboard filters." required>
    <Select v-model="unit">
      <SelectTrigger clearable aria-label="Unit">
        <SelectValue placeholder="Pick a unit" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="cardiology">Cardiology</SelectItem>
        <SelectItem value="neurology">Neurology</SelectItem>
        <SelectItem value="surgery" disabled>Surgery</SelectItem>
      </SelectContent>
    </Select>
  </FormField>
</template>
```

### Dialog

```vue
<script setup lang="ts">
import { ref } from 'vue'
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@myghf/ui'

const open = ref(false)
</script>

<template>
  <Dialog v-model:open="open">
    <DialogTrigger as-child>
      <Button variant="outline">Edit note</Button>
    </DialogTrigger>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Edit clinical note</DialogTitle>
        <DialogDescription>Changes are saved when you confirm.</DialogDescription>
      </DialogHeader>
      <p class="text-sm text-muted">Dialog body content.</p>
      <DialogFooter>
        <DialogClose as-child>
          <Button variant="outline">Cancel</Button>
        </DialogClose>
        <Button @click="open = false">Save</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
```

### Card, Badge, Separator, and Table

```vue
<script setup lang="ts">
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Separator,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@myghf/ui'
</script>

<template>
  <Card class="max-w-2xl">
    <CardHeader>
      <CardTitle class="flex items-center gap-2">
        Referral volumes <Badge variant="success">Stable</Badge>
      </CardTitle>
      <CardDescription>Cardiology procedures this quarter.</CardDescription>
    </CardHeader>
    <CardContent>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Patient</TableHead>
            <TableHead>Unit</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Amina Farouk</TableCell>
            <TableCell>Cardiology</TableCell>
          </TableRow>
        </TableBody>
      </Table>
      <Separator class="my-4" />
      <p class="text-sm text-muted">Card body content.</p>
    </CardContent>
    <CardFooter>
      <Button size="sm" variant="outline">Export</Button>
    </CardFooter>
  </Card>
</template>
```

### DateInput and TooltipHint

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Button, DateInput, FormField, TooltipHint } from '@myghf/ui'

const date = ref<string | null>('2026-12-27')
</script>

<template>
  <FormField label="Admission date" description="ISO format YYYY-MM-DD" required>
    <DateInput v-model="date" />
  </FormField>

  <TooltipHint text="Saves and closes the record" side="top">
    <Button>Save</Button>
  </TooltipHint>
</template>
```

### Toaster with vue-sonner

```vue
<script setup lang="ts">
import { Toaster } from '@myghf/ui'
import { toast } from 'vue-sonner'

function save() {
  toast.success('Saved', { description: 'Your changes were saved.' })
}
</script>

<template>
  <Toaster />
  <button type="button" @click="save">Save</button>
</template>
```

## Migration notes

- **`Dialog` is compound:** replace `v-model:visible` / `title` / `description` / footer
  slots with `v-model:open` and `DialogContent` + `DialogHeader`/`DialogTitle`/
  `DialogDescription` + `DialogFooter`.
- **`Select` is compound:** replace `:options` / `optionLabel` / `optionValue` with
  `SelectTrigger` + `SelectValue` + `SelectContent` + `SelectItem`. Use `clearable` on the
  trigger and `FormField` for validation.
- **Defaults:** `Table` is borderless by default (wrap it or pass `contained`),
  `TabsContent` has no default padding (`:padding="true"` to add `pt-4`), and `Progress`
  resolves indeterminate from explicit `indeterminate` or a missing numeric `modelValue`.
- **Button default:** solid primary stays on `primary-700` with white text for WCAG AA;
  focus rings, selected states, and links use the brand blue scale.
- **Selected picker cells / checked controls:** use `primary-700` with white text for
  AA-safe text (date/time pickers, steppers) and `primary-500` for non-text accents.

## Preview the result

The working primitives used in these snippets:

<div class="my-4 flex flex-wrap items-center gap-3">
  <Button>Primary</Button>
  <Button variant="success">Stable</Button>
  <Badge variant="accent">Cardiology</Badge>
</div>

<Card class="max-w-md">
  <CardHeader>
    <CardTitle>Referral volumes</CardTitle>
  </CardHeader>
  <CardContent class="text-sm text-muted">128 referrals this quarter.</CardContent>
</Card>
