# Components

`@myghf/ui` ships accessible, brand-aligned Vue 3 components. Every component page
follows the same structure — a short overview, live examples, then props, events, slots,
exposed methods, accessibility, and dark-mode/RTL notes.

::: tip Theming comes for free
Components style from the `--myghf-*` design tokens, so they follow your brand overrides
and the dark theme automatically. See the [theming guide](/guide/theming) for the token
model, and the [RTL guide](/guide/rtl) for bidi behaviour.

Replacing AHC Analytics' local `src/components/ui` layer? The
[AHC drop-in guide](/guide/ahc-drop-in) maps every local import to its `@myghf/ui` export with
copy-ready snippets.
:::

## Actions & display

Components that trigger actions or present short, non-interactive information.

| Component | Exports | Summary |
| --- | --- | --- |
| [Button](/components/button) | `Button`, `buttonVariants` | Primary action control with nine AHC variants, six sizes, `as`/`asChild`, and loading/disabled states. |
| [Badge](/components/badge) | `Badge` | Mono uppercase AHC metadata label with eight tonal variants. |
| [Card](/components/card) | `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter` | AHC surface card family with header, body, and footer slots. |
| [Separator](/components/separator) | `Separator` | Hairline horizontal or vertical divider built on Reka UI. |
| [Tag](/components/tag) | `Tag` | Compact label or chip with tones, an optional icon, and an optional remove button. |
| [Alert / Message](/components/alert) | `Alert`, `Message` | Inline feedback message; the same component is exported under two names. |
| [Spinner](/components/spinner) | `Spinner` | Inline loading indicator with an accessible status label. |
| [Skeleton](/components/skeleton) | `Skeleton` | Pulsing placeholder block for loading layouts, with shape and size control. |
| [Progress](/components/progress) | `Progress` | Horizontal progress bar, determinate or indeterminate. |
| [Avatar](/components/avatar) | `Avatar` | Circular profile image that falls back to initials when no image is available. |
| [Timeline](/components/timeline) | `Timeline`, `TimelineItem` | Chronological activity list whose bullets are joined by a vertical line. |
| [ThemeToggle](/components/theme-toggle) | `ThemeToggle` | Button that flips the shared light/dark theme. |
| [Icon](/components/icon) | `Icon` | Renders a Lucide icon by name. |

## Form

Inputs and controls for collecting and validating user data.

| Component | Exports | Summary |
| --- | --- | --- |
| [Form field](/components/form-field) | `FormField`, `Label`, `FormDescription`, `FormMessage` | Groups a label, control, description, and error with shared id/`aria` wiring. |
| [FormErrors](/components/form-errors) | `FormErrors` | `role="alert"` summary of form errors; each entry jumps to its field. |
| [Input](/components/input) | `Input` | Single-line text field with optional leading/trailing icons and three sizes. |
| [InputNumber](/components/input-number) | `InputNumber` | Numeric field with `min`/`max`/`step`, `Intl` formatting, and optional stepper buttons. |
| [Textarea](/components/textarea) | `Textarea` | Multi-line text field with a configurable row count. |
| [Password](/components/password) | `Password` | Password field with a show/hide toggle and optional strength feedback. |
| [FileUpload](/components/file-upload) | `FileUpload` | Drag-and-drop file input with a file list and per-file progress. |
| [Checkbox](/components/checkbox) | `Checkbox` | Boolean control with an `aria-checked` state. |
| [Switch](/components/switch) | `Switch` | On/off toggle for immediately-applied settings. |
| [RadioGroup](/components/radio-group) | `RadioGroup` | Single-choice group for a small, always-visible set of options. |
| [Select](/components/select) | `Select`, `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem` | Compound dropdown listbox for single or multiple selection, with optional clear and FormField wiring. |
| [SelectButton](/components/select-button) | `SelectButton` | Segmented control for a mutually exclusive set of options. |
| [Combobox](/components/combobox) | `Combobox` | Searchable single/multi select with filtering and removable tags. |
| [DatePicker](/components/date-picker) | `DatePicker` | Calendar field for a single date, a range, or a date and time. |
| [DateInput](/components/date-input) | `DateInput` | AHC-compatible editable ISO date input with a portalled calendar popover and FormField wiring. |
| [TimePicker](/components/time-picker) | `TimePicker` | Time-only field with 12/24-hour formats and configurable minute steps. |
| [TreeSelect](/components/tree-select) | `TreeSelect` | Tree dropdown that emits the selected leaf keys. |
| [TransferList](/components/transfer-list) | `TransferList` | Moves items between available and selected lists. |

## Overlays

Dialogs, drawers, menus, and toast notifications.

| Component | Exports | Summary |
| --- | --- | --- |
| [Dialog](/components/dialog) | `Dialog`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogFooter`, `DialogClose` | Compound modal window with header, body, footer, and close regions. |
| [Drawer](/components/drawer) | `Drawer` | Edge-anchored panel with logical `start`/`end` positions and configurable dismissal. |
| [DropdownMenu](/components/dropdown-menu) | `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuItem`, `DropdownMenuSeparator`, `DropdownMenuLabel`, `DropdownMenuGroup` | Composable dropdown menu for actions and commands. |
| [Tooltip / TooltipHint](/components/tooltip) | `Tooltip`, `TooltipHint` | Short hover/focus label for a single trigger, including the AHC `TooltipHint` helper. |
| [Popover](/components/popover) | `Popover` | Floating panel anchored to a trigger. |
| [Accordion](/components/accordion) | `Accordion`, `AccordionItem` | Collapsible sections for dense forms and details. |
| [CommandPalette](/components/command-palette) | `CommandPalette` | Keyboard-first command launcher over a filterable list. |
| [Toast](/components/toast) | `Toaster`, `useToast`, `createToastStore` | Provider plus store for transient notifications, with a bare `<Toaster />` bridge to styled `vue-sonner`. |

## Navigation & data

Tabbed navigation and the table family, from unstyled primitives to a headless data grid.

| Component | Exports | Summary |
| --- | --- | --- |
| [Tabs](/components/tabs) | `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent` | Composable tab strip and panels, controlled by `v-model`. |
| [Table](/components/table) | `Table`, `TableHeader`, `TableBody`, `TableRow`, `TableHead`, `TableCell`, `TableEmpty`, `TablePagination` | Table primitives with mono uppercase headers and a pagination control; borderless by default. |
| [Pagination](/components/pagination) | `Pagination` | Standalone controlled page navigator with optional range and page-size controls. |
| [DataTable](/components/data-table) | `DataTable`, `DataTableFeatures` | Headless TanStack Table v9 grid with sorting, row expansion, and a loading state. |
| [TreeTable](/components/tree-table) | `TreeTable`, `TreeTableColumn`, `TreeNode` | Expandable hierarchical grid with per-column cell slots. |

## Layout

Structural wrappers for page and panel composition — no styling beyond layout utilities.

| Component | Exports | Summary |
| --- | --- | --- |
| [Layout primitives](/components/layout) | `Container`, `Stack`, `Inline`, `Grid` | Centred page column, vertical stack, wrapping row, and grid. |
| [Page](/components/page) | `Breadcrumbs`, `PageHeader`, `PageContent` | Breadcrumb trail, page heading with actions, and the padded page body. |
| [App shell](/components/app-shell) | `AppShell`, `Sidebar`, `Topbar` | Responsive application frame with a docked or off-canvas sidebar. |

## Charts

Compact SVG charts built on the external `d3-scale` + `d3-shape` primitives, pulled in only where
used.

| Component | Exports | Summary |
| --- | --- | --- |
| [Charts](/components/charts) | `Sparkline`, `BarChart` | Line/area sparkline and a categorical bar chart, both accessible. |

## Dashboard

Operational and clinical building blocks.

| Component | Exports | Summary |
| --- | --- | --- |
| [Dashboard](/components/dashboard) | `StatCard`, `StatusBadge`, `Stepper` | Metric card, status badge, and progress stepper. |
