import { Metadata } from "next"
import { generateSEO } from "@/lib/seo"
import { generateHreflangTags, hreflangToMetadata } from "@/lib/hreflang"
import { CountyPageWithSidebar } from "@/components/county"
import { CountyPageContent } from "@/components/county/CountyPageContent"
import { CountyData } from "@/lib/counties-data"

interface CountyPageTemplateProps {
  county: CountyData
  baseUrl: string
  statePath?: string // For multi-state routing (e.g., "/fl" for Florida subdomain)
}

/**
 * Generates metadata for a county page
 */
export function generateCountyMetadata(
  county: CountyData,
  baseUrl: string,
  statePath?: string
): Metadata {
  const currentPath = statePath
    ? `${statePath}/counties/${county.slug}`
    : `/counties/${county.slug}`

  const keywords = [
    `${county.name} surplus funds`,
    `${county.majorCities[0]} surplus recovery`,
    `${county.name} tax deed surplus`,
    `foreclosure surplus ${county.name}`,
    `surplus funds recovery ${county.majorCities[0]} ${county.stateCode}`,
    `${county.name} courthouse surplus`,
    ...county.majorCities.slice(0, 3).map(city => `${city} surplus funds`)
  ]

  const seoMetadata = generateSEO({
    title: `Recover Surplus Funds in ${county.name}, ${county.stateCode} - Expert Recovery Services`,
    description: `Professional surplus funds recovery in ${county.name}, ${county.state}. Expert assistance with tax deed sales, foreclosure surplus, and county-specific procedures. Free consultation available.`,
    path: currentPath,
    keywords
  })

  // Feature #13: Use dynamic OG images from opengraph-image.tsx
  // Next.js will use the opengraph-image.tsx file in the same directory
  const { openGraph, twitter, ...restSeoMetadata } = seoMetadata

  return {
    ...restSeoMetadata,
    // Explicitly point to dynamic OG image routes
    openGraph: {
      ...openGraph,
      images: [
        {
          url: `${baseUrl}${currentPath}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: `${county.name}, ${county.stateCode} - Surplus Funds Recovery`,
        },
      ],
    },
    twitter: {
      ...twitter,
      images: [`${baseUrl}${currentPath}/twitter-image`],
    },
    alternates: {
      canonical: `${baseUrl}${currentPath}`,
      ...hreflangToMetadata(generateHreflangTags(currentPath, county.stateCode.toLowerCase())).languages,
    },
  }
}

/**
 * County Page Template Component
 *
 * This is a reusable template that generates a complete county page
 * with sidebar including recently viewed counties.
 */
export function CountyPageTemplate({ county, statePath, baseUrl }: CountyPageTemplateProps) {
  return (
    <CountyPageWithSidebar county={county}>
      <CountyPageContent county={county} statePath={statePath} baseUrl={baseUrl} />
    </CountyPageWithSidebar>
  )
}
