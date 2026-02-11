import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { InfoItem } from "./info-item"

const citiesNeighborsCardVariants = cva(
  "cities-neighbors-card bg-white shadow-md rounded-lg",
  {
    variants: {
      variant: {
        default: "",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface City {
  name: string
}

export interface NeighborCounty {
  name: string
  slug: string
}

export interface CitiesNeighborsCardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof citiesNeighborsCardVariants> {
  /**
   * Array of major cities to display
   */
  cities?: City[]

  /**
   * Array of neighboring counties to display
   */
  neighbors?: NeighborCounty[]

  /**
   * Optional title for the card
   */
  title?: string

  /**
   * State slug for county links
   */
  stateSlug?: string

  /**
   * Additional CSS class name
   */
  className?: string
}

/**
 * Cities Neighbors Card Component - Feature #156
 *
 * White card with cities grid (6 major cities with icons),
 * divider line, and neighbor county pills section.
 * Used in right column of info-cities section.
 *
 * Structure:
 * - White background with shadow-md
 * - Cities grid (2-column layout with gap)
 * - City items (flex layout with location icon 16px)
 * - Divider line (1px height, border color)
 * - Neighbors section (h3 heading + pills container)
 *
 * Usage:
 * ```tsx
 * <CitiesNeighborsCard
 *   cities={[
 *     { name: "Miami" },
 *     { name: "Fort Lauderdale" },
 *     { name: "Hollywood" },
 *     { name: "Miramar" },
 *     { name: "Pembroke Pines" },
 *     { name: "Davie" }
 *   ]}
 *   neighbors={[
 *     { name: "Broward County", slug: "broward" },
 *     { name: "Palm Beach County", slug: "palm-beach" },
 *     { name: "Miami-Dade County", slug: "miami-dade" }
 *   ]}
 *   stateSlug="florida"
 * />
 * ```
 */
export function CitiesNeighborsCard({
  cities = [],
  neighbors = [],
  title,
  stateSlug = "florida",
  className,
  ...props
}: CitiesNeighborsCardProps) {
  // Limit to 6 cities max as per requirements
  const displayCities = cities.slice(0, 6)

  return (
    <div
      className={cn(citiesNeighborsCardVariants(), className)}
      {...props}
    >
      {/* Cities Grid Section */}
      {displayCities.length > 0 && (
        <div className="p-6">
          {/* Cities grid - 2 column layout with gap */}
          <div className="cities-grid grid grid-cols-2 gap-3">
            {displayCities.map((city, index) => (
              <div
                key={index}
                className="city-item flex items-center gap-2 text-sm text-foreground"
              >
                {/* Location icon - 16px */}
                <svg
                  className="w-4 h-4 text-primary flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span className="font-medium">{city.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Divider line - 1px height, border color */}
      {displayCities.length > 0 && neighbors.length > 0 && (
        <div className="cities-neighbors-divider h-px bg-border" />
      )}

      {/* Neighbors Section */}
      {neighbors.length > 0 && (
        <div className="neighbors-section p-6">
          {/* Optional title */}
          {title && (
            <h3 className="text-lg font-semibold text-foreground mb-4">
              {title}
            </h3>
          )}

          {/* Pills container */}
          <div className="flex flex-wrap gap-2">
            {neighbors.map((neighbor) => (
              <a
                key={neighbor.slug}
                href={`/states/${stateSlug}/counties/${neighbor.slug}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-500 text-white rounded-full text-sm font-medium hover:bg-blue-600 hover:shadow-md transition-all duration-150 ease-out"
              >
                <span>{neighbor.name}</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
