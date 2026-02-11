import * as React from "react"
import { cn } from "@/lib/utils"

export interface WhyChooseItem {
  /**
   * Icon to display (ReactNode or SVG)
   */
  icon: React.ReactNode

  /**
   * Title of the benefit
   */
  title: string

  /**
   * Description of the benefit
   */
  description: string

  /**
   * Icon color variant (gold, green, blue)
   */
  colorVariant?: "gold" | "green" | "blue"
}

export interface WhyChooseListProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Array of benefit items to display
   */
  items: WhyChooseItem[]

  /**
   * Additional CSS class name
   */
  className?: string
}

/**
 * Why Choose List Component - Feature #163
 *
 * Displays a list of benefit items with colored icons, titles, and descriptions.
 * Each item has an icon on the left and text on the right.
 * Used for "Why Choose Us" sections highlighting benefits.
 *
 * Structure:
 * - Flex column layout with gap between items
 * - Each item: Flex row with icon (left) and content (right)
 * - Icon container: 24px, colored background based on variant
 * - Title: 600 font-weight
 * - Description: 0.875rem (14px), text-light color
 *
 * Color Variants:
 * - gold: Amber-500 (#f59e0b) background
 * - green: Success green (#10b981) background
 * - blue: Primary blue (#3b82f6) background
 *
 * Usage:
 * ```tsx
 * <WhyChooseList
 *   items={[
 *     {
 *       icon: <Award className="w-6 h-6" />,
 *       title: "Experienced Team",
 *       description: "Our experts have recovered millions in surplus funds.",
 *       colorVariant: "gold"
 *     },
 *     {
 *       icon: <Shield className="w-6 h-6" />,
 *       title: "Trusted Service",
 *       description: "100% compliance with all state regulations.",
 *       colorVariant: "green"
 *     },
 *     {
 *       icon: <Clock className="w-6 h-6" />,
 *       title: "Fast Recovery",
 *       description: "Quick turnaround on all claims.",
 *       colorVariant: "blue"
 *     }
 *   ]}
 * />
 * ```
 */
export function WhyChooseList({
  items,
  className,
  ...props
}: WhyChooseListProps) {

  const getIconColorClass = (variant: WhyChooseItem["colorVariant"] = "blue") => {
    switch (variant) {
      case "gold":
        return "bg-amber-500"
      case "green":
        return "bg-green-500"
      case "blue":
      default:
        return "bg-blue-500"
    }
  }

  return (
    <div
      className={cn("why-choose-list flex flex-col gap-4", className)}
      {...props}
    >
      {items.map((item, index) => (
        <div
          key={index}
          className="why-choose-item flex items-start gap-4"
        >
          {/* Icon container - 24px, colored background */}
          <div
            className={cn(
              "why-choose-item__icon flex-shrink-0 w-6 h-6 rounded flex items-center justify-center text-white",
              getIconColorClass(item.colorVariant)
            )}
          >
            <div className="w-4 h-4 flex items-center justify-center">
              {item.icon}
            </div>
          </div>

          {/* Content - Title and Description */}
          <div className="flex flex-col">
            {/* Title - 600 font-weight */}
            <div className="why-choose-item__title font-semibold text-foreground">
              {item.title}
            </div>

            {/* Description - 0.875rem, text-light color */}
            <div className="why-choose-item__description text-sm text-muted-foreground mt-1">
              {item.description}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
