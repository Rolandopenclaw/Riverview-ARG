"use client"

import * as React from "react"
import { ChevronDown, ChevronUp } from "lucide-react"

import { cn } from "@/lib/utils"

export interface ReadMoreProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * The summary text to display by default (always visible)
   */
  summary: React.ReactNode

  /**
   * The detailed content to show when expanded
   */
  children: React.ReactNode

  /**
   * Maximum height of collapsed content in pixels
   * @default 120
   */
  collapsedHeight?: number

  /**
   * Text for the expand button
   * @default "Read more"
   */
  expandText?: string

  /**
   * Text for the collapse button
   * @default "Show less"
   */
  collapseText?: string

  /**
   * Custom class name for the button
   */
  buttonClassName?: string
}

const ReadMore = React.forwardRef<HTMLDivElement, ReadMoreProps>(
  ({
    summary,
    children,
    collapsedHeight = 120,
    expandText = "Read more",
    collapseText = "Show less",
    buttonClassName,
    className,
    ...props
  }, ref) => {
    const [isExpanded, setIsExpanded] = React.useState(false)
    const [contentHeight, setContentHeight] = React.useState<number | null>(null)
    const contentWrapperRef = React.useRef<HTMLDivElement>(null)

    // Check if content is tall enough to need collapsing
    // Use useEffect with a small timeout to ensure DOM is fully rendered
    React.useEffect(() => {
      const timer = setTimeout(() => {
        if (contentWrapperRef.current) {
          const height = contentWrapperRef.current.scrollHeight
          setContentHeight(height)
        }
      }, 0)
      return () => clearTimeout(timer)
    }, [children])

    const needsCollapse = contentHeight !== null && contentHeight > collapsedHeight

    const toggleExpanded = () => {
      setIsExpanded(!isExpanded)
    }

    // Use animation tokens from design system
    const transitionDuration = "var(--duration-base, 300ms)"

    return (
      <div ref={ref} className={cn("space-y-3", className)} {...props}>
        {/* Summary section - always visible */}
        <div className="text-sm text-gray-700 leading-relaxed">
          {summary}
        </div>

        {/* Detailed content - always rendered but height controlled */}
        <div
          ref={contentWrapperRef}
          className="overflow-hidden transition-all ease-out"
          style={{
            maxHeight: isExpanded || !needsCollapse ? (contentHeight ?? 'none') : collapsedHeight,
            transitionDuration: needsCollapse ? transitionDuration : '0ms',
            transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        >
          <div className="text-sm text-gray-600 leading-relaxed">
            {children}
          </div>
        </div>

        {/* Toggle button - only show if content needs collapsing */}
        {needsCollapse && (
          <button
            onClick={toggleExpanded}
            className={cn(
              "group inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700",
              "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2",
              "transition-colors duration-150",
              buttonClassName
            )}
            aria-expanded={isExpanded}
          >
            {isExpanded ? (
              <>
                {collapseText}
                <ChevronUp className="h-4 w-4 transition-transform duration-200" />
              </>
            ) : (
              <>
                {expandText}
                <ChevronDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
              </>
            )}
          </button>
        )}
      </div>
    )
  }
)

ReadMore.displayName = "ReadMore"

export { ReadMore }
