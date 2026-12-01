import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium tracking-tight border tabular-nums',
  {
    variants: {
      variant: {
        default: 'border-slate-200 bg-slate-50 text-slate-700',
        success: 'border-emerald-200/80 bg-emerald-50/70 text-emerald-800',
        warning: 'border-amber-200/80 bg-amber-50/70 text-amber-800',
        info: 'border-sky-200/80 bg-sky-50/70 text-sky-800',
        destructive: 'border-rose-200/80 bg-rose-50/70 text-rose-800',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
