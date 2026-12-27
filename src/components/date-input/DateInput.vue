<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { CalendarDays, ChevronLeft, ChevronRight } from '@lucide/vue'
import {
  PopoverAnchor,
  PopoverContent,
  PopoverPortal,
  PopoverRoot,
  PopoverTrigger,
} from 'reka-ui'
import Input from '../input/Input.vue'
import { cn } from '../../lib/cn'
import { useFieldControl } from '../../lib/formField'

const props = withDefaults(
  defineProps<{
    modelValue?: string | null
    inputId?: string
    disabled?: boolean
    invalid?: boolean
    placeholder?: string
  }>(),
  {
    modelValue: null,
    invalid: undefined,
    placeholder: 'YYYY-MM-DD',
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: string | null]
}>()

const weekdays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']
const months = [
  { short: 'Jan', long: 'January' },
  { short: 'Feb', long: 'February' },
  { short: 'Mar', long: 'March' },
  { short: 'Apr', long: 'April' },
  { short: 'May', long: 'May' },
  { short: 'Jun', long: 'June' },
  { short: 'Jul', long: 'July' },
  { short: 'Aug', long: 'August' },
  { short: 'Sep', long: 'September' },
  { short: 'Oct', long: 'October' },
  { short: 'Nov', long: 'November' },
  { short: 'Dec', long: 'December' },
]

const open = ref(false)
const draft = ref('')
const textInvalid = ref(false)
const viewDate = ref(startOfMonth(new Date()))
const pickerView = ref<'calendar' | 'months' | 'years'>('calendar')

const monthName = computed(() =>
  viewDate.value.toLocaleDateString('en', { month: 'long' }),
)
const yearRangeStart = computed(
  () => Math.floor(viewDate.value.getFullYear() / 12) * 12,
)
const yearRangeEnd = computed(() => yearRangeStart.value + 11)
const yearOptions = computed(() =>
  Array.from({ length: 12 }, (_, index) => yearRangeStart.value + index),
)

const calendarDays = computed<Array<Date | null>>(() => {
  const year = viewDate.value.getFullYear()
  const month = viewDate.value.getMonth()
  const firstWeekday = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const cells: Array<Date | null> = Array.from({ length: firstWeekday }, () => null)
  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push(new Date(year, month, day))
  }
  while (cells.length % 7 !== 0) cells.push(null)
  return cells
})

const selectedDate = computed(() => parseDate(props.modelValue ?? '', false))
const hasValue = computed(() => Boolean(props.modelValue || draft.value.trim()))
const { id: fieldId, invalid: fieldInvalid, required, describedBy } = useFieldControl({
  id: () => props.inputId,
  invalid: () => props.invalid,
})
const inputInvalid = computed(() => fieldInvalid.value || textInvalid.value)

watch(
  () => props.modelValue,
  (value) => {
    const next = value ?? ''
    if (next !== draft.value) {
      draft.value = next
      textInvalid.value = false
    }
    const parsed = parseDate(next, false)
    if (parsed) viewDate.value = startOfMonth(parsed)
  },
  { immediate: true },
)

function startOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1)
}

function parseDate(value: string, strict: boolean): Date | null {
  const trimmed = value.trim()
  const pattern = strict ? /^(\d{4})-(\d{2})-(\d{2})$/ : /^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/
  const match = pattern.exec(trimmed)
  if (!match) return null

  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  if (year < 1 || month < 1 || month > 12 || day < 1 || day > 31) return null

  const date = new Date(year, month - 1, day)
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null
  }
  return date
}

function toIsoDate(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function isSameDay(a: Date | null, b: Date | null): boolean {
  if (!a || !b) return false
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

function isSelected(day: Date): boolean {
  return isSameDay(day, selectedDate.value)
}

function isToday(day: Date): boolean {
  return isSameDay(day, new Date())
}

function handleOpenChange(nextOpen: boolean) {
  open.value = nextOpen
  pickerView.value = 'calendar'
  if (!nextOpen) return
  const base = selectedDate.value ?? new Date()
  viewDate.value = startOfMonth(base)
}

function onInput(value: string | number) {
  const next = String(value ?? '')
  draft.value = next
  textInvalid.value = false

  if (next.trim() === '') {
    if (props.modelValue) emit('update:modelValue', null)
    return
  }

  const parsed = parseDate(next, true)
  if (!parsed) return

  const iso = toIsoDate(parsed)
  viewDate.value = startOfMonth(parsed)
  if (iso !== props.modelValue) emit('update:modelValue', iso)
}

function commitDraft() {
  const raw = draft.value.trim()
  if (!raw) {
    draft.value = ''
    textInvalid.value = false
    if (props.modelValue) emit('update:modelValue', null)
    return
  }

  const parsed = parseDate(raw, false)
  if (!parsed) {
    textInvalid.value = true
    return
  }

  const iso = toIsoDate(parsed)
  draft.value = iso
  textInvalid.value = false
  viewDate.value = startOfMonth(parsed)
  if (iso !== props.modelValue) emit('update:modelValue', iso)
}

function selectDate(date: Date) {
  const iso = toIsoDate(date)
  draft.value = iso
  textInvalid.value = false
  viewDate.value = startOfMonth(date)
  pickerView.value = 'calendar'
  emit('update:modelValue', iso)
  open.value = false
}

function selectToday() {
  const now = new Date()
  selectDate(new Date(now.getFullYear(), now.getMonth(), now.getDate()))
}

function clearSelection() {
  draft.value = ''
  textInvalid.value = false
  pickerView.value = 'calendar'
  emit('update:modelValue', null)
  open.value = false
}

function moveMonth(delta: number) {
  viewDate.value = new Date(
    viewDate.value.getFullYear(),
    viewDate.value.getMonth() + delta,
    1,
  )
}

function moveYear(delta: number) {
  viewDate.value = new Date(
    viewDate.value.getFullYear() + delta,
    viewDate.value.getMonth(),
    1,
  )
}

function togglePickerView(view: 'months' | 'years') {
  pickerView.value = pickerView.value === view ? 'calendar' : view
}

function moveYearRange(delta: number) {
  viewDate.value = new Date(
    viewDate.value.getFullYear() + delta * 12,
    viewDate.value.getMonth(),
    1,
  )
}

function selectMonth(month: number) {
  viewDate.value = new Date(viewDate.value.getFullYear(), month, 1)
  pickerView.value = 'calendar'
}

function selectYear(year: number) {
  viewDate.value = new Date(year, viewDate.value.getMonth(), 1)
  pickerView.value = 'calendar'
}

function isCurrentMonth(month: number): boolean {
  const now = new Date()
  return viewDate.value.getFullYear() === now.getFullYear() && month === now.getMonth()
}
</script>

<template>
  <PopoverRoot :open="open" @update:open="handleOpenChange">
    <PopoverAnchor as-child>
      <div class="relative w-full">
        <Input
          :id="fieldId"
          :model-value="draft"
          :disabled="disabled"
          :placeholder="placeholder"
          :invalid="inputInvalid"
          :required="required || undefined"
          :aria-describedby="describedBy"
          maxlength="10"
          inputmode="numeric"
          autocomplete="off"
          class="pe-10 tabular-nums"
          @update:model-value="onInput"
          @blur="commitDraft"
          @focus="open = true"
          @click="open = true"
          @keydown.enter.prevent="commitDraft"
        />
        <PopoverTrigger as-child>
          <button
            type="button"
            data-testid="date-input-trigger"
            :disabled="disabled"
            aria-label="Open datepicker"
            aria-haspopup="dialog"
            :aria-expanded="open"
            class="absolute end-1 top-1/2 inline-flex size-7 -translate-y-1/2 items-center justify-center rounded-lg text-muted transition hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40 disabled:pointer-events-none disabled:opacity-50"
          >
            <CalendarDays class="size-4" />
          </button>
        </PopoverTrigger>
      </div>
    </PopoverAnchor>
    <PopoverPortal>
      <PopoverContent
        align="start"
        :side-offset="6"
        class="pointer-events-auto z-[100] w-72 rounded-xl border border-border bg-surface p-3 text-foreground shadow-lg outline-none data-[state=closed]:animate-pop-out data-[state=open]:animate-pop-in motion-reduce:animate-none"
      >
        <template v-if="pickerView === 'years'">
          <div class="flex items-center justify-between gap-2">
            <button
              type="button"
              aria-label="Previous year range"
              data-testid="date-input-prev-years"
              class="inline-flex size-7 items-center justify-center rounded-lg text-muted transition hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40"
              @click="moveYearRange(-1)"
            >
              <ChevronLeft class="size-4" />
            </button>
            <div
              class="text-sm font-semibold tracking-tight tabular-nums"
              data-testid="date-input-year-range"
            >
              {{ yearRangeStart }} – {{ yearRangeEnd }}
            </div>
            <button
              type="button"
              aria-label="Next year range"
              data-testid="date-input-next-years"
              class="inline-flex size-7 items-center justify-center rounded-lg text-muted transition hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40"
              @click="moveYearRange(1)"
            >
              <ChevronRight class="size-4" />
            </button>
          </div>

          <div class="mt-3 grid grid-cols-3 gap-1">
            <button
              v-for="year in yearOptions"
              :key="year"
              type="button"
              :aria-label="String(year)"
              :aria-pressed="year === viewDate.getFullYear()"
              :data-testid="`date-input-year-${year}`"
              :class="
                cn(
                  'inline-flex h-9 items-center justify-center rounded-lg text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40',
                  year === viewDate.getFullYear()
                    ? 'bg-primary-700 text-white shadow-xs hover:bg-primary-800'
                    : year === new Date().getFullYear()
                      ? 'bg-primary-50 text-primary-800 dark:bg-primary-900/40 dark:text-primary-200 hover:bg-primary-100 dark:hover:bg-primary-900/60'
                      : 'text-foreground/85 hover:bg-surface-muted hover:text-foreground',
                )
              "
              @click="selectYear(year)"
            >
              {{ year }}
            </button>
          </div>
        </template>

        <template v-else-if="pickerView === 'months'">
          <div class="flex items-center justify-between gap-2">
            <button
              type="button"
              aria-label="Previous year"
              data-testid="date-input-prev-year"
              class="inline-flex size-7 items-center justify-center rounded-lg text-muted transition hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40"
              @click="moveYear(-1)"
            >
              <ChevronLeft class="size-4" />
            </button>
            <button
              type="button"
              aria-label="Choose year"
              data-testid="date-input-months-year-trigger"
              class="rounded-md px-2 py-1 text-sm font-semibold tracking-tight tabular-nums transition hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40"
              @click="pickerView = 'years'"
            >
              {{ viewDate.getFullYear() }}
            </button>
            <button
              type="button"
              aria-label="Next year"
              data-testid="date-input-next-year"
              class="inline-flex size-7 items-center justify-center rounded-lg text-muted transition hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40"
              @click="moveYear(1)"
            >
              <ChevronRight class="size-4" />
            </button>
          </div>

          <div class="mt-3 grid grid-cols-3 gap-1">
            <button
              v-for="(month, index) in months"
              :key="month.short"
              type="button"
              :aria-label="month.long"
              :aria-pressed="index === viewDate.getMonth()"
              :data-testid="`date-input-month-${index + 1}`"
              :class="
                cn(
                  'inline-flex h-9 items-center justify-center rounded-lg text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40',
                  index === viewDate.getMonth()
                    ? 'bg-primary-700 text-white shadow-xs hover:bg-primary-800'
                    : isCurrentMonth(index)
                      ? 'bg-primary-50 text-primary-800 dark:bg-primary-900/40 dark:text-primary-200 hover:bg-primary-100 dark:hover:bg-primary-900/60'
                      : 'text-foreground/85 hover:bg-surface-muted hover:text-foreground',
                )
              "
              @click="selectMonth(index)"
            >
              {{ month.short }}
            </button>
          </div>
        </template>

        <template v-else>
          <div class="flex items-center justify-between gap-2">
            <button
              type="button"
              aria-label="Previous month"
              class="inline-flex size-7 items-center justify-center rounded-lg text-muted transition hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40"
              @click="moveMonth(-1)"
            >
              <ChevronLeft class="size-4" />
            </button>
            <div
              class="flex items-center gap-1 text-sm font-semibold tracking-tight"
              data-testid="date-input-month"
            >
              <button
                type="button"
                aria-label="Choose month"
                data-testid="date-input-month-trigger"
                class="-mx-1 rounded-md px-1.5 py-0.5 transition hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40"
                @click="togglePickerView('months')"
              >
                {{ monthName }}
              </button>
              <button
                type="button"
                aria-label="Choose year"
                data-testid="date-input-year-trigger"
                class="-mx-0.5 rounded-md px-1.5 py-0.5 tabular-nums transition hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40"
                @click="togglePickerView('years')"
              >
                {{ viewDate.getFullYear() }}
              </button>
            </div>
            <button
              type="button"
              aria-label="Next month"
              class="inline-flex size-7 items-center justify-center rounded-lg text-muted transition hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40"
              @click="moveMonth(1)"
            >
              <ChevronRight class="size-4" />
            </button>
          </div>

          <div
            class="mt-3 grid grid-cols-7 gap-1 text-center font-mono text-[0.6rem] uppercase tracking-[0.1em] text-muted"
          >
            <span v-for="weekday in weekdays" :key="weekday" class="py-1">
              {{ weekday }}
            </span>
          </div>

          <div class="mt-1 grid grid-cols-7 gap-1">
            <template v-for="(day, index) in calendarDays" :key="day ? toIsoDate(day) : `blank-${index}`">
              <span v-if="!day" aria-hidden="true" />
              <button
                v-else
                type="button"
                :aria-label="toIsoDate(day)"
                :aria-pressed="isSelected(day)"
                :data-testid="`date-input-day-${toIsoDate(day)}`"
                :class="
                  cn(
                    'inline-flex size-8 items-center justify-center rounded-lg text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40',
                    isSelected(day)
                      ? 'bg-primary-700 text-white shadow-xs hover:bg-primary-800'
                      : isToday(day)
                        ? 'bg-primary-50 text-primary-800 dark:bg-primary-900/40 dark:text-primary-200 hover:bg-primary-100 dark:hover:bg-primary-900/60'
                        : 'text-foreground/85 hover:bg-surface-muted hover:text-foreground',
                  )
                "
                @click="selectDate(day)"
              >
                {{ day.getDate() }}
              </button>
            </template>
          </div>
        </template>

        <div class="mt-3 flex items-center justify-between border-t border-border pt-2.5">
          <button
            type="button"
            class="rounded-lg px-2.5 py-1 text-xs font-medium text-muted transition hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40"
            @click="selectToday"
          >
            Today
          </button>
          <button
            v-if="hasValue"
            type="button"
            class="rounded-lg px-2.5 py-1 text-xs font-medium text-error-600 transition hover:bg-error-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error-500/30"
            @click="clearSelection"
          >
            Clear
          </button>
        </div>
      </PopoverContent>
    </PopoverPortal>
  </PopoverRoot>
</template>
