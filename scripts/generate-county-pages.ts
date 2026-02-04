#!/usr/bin/env tsx
/**
 * County Page Generator
 *
 * This script generates county pages for all states using the CountyPageTemplate.
 * It creates TypeScript files in src/app/counties/[slug]/page.tsx
 *
 * Usage: npx tsx scripts/generate-county-pages.ts
 */

import { writeFileSync, mkdirSync } from 'fs'
import { join } from 'path'
import {
  getAllCounties,
  getCountiesByState,
  type CountyData
} from '../src/lib/counties-data'

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://riverviewassetsrecoverygroup.com"

/**
 * Generates the content of a county page
 */
function generateCountyPageContent(county: CountyData): string {
  return `import { Metadata } from "next"
import { CountyPageTemplate, generateCountyMetadata } from "@/components/county"
import { getAllCounties } from "@/lib/counties-data"

// Get county data
const allCounties = getAllCounties()
const county = allCounties.find(c => c.id === "${county.id}")!

export const metadata: Metadata = generateCountyMetadata(county, "${baseUrl}")

export default function ${county.name.replace(/[^a-zA-Z]/g, '')}Page() {
  return (
    <CountyPageTemplate
      county={county}
      baseUrl="${baseUrl}"
    />
  )
}
`
}

/**
 * Generates a county page file
 */
function generateCountyPage(county: CountyData, baseDir: string) {
  const countyDir = join(baseDir, county.slug)
  const pageFile = join(countyDir, 'page.tsx')

  // Create directory if it doesn't exist
  mkdirSync(countyDir, { recursive: true })

  // Generate page content
  const content = generateCountyPageContent(county)

  // Write file
  writeFileSync(pageFile, content, 'utf-8')

  console.log(`✓ Generated: ${pageFile}`)
}

/**
 * Main execution
 */
function main() {
  console.log('🚀 Starting County Page Generation...\n')

  // Use __dirname to get the script's directory, then navigate to project root
  const scriptDir = __dirname
  const projectRoot = join(scriptDir, '..')
  const baseDir = join(projectRoot, 'src', 'app', 'counties')

  // Get all counties
  const allCounties = getAllCounties()
  console.log(`📊 Found ${allCounties.length} counties in database\n`)

  // Group by state - all 12 states
  const states = ['FL', 'TX', 'GA', 'AL', 'NC', 'TN', 'CA', 'CO', 'LA', 'VA', 'SC', 'OH']

  for (const stateCode of states) {
    const stateCounties = getCountiesByState(stateCode)
    if (stateCounties.length === 0) continue

    console.log(`\n📍 Processing ${stateCode} (${stateCounties.length} counties):`)

    for (const county of stateCounties) {
      try {
        generateCountyPage(county, baseDir)
      } catch (error) {
        console.error(`✗ Error generating ${county.name}:`, error)
      }
    }
  }

  console.log('\n✅ County page generation complete!')
  console.log(`📁 Generated ${allCounties.length} county pages in: ${baseDir}`)
}

// Run if executed directly
if (require.main === module) {
  main()
}

export { main }
