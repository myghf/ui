import { tv, type VariantProps } from 'tailwind-variants'

export const buttonVariants = tv({
  base: "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/45 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  variants: {
    variant: {
      default: 'bg-primary-500 text-white shadow-xs hover:bg-primary-500/90 active:translate-y-px',
      destructive:
        'bg-error-500 text-white shadow-xs hover:bg-error-600 active:translate-y-px',
      success: 'bg-success-500 text-white shadow-xs hover:bg-success-600 active:translate-y-px',
      warning:
        'bg-warning-500 text-warning-900 shadow-xs hover:bg-warning-600 active:translate-y-px',
      outline:
        'border border-border bg-surface text-foreground shadow-xs hover:bg-surface-muted',
      secondary: 'bg-secondary-500 text-white hover:bg-secondary-500/75',
      ghost: 'text-foreground hover:bg-surface-muted',
      link: 'text-primary-700 underline-offset-4 hover:underline dark:text-primary-300',
      soft: 'bg-primary-50 text-primary-800 hover:bg-primary-100 dark:bg-primary-900/40 dark:text-primary-200 dark:hover:bg-primary-900/60',
    },
    size: {
      default: 'h-9.5 px-4 py-2',
      sm: 'h-8 rounded-lg px-3 text-xs',
      lg: 'h-11 rounded-xl px-6 text-[0.95rem]',
      icon: 'size-9.5',
      'icon-sm': 'size-8 rounded-lg',
      'icon-lg': 'size-11',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'default',
  },
})

export type ButtonVariants = VariantProps<typeof buttonVariants>
