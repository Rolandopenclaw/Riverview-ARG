/**
 * Dynamic Sitemap Generation for Multi-Domain Setup
 *
 * Feature #11: Updated to dynamically include ALL counties from database
 * - Fetches counties from PostgreSQL database
 * - Includes all 12 target states: FL, TX, GA, AL, NC, TN, CA, CO, LA, VA, SC, MS
 * - Replaces static county list with dynamic database queries
 *
 * This file generates sitemaps for:
 * 1. Main domain (riverviewassetsrecoverygroup.com)
 * 2. State subdomains (florida.*, texas.*, etc.)
 *
 * Next.js 14 automatically looks for this file at the app root level
 */

import { MetadataRoute } from 'next'
import { getSupportedStateCodes, STATE_METADATA } from '@/lib/subdomain'
import { getAllCounties } from '@/lib/counties-db'
import { getAllBlogPosts } from '@/lib/blog'
import { getAllCities } from '@/lib/cities'

// Define all site paths
const MAIN_DOMAIN_PATHS = [
  { path: '', priority: 1.0, changeFreq: 'weekly' },
  { path: '/about', priority: 0.8, changeFreq: 'monthly' },
  { path: '/contact', priority: 0.8, changeFreq: 'monthly' },
  { path: '/how-it-works', priority: 0.8, changeFreq: 'monthly' },
  { path: '/faq', priority: 0.8, changeFreq: 'monthly' },
  { path: '/eligibility-checker', priority: 0.8, changeFreq: 'monthly' },
  { path: '/services', priority: 0.9, changeFreq: 'monthly' },
  { path: '/services/surplus-recovery', priority: 0.9, changeFreq: 'monthly' },
  { path: '/services/tax-deed-surplus', priority: 0.9, changeFreq: 'monthly' },
  { path: '/services/foreclosure-surplus', priority: 0.9, changeFreq: 'monthly' },
  { path: '/counties', priority: 0.9, changeFreq: 'monthly' },
  { path: '/blog', priority: 0.7, changeFreq: 'weekly' },
  { path: '/privacy', priority: 0.3, changeFreq: 'yearly' },
  { path: '/terms', priority: 0.3, changeFreq: 'yearly' },
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://riverviewassetsrecoverygroup.com'
  const lastModified = new Date()
  const sitemapEntries: MetadataRoute.Sitemap = []

  // 1. Main domain URLs
  for (const route of MAIN_DOMAIN_PATHS) {
    sitemapEntries.push({
      url: `${baseUrl}${route.path}`,
      lastModified,
      changeFrequency: route.changeFreq as 'daily' | 'weekly' | 'monthly' | 'yearly' | 'always' | 'never',
      priority: route.priority,
    })
  }

  // 2. Feature #11: Dynamically fetch ALL counties from database
  // This includes all 12 target states: FL, TX, GA, AL, NC, TN, CA, CO, LA, VA, SC, MS
  try {
    const allCounties = await getAllCounties()

    // Add county pages to sitemap
    // URL structure: /states/{stateSlug}/counties/{countySlug}
    for (const county of allCounties) {
      const stateSlug = STATE_METADATA[county.stateCode]?.slug || county.stateCode.toLowerCase()
      sitemapEntries.push({
        url: `${baseUrl}/states/${stateSlug}/counties/${county.slug}`,
        lastModified,
        changeFrequency: 'monthly',
        priority: 0.9,
      })
    }

    console.log(`[Sitemap] Added ${allCounties.length} counties from database`)
  } catch (error) {
    console.error('[Sitemap] Error fetching counties from database:', error)
    // Fallback: continue with main domain URLs only
  }

  // 3. Feature #14: Dynamically fetch all published blog posts
  try {
    const blogPosts = getAllBlogPosts()

    // Add published blog post URLs to sitemap
    for (const post of blogPosts) {
      if (post.published) {
        const publishDate = new Date(post.publishDate)
        sitemapEntries.push({
          url: `${baseUrl}/blog/${post.slug}`,
          lastModified: publishDate,
          changeFrequency: 'monthly',
          priority: 0.7,
        })
      }
    }

    console.log(`[Sitemap] Added ${blogPosts.filter(p => p.published).length} published blog posts`)
  } catch (error) {
    console.error('[Sitemap] Error fetching blog posts:', error)
    // Fallback: continue with other URLs only
  }

  // 4. Feature #22: Add all city landing pages to sitemap
  try {
    const allCities = getAllCities()

    // Add city pages to sitemap
    for (const city of allCities) {
      sitemapEntries.push({
        url: `${baseUrl}/cities/${city.slug}`,
        lastModified,
        changeFrequency: 'monthly',
        priority: 0.9,
      })
    }

    console.log(`[Sitemap] Added ${allCities.length} city landing pages`)
  } catch (error) {
    console.error('[Sitemap] Error fetching cities:', error)
    // Fallback: continue with other URLs only
  }

  return sitemapEntries
}

/**
 * Generate sitemap for a specific state subdomain
 *
 * This function is called by state-specific sitemap.ts files
 * located in each state's app directory (e.g., app/tx/sitemap.ts)
 */
export function generateStateSubdomainSitemap(stateCode: string): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://riverviewassetsrecoverygroup.com'
  const stateMetadata = STATE_METADATA[stateCode]

  if (!stateMetadata) {
    return []
  }

  const subdomainUrl = `https://${stateMetadata.slug}.${baseUrl.replace('https://', '')}`
  const lastModified = new Date()
  const sitemapEntries: MetadataRoute.Sitemap = []

  // State homepage
  sitemapEntries.push({
    url: subdomainUrl,
    lastModified,
    changeFrequency: 'weekly',
    priority: 1.0,
  })

  // State-specific pages
  const statePaths = [
    { path: '/about', priority: 0.8 },
    { path: '/contact', priority: 0.8 },
    { path: '/how-it-works', priority: 0.8 },
    { path: '/faq', priority: 0.8 },
    { path: '/services', priority: 0.9 },
    { path: '/counties', priority: 0.9 },
  ]

  for (const route of statePaths) {
    sitemapEntries.push({
      url: `${subdomainUrl}${route.path}`,
      lastModified,
      changeFrequency: 'monthly',
      priority: route.priority,
    })
  }

  return sitemapEntries
}

/**
 * Get all state subdomain sitemap URLs for the sitemap index
 */
export function getStateSubdomainSitemapUrls(): string[] {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://riverviewassetsrecoverygroup.com'
  const stateCodes = getSupportedStateCodes()
  const sitemapUrls: string[] = []

  for (const stateCode of stateCodes) {
    const stateMetadata = STATE_METADATA[stateCode]
    if (stateMetadata) {
      const sitemapUrl = `https://${stateMetadata.slug}.${baseUrl.replace('https://', '')}/sitemap.xml`
      sitemapUrls.push(sitemapUrl)
    }
  }

  return sitemapUrls
}
