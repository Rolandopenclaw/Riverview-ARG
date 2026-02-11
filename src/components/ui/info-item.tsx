import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const infoItemVariants = cva(
  "info-item flex bg-white rounded-lg transition-all duration-150 ease-out",
  {
    variants: {
      variant: {
        default: "",
        hoverable: "hover:shadow-md",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface InfoItemProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof infoItemVariants> {
  /**
   * Icon to display in the icon container
   */
  icon: React.ReactNode

  /**
   * Label text (displayed in uppercase)
   */
  label: string

  /**
   * Value text or content (can be a link)
   */
  value?: React.ReactNode

  /**
   * Optional href to make value a link
   */
  href?: string

  /**
   * Additional CSS class name
   */
  className?: string
}

/**
 * Info Item Component - Feature #155
 *
 * White card with icon, label (uppercase), and value.
 * Used for address, phone, hours, website information.
 * Features hover effect on links.
 *
 * Structure:
 * - Flex layout with icon and content
 * - White background with rounded-lg (8px)
 * - Icon container (40px, blue background, rounded-md)
 * - SVG icon at 24px
 * - Label (0.8125rem, uppercase, letter-spacing 0.05em)
 * - Value (1rem, 500 font-weight)
 * - Links styled with accent color and hover effect
 *
 * Usage:
 * ```tsx
 * <InfoItem
 *   icon={<MapPin className="w-6 h-6" />}
 *   label="Address"
 *   value="123 Main St, City, FL 12345"
 * />
 *
 * <InfoItem
 *   icon={<Phone className="w-6 h-6" />}
 *   label="Phone"
 *   value="(555) 123-4567"
 *   href="tel:5551234567"
 *   variant="hoverable"
 * />
 *
 * <InfoItem
 *   icon={<Clock className="w-6 h-6" />}
 *   label="Hours"
 *   value="Mon-Fri: 9AM-5PM"
 * />
 *
 * <InfoItem
 *   icon={<Globe className="w-6 h-6" />}
 *   label="Website"
 *   value="Visit Website"
 *   href="https://example.com"
 *   variant="hoverable"
 * />
 * ```
 */
export function InfoItem({
  icon,
  label,
  value,
  href,
  variant,
  className,
  ...props
}: InfoItemProps) {
  const ValueComponent = href ? "a" : "div"

  return (
    <div
      className={cn(infoItemVariants({ variant }), className)}
      {...props}
    >
      {/* Icon container - 40px, blue background, rounded-md */}
      <div className="info-item__icon flex-shrink-0 w-10 h-10 bg-blue-500 rounded-md flex items-center justify-center text-white">
        <div className="w-6 h-6 flex items-center justify-center">
          {icon}
        </div>
      </div>

      {/* Content container */}
      <div className="flex flex-col justify-center">
        {/* Label - uppercase, 0.8125rem, letter-spacing 0.05em */}
        <div className="info-item__label text-xs uppercase tracking-wider font-medium text-muted-foreground">
          {label}
        </div>

        {/* Value - 1rem, 500 font-weight */}
        {value && (
          <ValueComponent
            href={href}
            className={cn(
              "info-item__value text-base font-semibold text-foreground",
              href && "text-primary hover:text-primary-hover hover:underline transition-colors duration-150"
            )}
          >
            {value}
          </ValueComponent>
        )}
      </div>
    </div>
  )
}
