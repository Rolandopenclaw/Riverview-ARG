/**
 * Related Counties Linking Component
 *
 * Provides internal linking between related counties for:
 * - Better navigation and user experience
 * - SEO benefits through internal linking structure
 * - LLM understanding of geographic relationships
 * - Reduced bounce rate through relevant content suggestions
 */

import Link from "next/link"
import { MapPin, ArrowRight } from "lucide-react"
import { getAllCounties, getTopCountiesByState, CountyData } from "@/lib/counties-data"

export interface CountyLink {
  name: string
  slug: string
  description?: string
  state?: string
}

interface RelatedCountiesProps {
  title?: string
  counties: CountyLink[]
  variant?: "grid" | "list"
  className?: string
}

/**
 * Generate schema.org SiteNavigationElement markup for county links
 */
function generateNavigationSchema(counties: CountyLink[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SiteNavigationElement',
    name: 'Related Counties',
    url: '/states/florida/counties',
    itemListElement: counties.map((county) => {
      // Use state from county data, default to 'florida' for backward compatibility
      const stateSlug = county.state || 'florida'
      return {
        '@type': 'ListItem',
        position: counties.indexOf(county) + 1,
        name: county.name,
        url: `https://riverviewassetsrecoverygroup.com/states/${stateSlug}/counties/${county.slug}`,
      }
    }),
  }
}

export function RelatedCounties({
  title = "Related Counties",
  counties,
  variant = "grid",
  className = ""
}: RelatedCountiesProps) {
  const navSchema = generateNavigationSchema(counties)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(navSchema) }}
      />

      <div className={`bg-gray-50 rounded-lg p-6 ${className}`}>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">{title}</h2>

        {variant === "grid" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {counties.map((county) => {
              // Use state from county data, default to 'florida' for backward compatibility
              const stateSlug = county.state || 'florida'
              return (
                <Link
                  key={county.slug}
                  href={`/states/${stateSlug}/counties/${county.slug}`}
                  className="group bg-white p-4 rounded-lg shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-150 ease-out border border-gray-200 hover:border-primary"
                >
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 group-hover:text-primary transition-colors">
                        {county.name}
                      </h3>
                      {county.description && (
                        <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                          {county.description}
                        </p>
                      )}
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        ) : (
          <div className="space-y-3">
            {counties.map((county) => {
              // Use state from county data, default to 'florida' for backward compatibility
              const stateSlug = county.state || 'florida'
              return (
                <Link
                  key={county.slug}
                  href={`/states/${stateSlug}/counties/${county.slug}`}
                  className="group block bg-white p-4 rounded-lg shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-150 ease-out border border-gray-200 hover:border-primary"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <MapPin className="h-5 w-5 text-primary" aria-hidden="true" />
                      <div>
                        <h3 className="font-semibold text-gray-900 group-hover:text-primary transition-colors">
                          {county.name}
                        </h3>
                        {county.description && (
                          <p className="text-sm text-gray-600">{county.description}</p>
                        )}
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-primary transition-colors" aria-hidden="true" />
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </>
  )
}

/**
 * Neighboring Counties Component
 * Shows counties that border the current county
 */
interface NeighboringCountiesProps {
  currentCounty: string
  neighboringCounties: string[]
  currentState?: string
  className?: string
}

/**
 * Helper function to find a county by its name (with or without " County" suffix)
 */
function findCountyByName(name: string): CountyData | undefined {
  const allCounties = getAllCounties()

  // Try exact match first
  let county = allCounties.find(c => c.name === name)

  // Try with " County" suffix if not found
  if (!county && !name.endsWith(" County")) {
    county = allCounties.find(c => c.name === `${name} County`)
  }

  // Try without " County" suffix if not found
  if (!county && name.endsWith(" County")) {
    const nameWithoutSuffix = name.replace(" County", "")
    county = allCounties.find(c => c.name === nameWithoutSuffix || c.name === `${nameWithoutSuffix} County`)
  }

  return county
}

export function NeighboringCounties({
  currentCounty,
  neighboringCounties,
  currentState,
  className = ""
}: NeighboringCountiesProps) {
  // Look up actual county data to get correct slugs and states
  const countyLinks: CountyLink[] = neighboringCounties
    .map((name) => {
      const county = findCountyByName(name)

      if (!county) {
        // Fallback to simple slug generation if county not found in database
        console.warn(`County not found in database: ${name}`)
        return {
          name,
          slug: name.toLowerCase().replace(/\s+/g, "-"),
          description: `Surplus funds recovery in ${name}`,
          state: currentState || "Florida",
        }
      }

      return {
        name: county.name,
        slug: county.slug,
        description: `Surplus funds recovery in ${county.name}, ${county.stateCode}`,
        state: county.state,
      }
    })
    .filter((link): link is NonNullable<typeof link> => link !== undefined)

  return (
    <div className={`bg-gray-50 rounded-lg p-6 ${className}`}>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Counties Bordering {currentCounty}
      </h2>

      {/* Feature #157: Neighbor County Pills */}
      <div className="flex flex-wrap gap-3">
        {countyLinks.map((county) => {
          // Convert state name to slug (e.g., "Florida" -> "florida")
          const stateSlug = (county.state || 'Florida').toLowerCase()
          return (
            <Link
              key={county.slug}
              href={`/states/${stateSlug}/counties/${county.slug}`}
              className="neighbor-pill inline-flex items-center gap-2 bg-[hsl(var(--color-services-surface))] hover:bg-[hsl(var(--color-primary-hover))] text-[hsl(var(--color-services-text))] font-medium rounded-full px-4 py-2 transition-all duration-150 ease-out hover:-translate-y-0.5 hover:shadow-md"
            >
              <span className="text-sm sm:text-base">
                {county.name}
              </span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

/**
 * Popular Counties Component
 * Shows the most commonly searched county pages from the SAME STATE as the current county
 *
 * Feature #176: Make Most Searched Counties state-specific
 */
interface PopularCountiesProps {
  className?: string
  limit?: number
  currentStateCode?: string // State code of the current county (e.g., "FL", "TX")
  currentCountySlug?: string // Slug of the current county to exclude from list
}

export function PopularCounties({
  className = "",
  limit = 6,
  currentStateCode,
  currentCountySlug
}: PopularCountiesProps) {
  // Feature #176: Get top counties from the same state, excluding current county
  let popularCounties: CountyLink[] = []

  if (currentStateCode) {
    // Get top counties by population from the same state
    const stateCounties = getTopCountiesByState(currentStateCode, limit + 1) // Get one extra to account for exclusion

    // Filter out current county and convert to CountyLink format
    popularCounties = stateCounties
      .filter(county => county.slug !== currentCountySlug)
      .slice(0, limit)
      .map(county => ({
        name: county.name,
        slug: county.slug,
        description: `Surplus funds recovery in ${county.name}, ${county.stateCode}`,
        state: county.state,
      }))
  } else {
    // Fallback to hardcoded Florida counties if no state code provided (backward compatibility)
    popularCounties = [
      {
        name: "Miami-Dade County",
        slug: "miami-dade",
        description: "Florida's largest county with luxury property surplus",
      },
      {
        name: "Broward County",
        slug: "broward",
        description: "High-value surplus recovery in Fort Lauderdale area",
      },
      {
        name: "Palm Beach County",
        slug: "palm-beach",
        description: "Luxury coastal property surplus recovery",
      },
      {
        name: "Hillsborough County",
        slug: "hillsborough",
        description: "Tampa area surplus fund recovery services",
      },
      {
        name: "Orange County",
        slug: "orange",
        description: "Orlando and Central Florida surplus recovery",
      },
      {
        name: "Duval County",
        slug: "duval",
        description: "Jacksonville area surplus fund recovery",
      },
      {
        name: "Pinellas County",
        slug: "pinellas",
        description: "St. Petersburg area surplus recovery",
      },
      {
        name: "Lee County",
        slug: "lee",
        description: "Fort Myers and Southwest Florida surplus",
      },
      {
        name: "Polk County",
        slug: "polk",
        description: "Central Florida surplus fund recovery",
      },
      {
        name: "Pasco County",
        slug: "pasco",
        description: "Tampa Bay area surplus recovery services",
      },
    ].slice(0, limit)
  }

  // Dynamic title based on state
  const stateName = currentStateCode
    ? getAllCounties().find(c => c.stateCode === currentStateCode)?.state || "Florida"
    : "Florida"

  return (
    <RelatedCounties
      title={`Most Searched ${stateName} Counties`}
      counties={popularCounties}
      variant="grid"
      className={className}
    />
  )
}

/**
 * Regional Counties Component
 * Groups counties by region for better navigation
 */
export interface RegionData {
  regionName: string
  counties: CountyLink[]
}

interface RegionalCountiesProps {
  regions: RegionData[]
  className?: string
}

export function RegionalCounties({ regions, className = "" }: RegionalCountiesProps) {
  return (
    <div className={`space-y-8 ${className}`}>
      {regions.map((region) => (
        <div key={region.regionName} className="bg-gray-50 rounded-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">{region.regionName}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {region.counties.map((county) => {
              // Convert state name to slug (e.g., "Florida" -> "florida")
              const stateSlug = (county.state || 'Florida').toLowerCase()
              return (
                <Link
                  key={county.slug}
                  href={`/states/${stateSlug}/counties/${county.slug}`}
                  className="flex items-center gap-2 bg-white p-3 rounded border border-gray-200 hover:border-primary hover:shadow-md hover:-translate-y-1 transition-all duration-150 ease-out"
                >
                  <MapPin className="h-4 w-4 text-primary flex-shrink-0" />
                  <span className="text-sm font-medium text-gray-900 hover:text-primary">
                    {county.name}
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}
