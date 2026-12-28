// @vitest-environment jsdom
import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { h, nextTick } from 'vue'
import Dialog from './Dialog.vue'
import DialogClose from './DialogClose.vue'
import DialogContent from './DialogContent.vue'
import DialogDescription from './DialogDescription.vue'
import DialogFooter from './DialogFooter.vue'
import DialogHeader from './DialogHeader.vue'
import DialogTitle from './DialogTitle.vue'
import DialogTrigger from './DialogTrigger.vue'

enableAutoUnmount(afterEach)

function openDialog(props: Record<string, unknown> = {}, contentProps: Record<string, unknown> = {}) {
  return mount(Dialog, {
    props: { open: true, ...props },
    slots: {
      default: () => h(DialogContent, contentProps, { default: () => 'Body' }),
    },
    attachTo: document.body,
  })
}

describe('Dialog', () => {
  it('opens from DialogTrigger and exposes title/description', async () => {
    const wrapper = mount({
      components: {
        Dialog,
        DialogTrigger,
        DialogContent,
        DialogHeader,
        DialogTitle,
        DialogDescription,
      },
      template: `
        <Dialog>
          <DialogTrigger as-child><button>Open</button></DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Publish changes</DialogTitle>
              <DialogDescription>Updates the live site.</DialogDescription>
            </DialogHeader>
            <p>Body</p>
          </DialogContent>
        </Dialog>`,
    })
    expect(document.body.querySelector('[role="dialog"]')).toBeNull()
    await wrapper.get('button').trigger('click')
    await nextTick()
    const dialog = document.body.querySelector('[role="dialog"]') as HTMLElement
    expect(dialog).not.toBeNull()
    expect(dialog.textContent).toContain('Publish changes')
    expect(
      document.getElementById(dialog.getAttribute('aria-labelledby') ?? '')?.textContent,
    ).toBe('Publish changes')
    expect(
      document.getElementById(dialog.getAttribute('aria-describedby') ?? '')?.textContent,
    ).toBe('Updates the live site.')
  })

  it('closes when the close button is clicked and emits update:open', async () => {
    const onUpdate = vi.fn()
    openDialog({ 'onUpdate:open': onUpdate })
    await nextTick()
    ;(document.body.querySelector('button[aria-label="Close dialog"]') as HTMLButtonElement).click()
    await nextTick()
    expect(onUpdate).toHaveBeenCalledWith(false)
  })

  it('hides the close button when showClose is false', async () => {
    openDialog({}, { showClose: false })
    await nextTick()
    expect(document.body.querySelector('button[aria-label="Close dialog"]')).toBeNull()
  })

  it('supports uncontrolled defaultOpen', async () => {
    mount(Dialog, {
      props: { defaultOpen: true },
      slots: { default: () => h(DialogContent, null, { default: () => 'Body' }) },
      attachTo: document.body,
    })
    await nextTick()
    expect(document.body.querySelector('[role="dialog"]')).not.toBeNull()
  })

  it('applies AHC dialog shell classes and merges consumer class', async () => {
    openDialog({}, { class: 'max-w-2xl' })
    await nextTick()
    const dialog = document.body.querySelector('[role="dialog"]') as HTMLElement
    expect(dialog.className).toEqual(expect.stringContaining('rounded-2xl'))
    expect(dialog.className).toContain('max-w-2xl')
    expect(dialog.className).not.toContain('max-w-lg')
  })

  it('prevents Escape dismissal when class contains persistent', async () => {
    const onUpdate = vi.fn()
    openDialog({ 'onUpdate:open': onUpdate }, { class: 'persistent' })
    await nextTick()
    const dialog = document.body.querySelector('[role="dialog"]') as HTMLElement
    await dialog.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }))
    await nextTick()
    expect(onUpdate).not.toHaveBeenCalledWith(false)
    expect(document.body.querySelector('[role="dialog"]')).not.toBeNull()
  })

  it('renders header, title, description, footer and close wrappers with AHC recipes', async () => {
    const wrapper = mount(Dialog, {
      props: { open: true },
      slots: {
        default: () => [
          h(DialogContent, null, {
            default: () => [
              h(DialogHeader, null, { default: () => 'Header' }),
              h(DialogTitle, null, { default: () => 'Title' }),
              h(DialogDescription, null, { default: () => 'Description' }),
              h(DialogFooter, null, { default: () => 'Footer' }),
              h(DialogClose, null, { default: () => 'Close' }),
            ],
          }),
        ],
      },
      attachTo: document.body,
    })
    await nextTick()
    const header = wrapper.findComponent(DialogHeader)
    const title = wrapper.findComponent(DialogTitle)
    const description = wrapper.findComponent(DialogDescription)
    const footer = wrapper.findComponent(DialogFooter)
    expect(header.classes()).toEqual(
      expect.arrayContaining(['flex', 'flex-col', 'gap-1.5', 'text-start']),
    )
    expect(title.classes()).toEqual(
      expect.arrayContaining(['text-lg', 'font-semibold', 'leading-none', 'tracking-tight']),
    )
    expect(description.classes()).toEqual(
      expect.arrayContaining(['text-sm', 'leading-relaxed', 'text-muted']),
    )
    expect(footer.classes()).toEqual(
      expect.arrayContaining(['flex', 'flex-col-reverse', 'gap-2', 'pt-1', 'sm:flex-row', 'sm:justify-end']),
    )
    expect(wrapper.findComponent(DialogClose).exists()).toBe(true)
  })
})
