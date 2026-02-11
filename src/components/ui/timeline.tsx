import * as React from "react"

/**
 * Timeline Component - Feature #159
 *
 * Vertical timeline with left border line, circular markers, and content area.
 * Used for displaying sequential steps (e.g., 5-step recovery process).
 *
 * Marker states:
 * - completed: Filled background color
 * - active: Green with shadow effect (current step)
 * - default: White background with border
 */

interface TimelineProps {
  children: React.ReactNode
  className?: string
}

export const Timeline = React.forwardRef<HTMLDivElement, TimelineProps>(
  ({ children, className = "", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={`timeline relative ${className}`}
        {...props}
      >
        {children}
      </div>
    )
  }
)
Timeline.displayName = "Timeline"

interface TimelineItemProps {
  children: React.ReactNode
  status?: "completed" | "active" | "default"
  className?: string
}

export const TimelineItem = React.forwardRef<HTMLDivElement, TimelineItemProps>(
  ({ children, status = "default", className = "", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={`timeline-item relative pb-8 ${className}`}
        data-status={status}
        {...props}
      >
        <div className="timeline-marker" data-status={status} />
        <div className="timeline-content pl-8">
          {children}
        </div>
      </div>
    )
  }
)
TimelineItem.displayName = "TimelineItem"
