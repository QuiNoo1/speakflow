import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "bg-primary/12 text-primary border border-primary/20",
        success:
          "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25",
        warning:
          "bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/25",
        danger:
          "bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/25",
        secondary: "bg-muted text-muted-foreground border border-border",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
