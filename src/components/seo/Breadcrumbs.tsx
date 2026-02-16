/**
 * Breadcrumbs Component for SEO and Navigation
 *
 * Provides structured navigation hierarchy for:
 * - Better user experience and navigation
 * - SEO benefits through clear site structure
 * - LLM and search engine understanding of page hierarchy
 * - Schema.org BreadcrumbList markup
 */

import Link from "next/link"
import { ChevronRight } from "lucide-react"

export interface BreadcrumbItem {
  name: string
  href: string
  current?: boolean
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[]
  className?: string
}

/**
 * Generate Schema.org BreadcrumbList markup
 */
function generateBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.href,
    })),
  }
}

export function Breadcrumbs({ items, className = "" }: BreadcrumbsProps) {
  const breadcrumbSchema = generateBreadcrumbSchema(items)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <nav aria-label="Breadcrumb" className={`py-5 sm:py-6 ${className}`}>
        {/* Desktop: Full breadcrumb */}
        <ol className="hidden md:flex items-center gap-2 text-sm">
          {items.map((item, index) => (
            <li key={index} className="flex items-center">
              {index > 0 && (
                <ChevronRight className="h-4 w-4 text-gray-400 mx-2" aria-hidden="true" />
              )}

              {item.current ? (
                <span className="text-gray-600 font-medium min-h-[44px] min-w-[44px] inline-flex items-center justify-center px-2" aria-current="page">
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="text-[#001A33] hover:text-[#001A33] hover:font-semibold active:text-blue-600 active:scale-95 font-medium transition-colors duration-200 min-h-[44px] min-w-[44px] inline-flex items-center justify-center px-2 py-1"
                >
                  {item.name}
                </Link>
              )}
            </li>
          ))}
        </ol>

        {/* Mobile: Simplified breadcrumb (Home > ... > Current) */}
        <ol className="flex md:hidden items-center gap-2 text-sm">
          {/* First item: Home */}
          <li className="flex items-center">
            <Link
              href={items[0].href}
              className="text-[#001A33] hover:text-[#001A33] hover:font-semibold font-medium transition-colors duration-200 min-h-[44px] min-w-[44px] inline-flex items-center justify-center px-2 py-1"
            >
              {items[0].name}
            </Link>
          </li>

          {/* Ellipsis for middle items */}
          <li className="flex items-center">
            <ChevronRight className="h-4 w-4 text-gray-400 mx-2" aria-hidden="true" />
            <span className="text-gray-600 font-medium">...</span>
          </li>

          {/* Last item: Current page */}
          <li className="flex items-center">
            <ChevronRight className="h-4 w-4 text-gray-400 mx-2" aria-hidden="true" />
            <span className="text-gray-600 font-medium min-h-[44px] min-w-[44px] inline-flex items-center justify-center px-2" aria-current="page">
              {items[items.length - 1].name}
            </span>
          </li>
        </ol>
      </nav>
    </>
  )
}

/**
 * Helper to generate breadcrumbs for county pages
 * Note: stateName parameter kept for future use with multi-state support
 */
export function generateCountyBreadcrumbs(
  countyName: string,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  stateName?: string
): BreadcrumbItem[] {
  return [
    { name: "Home", href: "/" },
    { name: "Counties", href: "/counties" },
    { name: `${countyName} County`, href: `/counties/${countyName.toLowerCase().replace(/\s+/g, "-")}`, current: true },
  ]
}

/**
 * Helper to generate breadcrumbs for state pages
 */
export function generateStateBreadcrumbs(stateName: string, stateSlug?: string): BreadcrumbItem[] {
  return [
    { name: "Home", href: "/" },
    { name: "States", href: "/states" },
    { name: stateName, href: `/states/${stateSlug || stateName.toLowerCase()}`, current: true },
  ]
}

/**
 * Helper to generate breadcrumbs for service pages
 */
export function generateServiceBreadcrumbs(serviceName: string): BreadcrumbItem[] {
  return [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: serviceName, href: `/services/${serviceName.toLowerCase().replace(/\s+/g, "-")}`, current: true },
  ]
}
