import { Clock } from "lucide-react"
import { cn } from "@/lib/utils"

interface ReadingTimeProps {
  readingTime: string
  className?: string
}

/**
 * ReadingTime Component
 *
 * Displays estimated reading time with a clock icon.
 * Styled subtly to not distract from main content.
 */
export function ReadingTime({ readingTime, className }: ReadingTimeProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 text-sm text-gray-600",
        className
      )}
      aria-label={`Estimated reading time: ${readingTime}`}
    >
      <Clock className="h-4 w-4" aria-hidden="true" />
      <span>{readingTime}</span>
    </div>
  )
}
