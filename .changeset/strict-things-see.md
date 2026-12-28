---
"@myghf/ui": minor
---

feat: align `@myghf/ui` with the AHC Analytics component system

- **Visual refresh:** preset typography (Instrument Sans + IBM Plex Mono), radius scale (10px controls / 12px cards-dialogs), 38px controls, `shadow-xs/sm/md/lg`, overlay/progress motion keyframes, and restyled components across the library (blue focus rings, hairline borders, AHC ink overlays, mono metadata/table headers).
- **DatePicker:** the trigger now uses AHC's `CalendarDays` icon, opens on the selected month, and the Gregorian header adds clickable month and 12-year range grids (all labels/slots localizable); Hijri keeps month paging.
- **New AHC-compatible exports:** `buttonVariants`, `Badge`, `Card`/`CardHeader`/`CardTitle`/`CardDescription`/`CardContent`/`CardFooter`, `Separator`, `TooltipHint`, `DateInput`, and the compound `DialogTrigger`/`DialogContent`/`DialogHeader`/`DialogTitle`/`DialogDescription`/`DialogFooter`/`DialogClose` and `SelectTrigger`/`SelectValue`/`SelectContent`/`SelectItem` parts.
- **Breaking migration — Dialog:** the single-component `Dialog` (`visible`/`title`/`description`/`footer` props and slots) is replaced by the shadcn/Reka-compatible compound API. Migrate `v-model:visible` to `v-model:open` and compose `DialogContent` + `DialogHeader`/`DialogTitle`/`DialogDescription` + `DialogFooter` (see the Dialog docs).
- **Breaking migration — Select:** the options-based single-component `Select` (`options`/`optionLabel`/`optionValue`) is replaced by the compound API (`Select` + `SelectTrigger` + `SelectValue` + `SelectContent` + `SelectItem`). Prefer `SelectTrigger` with `clearable` and `FormField` for labels/validation.
- **Default changes:** `Table` is borderless by default (`contained` opt-in, default `false`), `TabsContent` has no default top padding (`padding` opt-in, default `false`), and `Progress` resolves indeterminate from explicit `indeterminate` or a missing numeric `modelValue`. `Button` default uses AA-safe `primary-700`; new solid/selected accents stay on `primary-700` with white text.
- **Toast bridge:** `Toaster` mounted bare (no `store`/slot) now renders a styled `vue-sonner` toaster (4200ms) so AHC's `toast.*()` calls work unchanged; custom store/slot usage keeps the Reka toast stack restyled as an AHC white card.
