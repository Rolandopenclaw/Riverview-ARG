import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Quote } from "lucide-react"

import { cn } from "@/lib/utils"

const pullquoteVariants = cva(
  "relative my-8 overflow-hidden rounded-lg border-l-4 transition-all duration-300",
  {
    variants: {
      variant: {
        default: "border-l-primary bg-primary-light/50 dark:bg-primary-light/10",
        accent: "border-l-accent bg-accent/10 dark:bg-accent/5",
        muted: "border-l-muted-foreground/30 bg-muted dark:bg-muted/50",
      },
      size: {
        sm: "px-4 py-3",
        md: "px-6 py-4",
        lg: "px-8 py-6",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
)

export interface PullQuoteProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof pullquoteVariants> {
  citation?: string
  icon?: boolean
}

const PullQuote = React.forwardRef<HTMLElement, PullQuoteProps>(
  ({ className, variant = "default", size = "md", citation, icon = true, children, ...props }, ref) => {
    return (
      <figure
        ref={ref}
        className={cn(pullquoteVariants({ variant, size }), className)}
        {...props}
      >
        {icon && (
          <Quote
            className={cn(
              "absolute -top-2 -left-2 h-12 w-12 opacity-10",
              variant === "default" && "text-primary",
              variant === "accent" && "text-accent",
              variant === "muted" && "text-muted-foreground"
            )}
            aria-hidden="true"
          />
        )}
        <blockquote className="relative">
          <div className="text-lg font-medium leading-relaxed [&:not(:first-child)]:mt-4">
            {children}
          </div>
          {citation && (
            <figcaption className="mt-4 text-sm font-normal text-muted-foreground">
              — {citation}
            </figcaption>
          )}
        </blockquote>
      </figure>
    )
  }
)
PullQuote.displayName = "PullQuote"

export { PullQuote, pullquoteVariants }
