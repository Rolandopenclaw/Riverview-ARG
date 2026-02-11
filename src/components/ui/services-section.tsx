import * as React from "react"
import { cn } from "@/lib/utils"
import Link from "next/link"

export interface ServiceCard {
  /**
   * Icon to display (ReactNode or SVG)
   */
  icon: React.ReactNode

  /**
   * Title of the service
   */
  title: string

  /**
   * Description of the service
   */
  description: string

  /**
   * URL for the Learn More link
   */
  href: string
}

export interface ServicesSectionProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Array of service cards to display
   */
  services: ServiceCard[]

  /**
   * Optional section title
   */
  title?: string

  /**
   * Additional CSS class name
   */
  className?: string
}

/**
 * Services Section Component - Feature #164
 *
 * Blue-themed section (#EFF6FF) with service cards in grid layout.
 * Each card has icon, title, description, and Learn More link.
 * Cards have hover lift effect with translateY and shadow-xl.
 *
 * Structure:
 * - Blue background (#EFF6FF) section
 * - 3-column grid layout at 768px breakpoint
 * - Service cards with white background, rounded-lg, shadow-md
 * - Hover effect: translateY(-4px) and shadow-xl
 * - Full height cards with flex layout
 *
 * Usage:
 * ```tsx
 * <ServicesSection
 *   title="Our Services"
 *   services={[
 *     {
 *       icon: <FileSearch className="w-8 h-8" />,
 *       title: "Surplus Recovery",
 *       description: "We help recover surplus funds from tax deed sales and foreclosures.",
 *       href: "/services/surplus-recovery"
 *     },
 *     {
 *       icon: <Gavel className="w-8 h-8" />,
 *       title: "Legal Guidance",
 *       description: "Expert guidance through the legal recovery process.",
 *       href: "/services/legal-guidance"
 *     },
 *     {
 *       icon: <Users className="w-8 h-8" />,
 *       title: "Claim Assistance",
 *       description: "Full-service support for your claim from start to finish.",
 *       href: "/services/claim-assistance"
 *     }
 *   ]}
 * />
 * ```
 */
export function ServicesSection({
  services,
  title,
  className,
  ...props
}: ServicesSectionProps) {

  return (
    <section
      className={cn("county-section--services bg-blue-50 py-12 px-4", className)}
      {...props}
    >
      <div className="max-w-7xl mx-auto">
        {/* Optional section title */}
        {title && (
          <h2 className="text-3xl font-bold text-center mb-8 text-foreground">
            {title}
          </h2>
        )}

        {/* Service cards grid - 3 columns at 768px */}
        <div className="service-cards-grid grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Link
              key={index}
              href={service.href}
              className="service-card group"
            >
              <div className="bg-white rounded-lg shadow-md p-6 h-full flex flex-col transition-all duration-200 ease-out hover:shadow-xl hover:-translate-y-1">
                {/* Icon container */}
                <div className="service-card__icon flex-shrink-0 w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mb-4">
                  <div className="w-8 h-8 flex items-center justify-center">
                    {service.icon}
                  </div>
                </div>

                {/* Card title */}
                <h3 className="service-card__title text-xl font-semibold text-foreground mb-3">
                  {service.title}
                </h3>

                {/* Card description */}
                <p className="service-card__description text-base text-muted-foreground mb-4 flex-grow">
                  {service.description}
                </p>

                {/* Learn More link */}
                <div className="service-card__link text-blue-600 font-medium group-hover:text-blue-700 flex items-center gap-2 mt-auto">
                  Learn More
                  <svg
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
