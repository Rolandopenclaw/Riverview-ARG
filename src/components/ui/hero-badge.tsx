import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const heroBadgeVariants = cva(
  "inline-flex items-center gap-2 rounded-full border backdrop-blur-md transition-all duration-150 ease-out",
  {
    variants: {
      variant: {
        default:
          "bg-white/10 border-white/30 text-white hover:bg-white/15 hover:border-white/40 hover:-translate-y-px",
        primary:
          "bg-primary/10 border-primary/30 text-primary-foreground hover:bg-primary/15 hover:border-primary/40",
        secondary:
          "bg-secondary/10 border-secondary/30 text-secondary-foreground hover:bg-secondary/15 hover:border-secondary/40",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface HeroBadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof heroBadgeVariants> {
  /**
   * Optional icon to display before the text
   */
  icon?: React.ReactNode

  /**
   * Text content for the badge
   */
  children: React.ReactNode
}

/**
 * Hero Badge Component - Feature #145
 *
 * Inline-flex badge with backdrop-blur effect, white border, and rounded-full styling.
 * Displays state-specific text like "Florida Asset Recovery" or similar.
 *
 * Features:
 * - Backdrop blur (10px) for frosted glass effect
 * - White border with opacity
 * - Rounded-full (pill shape)
 * - SVG icon sizing (16px)
 * - Font weight 500
 * - Hover state with subtle lift
 *
 * Usage:
 * ```tsx
 * <HeroBadge icon={<MapPin className="w-4 h-4" />}>
 *   Florida Asset Recovery
 * </HeroBadge>
 *
 * <HeroBadge variant="primary" icon={<Check className="w-4 h-4" />}>
 *   Texas Surplus Recovery
 * </HeroBadge>
 * ```
 */
export function HeroBadge({
  icon,
  children,
  variant,
  className,
  ...props
}: HeroBadgeProps) {
  return (
    <div
      className={cn(heroBadgeVariants({ variant }), className)}
      {...props}
    >
      {icon && (
        <span className="flex-shrink-0 w-4 h-4 flex items-center justify-center text-white/90">
          {icon}
        </span>
      )}
      <span className="leading-tight tracking-wide text-sm font-medium">
        {children}
      </span>
    </div>
  )
}
