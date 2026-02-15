import { Metadata } from "next"
import { CountyPageTemplate, generateCountyMetadata } from "@/components/county"
import { getAllCounties } from "@/lib/counties-data"
import { getStateBySlug } from "@/lib/states-data"
import { notFound } from "next/navigation"

interface StateCountyPageProps {
  params: {
    slug: string
    countySlug: string
  }
}

/**
 * Generate static params for all county pages
 * This creates static HTML files at build time for better performance
 */
export async function generateStaticParams() {
  const counties = getAllCounties()
  return counties.map((county) => ({
    slug: county.stateCode.toLowerCase(),
    countySlug: county.slug,
  }))
}

/**
 * Generate metadata for each county page
 * Includes dynamic title, description, and OpenGraph data
 */
export async function generateMetadata({ params }: StateCountyPageProps): Promise<Metadata> {
  const { countySlug } = await Promise.resolve(params)
  const allCounties = getAllCounties()
  const county = allCounties.find(c => c.slug === countySlug)

  if (!county) {
    return {
      title: "County Not Found",
    }
  }

  return generateCountyMetadata(county, "https://riverviewassetsrecoverygroup.com")
}

/**
 * Dynamic county page for /states/[state]/counties/[county] structure
 *
 * This route replaces the old /counties/[county] structure with a state-based hierarchy.
 * It validates that the county belongs to the specified state before rendering.
 */
export default async function StateCountyPage({ params }: StateCountyPageProps) {
  const { slug, countySlug } = await Promise.resolve(params)

  // Get all counties and find the matching one
  const allCounties = getAllCounties()
  const county = allCounties.find(c => c.slug === countySlug)

  // Validate county exists
  if (!county) {
    notFound()
  }

  // Get state from slug to get proper state code
  // This prevents /states/texas/counties/broward (wrong state for county)
  const state = getStateBySlug(slug)
  if (!state) {
    notFound()
  }

  // Validate county belongs to the specified state
  if (county.stateCode !== state.abbreviation) {
    notFound()
  }

  // Render the county page template
  return (
    <CountyPageTemplate
      county={county}
      baseUrl="https://riverviewassetsrecoverygroup.com"
    />
  )
}
