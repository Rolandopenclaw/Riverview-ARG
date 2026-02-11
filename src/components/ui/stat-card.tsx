import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { useStatCardAnimation } from "@/hooks/use-stat-card-animation"

const statCardVariants = cva(
  "bg-card rounded-xl shadow-lg text-center p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl active:-translate-y-0.5 active:shadow-lg overflow-hidden relative",
  {
    variants: {
      variant: {
        default: "",
        bordered: "border-2 border-border",
        clerk: "bg-gradient-to-br from-card to-slate-50",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface StatCardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof statCardVariants> {
  /**
   * Main value or number to display
   */
  value?: React.ReactNode

  /**
   * Label or subtitle for the stat
   */
  label?: React.ReactNode

  /**
   * Optional description text
   */
  description?: React.ReactNode

  /**
   * Optional icon to display above the value
   */
  icon?: React.ReactNode

  /**
   * Clerk name (for clerk variant)
   */
  clerkName?: React.ReactNode

  /**
   * Clerk name detail (for clerk variant)
   */
  clerkNameDetail?: React.ReactNode

  /**
   * Phone number (for clerk variant)
   */
  phoneNumber?: React.ReactNode

  /**
   * Enable staggered fade-in animation
   */
  animated?: boolean

  /**
   * Animation delay index (0-5) for staggered effect
   */
  animateIndex?: number

  /**
   * Additional CSS class name
   */
  className?: string
}

/**
 * Stat Card Component - Feature #147 & #150
 *
 * White card with rounded corners, shadow-lg, centered text.
 * Features hover lift animation (-4px translate) and staggered fade-in.
 * Supports clerk-card variant for enhanced styling.
 *
 * Features:
 * - White background
 * - Rounded corners (12px)
 * - Shadow-lg
 * - Centered text
 * - Hover lift animation (translateY(-4px))
 * - Staggered fade-in animation with IntersectionObserver (Feature #150)
 * - Clerk-card variant for enhanced styling
 *
 * Animation (Feature #150):
 * - IntersectionObserver triggers animation when scrolled into view
 * - Initial state: opacity 0, translateY(20px)
 * - Animated class: fadeInUp keyframe
 * - Staggered delays via data-animate (0-5) with 100ms increments
 * - Respects prefers-reduced-motion
 * - Unobserves after animation triggers
 *
 * Usage:
 * ```tsx
 * <StatCard
 *   value="$15M+"
 *   label="Recovered"
 *   animated
 *   animateIndex={0}
 * />
 *
 * <StatCard
 *   icon={<Users className="w-8 h-8" />}
 *   value="2.7M"
 *   label="Residents"
 *   description="Miami-Dade County"
 *   variant="bordered"
 *   animated
 *   animateIndex={1}
 * />
 *
 * <StatCard
 *   value="John Smith"
 *   label="Clerk of Court"
 *   variant="clerk"
 * />
 * ```
 */
export function StatCard({
  value,
  label,
  description,
  icon,
  clerkName,
  clerkNameDetail,
  phoneNumber,
  variant,
  animated = false,
  animateIndex = 0,
  className,
  children,
  ...props
}: StatCardProps) {
  // Initialize stat card animation hook (Feature #150)
  // This sets up IntersectionObserver for all animated stat cards
  useStatCardAnimation(true)

  // Build data-animate attribute for staggered animations
  const animateAttr = animated ? Math.min(animateIndex, 5).toString() : undefined

  // Build animation delay style (used by CSS when .animated class is added)
  const animationDelay = animated ? `${animateIndex * 100}ms` : undefined;

  const isClerk = variant === "clerk"

  return (
    <div
      className={cn(
        statCardVariants({ variant }),
        // Initial state: hidden and translated down (Feature #150)
        // When IntersectionObserver adds .animated class, CSS animation triggers
        animated && "stat-card", // Apply stat-card class for IntersectionObserver
        isClerk && "clerk-card",
        className
      )}
      data-animate={animateAttr}
      style={animationDelay ? { animationDelay } : undefined}
      {...props}
    >
      {icon && !isClerk && (
        <div className="flex justify-center mb-3 text-primary">
          {icon}
        </div>
      )}

      {/* Clerk variant with special styling */}
      {isClerk && (
        <>
          {icon && (
            <div className="stat-icon flex justify-center mb-4">
              {icon}
            </div>
          )}

          {clerkName && (
            <div className="clerk-name text-2xl font-bold leading-tight text-foreground mb-2">
              {clerkName}
            </div>
          )}

          {clerkNameDetail && (
            <div className="clerk-name-detail text-lg font-medium leading-tight text-primary mb-3">
              {clerkNameDetail}
            </div>
          )}

          {phoneNumber && (
            <div className="stat-trend text-base font-semibold text-accent">
              {phoneNumber}
            </div>
          )}
        </>
      )}

      {/* Default variant rendering */}
      {!isClerk && (
        <>
          {value && (
            <div className="text-4xl font-bold leading-tight text-foreground mb-2">
              {value}
            </div>
          )}

          {label && (
            <div className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
              {label}
            </div>
          )}

          {description && (
            <div className="mt-4 text-base leading-relaxed text-muted-foreground">
              {description}
            </div>
          )}
        </>
      )}

      {children}
    </div>
  )
}
