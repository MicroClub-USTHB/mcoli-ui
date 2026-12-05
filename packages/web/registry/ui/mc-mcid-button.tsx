'use client';

import * as React from 'react';
import { cva } from 'class-variance-authority';

import { cn } from '@/lib/utils';
import { McButton, type McButtonProps } from '@/registry/ui/mc-button';

// Each appearance overrides every state of McButton's primary variant, so the button keeps
// McButton's sizes, focus ring, loading and disabled handling but takes its own colors.
// --mcid-accent colors the middle arc of the mark.
const mcidButtonVariants = cva('[&_[data-slot=leading-icon]]:size-[1.125em]', {
  variants: {
    appearance: {
      filled:
        'bg-foreground text-background [--mcid-accent:var(--secondary)] hover:bg-foreground/90 hover:text-background active:bg-foreground/90 active:text-background active:ring-4 active:ring-ring/40',
      primary:
        'bg-primary text-primary-foreground [--mcid-accent:var(--secondary)] hover:bg-primary/90 hover:text-primary-foreground active:bg-primary/90 active:text-primary-foreground active:ring-4 active:ring-secondary',
      outline:
        'border-border bg-background text-foreground [--mcid-accent:var(--primary)] hover:bg-surface hover:text-foreground active:bg-surface active:text-foreground active:ring-4 active:ring-secondary',
    },
  },
  defaultVariants: {
    appearance: 'filled',
  },
});

const MCID_LABELS = {
  signin: 'Sign in with MCID',
  signup: 'Sign up with MCID',
  continue: 'Continue with MCID',
} as const;

/** The MCID fingerprint mark. The outer arc and core follow the text color. */
function McidMark({ className, ...props }: React.ComponentProps<'svg'>) {
  const stroke = {
    strokeWidth: 12,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  return (
    <svg
      data-slot="mcid-mark"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={cn('size-full', className)}
      {...props}
    >
      <path
        d="M 38 100 A 22 22 0 0 1 16 78 V 60 A 44 44 0 0 1 104 60 V 78 A 22 22 0 0 1 82 100"
        stroke="currentColor"
        {...stroke}
      />
      <path
        d="M 38 82 V 60 A 22 22 0 0 1 82 60 V 82"
        stroke="var(--mcid-accent, currentColor)"
        {...stroke}
      />
      <path d="M 60 56 V 100" stroke="currentColor" {...stroke} />
    </svg>
  );
}

export interface McMcidButtonProps extends Omit<
  McButtonProps,
  'variant' | 'icon' | 'iconDefinition' | 'destructive'
> {
  /** `filled` contrasts with the page, `primary` uses the theme color, `outline` is the quiet one. */
  appearance?: 'filled' | 'primary' | 'outline';
  /** Which standard label to show. Pass children instead to use your own wording. */
  text?: keyof typeof MCID_LABELS;
}

function McMcidButton({
  className,
  appearance,
  text = 'signin',
  children,
  ...props
}: McMcidButtonProps) {
  return (
    <McButton
      data-slot="mcid-button"
      icon="leading"
      iconDefinition={<McidMark />}
      className={cn(mcidButtonVariants({ appearance }), className)}
      {...props}
    >
      {children ?? MCID_LABELS[text]}
    </McButton>
  );
}

export { McMcidButton, McidMark, mcidButtonVariants };
