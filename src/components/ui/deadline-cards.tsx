import * as React from "react"
import { cn } from "@/lib/utils"
import { Calendar } from "lucide-react"

export interface DeadlineCardProps {
  /**
   * Deadline date
   */
  date?: string

  /**
   * Deadline title
   */
  title?: string

  /**
   * Deadline description
   */
  description?: string

  /**
   * Whether this is an urgent deadline
   */
  urgent?: boolean

  /**
   * Additional CSS class name
   */
  className?: string
}

/**
 * Deadline Card Component - Feature #151
 *
 * Card displaying deadline information with optional urgent styling.
 * Features white background with red border, or urgent red variant.
 *
 * Variants:
 * - default: White background with red border
 * - urgent: Red background with white text
 *
 * Usage:
 * ```tsx
 * <DeadlineCard
 *   date="March 15, 2026"
 *   title="Claim Deadline"
 *   description="File your claim before this date"
 * />
 *
 * <DeadlineCard
 *   date="Tomorrow"
 *   title="Urgent Deadline"
 *   description="Submit documents immediately"
 *   urgent
 * />
 * ```
 */
export function DeadlineCard({
  date,
  title,
  description,
  urgent = false,
  className,
  ...props
}: DeadlineCardProps) {
  return (
    <div
      className={cn(
        "deadline-card rounded-lg border-2 p-6 transition-all duration-300",
        urgent
          ? "deadline-card--urgent bg-destructive text-destructive-foreground border-destructive"
          : "bg-card border-destructive hover:shadow-lg",
        className
      )}
      {...props}
    >
      {date && (
        <div className={cn(
          "text-sm font-semibold mb-2",
          urgent ? "text-destructive-foreground/90" : "text-destructive"
        )}>
          {date}
        </div>
      )}

      {title && (
        <h3 className={cn(
          "text-xl font-bold mb-2",
          urgent ? "text-white" : "text-foreground"
        )}>
          {title}
        </h3>
      )}

      {description && (
        <p className={cn(
          "text-base leading-relaxed",
          urgent ? "text-destructive-foreground/90" : "text-muted-foreground"
        )}>
          {description}
        </p>
      )}
    </div>
  )
}

export interface DeadlineIconProps {
  /**
   * Additional CSS class name
   */
  className?: string
}

/**
 * Deadline Icon Component - Feature #151
 *
 * Circular icon container with calendar icon for deadline sections.
 * Features critical red background with white calendar icon.
 *
 * Usage:
 * ```tsx
 * <DeadlineIcon />
 * ```
 */
export function DeadlineIcon({ className }: DeadlineIconProps) {
  return (
    <div
      className={cn(
        "deadline-icon flex items-center justify-center rounded-full",
        "bg-destructive text-destructive-foreground",
        "w-16 h-16", // 64px
        className
      )}
    >
      <Calendar className="w-8 h-8" /> {/* 32px */}
    </div>
  )
}

export interface DeadlineSectionProps {
  /**
   * Section title
   */
  title?: string

  /**
   * Section subtitle
   */
  subtitle?: string

  /**
   * Deadline cards to display
   */
  children?: React.ReactNode

  /**
   * Additional CSS class name
   */
  className?: string
}

/**
 * Deadline Section Component - Feature #151
 *
 * Critical deadline warning section with red theme.
 * Features deadline icon, title, and grid of deadline cards.
 *
 * Usage:
 * ```tsx
 * <DeadlineSection
 *   title="Important Deadlines"
 *   subtitle="Don't miss these critical dates"
 * >
 *   <DeadlineCard date="March 15" title="File Claim" />
 *   <DeadlineCard date="April 1" title="Submit Documents" urgent />
 *   <DeadlineCard date="May 30" title="Final Deadline" />
 * </DeadlineSection>
 * ```
 */
export function DeadlineSection({
  title,
  subtitle,
  children,
  className,
  ...props
}: DeadlineSectionProps) {
  return (
    <section
      className={cn(
        "county-section county-section--critical",
        "py-16",
        className
      )}
      {...props}
    >
      <div className="container">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <DeadlineIcon />
          </div>

          {title && (
            <h2 className="county-section__title text-3xl md:text-4xl font-bold mb-4">
              {title}
            </h2>
          )}

          {subtitle && (
            <p className="county-section__subtitle text-lg md:text-xl max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
        </div>

        {children && (
          <div className="deadline-cards-grid grid grid-cols-1 md:grid-cols-3 gap-6">
            {children}
          </div>
        )}
      </div>
    </section>
  )
}
