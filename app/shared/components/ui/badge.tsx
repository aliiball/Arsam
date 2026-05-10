import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "~/shared/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-accent text-accent-foreground hover:opacity-90",
        secondary:
          "border-transparent bg-muted text-muted-foreground hover:bg-muted/80",
        outline: "border-border text-foreground",
        ghost:
          "border-transparent bg-foreground/5 text-foreground hover:bg-foreground/10",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
