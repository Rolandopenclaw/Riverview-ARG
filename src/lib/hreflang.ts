/**
 * Hreflang Tag Management for Multi-Domain Setup
 *
 * Generates proper hreflang tags for:
 * - Main domain (x-default)
 * - State subdomains (en-US regional)
 * - Future language support (es, fr, etc.)
 */

import { STATE_METADATA, getSupportedSubdomains } from './subdomain'

export interface HreflangTag {
  lang: string
  url: string
}

/**
 * Generate hreflang tags for a specific page across all domains
 *
 * @param currentPath - The current page path (e.g., '/counties/miami-dade')
 * @returns Array of hreflang tags
 */
export function generateHreflangTags(
  currentPath: string,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  currentStateCode?: string
): HreflangTag[] {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://riverviewassetsrecoverygroup.com'
  const cleanPath = currentPath.startsWith('/') ? currentPath : `/${currentPath}`
  const tags: HreflangTag[] = []

  // 1. x-default (main domain - English)
  tags.push({
    lang: 'x-default',
    url: `${baseUrl}${cleanPath}`,
  })

  // 2. Main domain en-US
  tags.push({
    lang: 'en-US',
    url: `${baseUrl}${cleanPath}`,
  })

  // 3. All state subdomain variants (regional English)
  const supportedSubdomains = getSupportedSubdomains()

  for (const subdomain of supportedSubdomains) {
    const stateUrl = `https://${subdomain}.${baseUrl.replace('https://', '')}${cleanPath}`
    tags.push({
      lang: 'en-US',
      url: stateUrl,
    })
  }

  // 4. Future: Add language variants when available
  // Example for Spanish:
  // tags.push({
  //   lang: 'es',
  //   url: `${baseUrl}/es${cleanPath}`,
  // })

  return tags
}

/**
 * Generate hreflang tags specifically for state subdomains
 *
 * This is useful when you want to limit hreflang to only state variations
 * rather than including all possible permutations
 */
export function generateStateHreflangTags(
  currentPath: string,
  currentStateCode: string
): HreflangTag[] {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://riverviewassetsrecoverygroup.com'
  const cleanPath = currentPath.startsWith('/') ? currentPath : `/${currentPath}`
  const tags: HreflangTag[] = []

  // 1. x-default points to main domain
  tags.push({
    lang: 'x-default',
    url: `${baseUrl}${cleanPath}`,
  })

  // 2. Main domain en-US
  tags.push({
    lang: 'en',
    url: `${baseUrl}${cleanPath}`,
  })

  // 3. Current state subdomain
  const currentStateMetadata = STATE_METADATA[currentStateCode]
  if (currentStateMetadata) {
    const stateUrl = `https://${currentStateMetadata.slug}.${baseUrl.replace('https://', '')}${cleanPath}`
    tags.push({
      lang: 'en',
      url: stateUrl,
    })
  }

  return tags
}

/**
 * Convert hreflang tags to Next.js metadata format
 */
export function hreflangToMetadata(tags: HreflangTag[]) {
  const languages: Record<string, string> = {}

  for (const tag of tags) {
    languages[tag.lang] = tag.url
  }

  return {
    languages: {
      'x-default': languages['x-default'],
      'en': languages['en'] || languages['en-US'],
      'en-US': languages['en-US'],
    },
  }
}

/**
 * Generate alternate link tags for manual insertion
 * Use this if you need to manually insert hreflang tags
 */
export function generateAlternateLinkTags(
  currentPath: string,
  currentStateCode?: string
): string[] {
  const tags = generateHreflangTags(currentPath, currentStateCode)

  return tags.map(tag =>
    `<link rel="alternate" hreflang="${tag.lang}" href="${tag.url}" />`
  )
}

/**
 * Get the canonical URL for the current context
 * Used to ensure hreflang points to the correct canonical version
 */
export function getCanonicalForHreflang(
  path: string,
  stateCode?: string
): string {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://riverviewassetsrecoverygroup.com'
  const cleanPath = path.startsWith('/') ? path : `/${path}`

  if (stateCode) {
    const stateMetadata = STATE_METADATA[stateCode]
    if (stateMetadata) {
      return `https://${stateMetadata.slug}.${baseUrl.replace('https://', '')}${cleanPath}`
    }
  }

  return `${baseUrl}${cleanPath}`
}

/**
 * Validate hreflang configuration
 * Checks for common issues like:
 * - Self-referencing hreflang
 * - Missing x-default
 * - URL format issues
 */
export function validateHreflangTags(tags: HreflangTag[]): {
  valid: boolean
  errors: string[]
  warnings: string[]
} {
  const errors: string[] = []
  const warnings: string[] = []

  // Check for x-default
  const hasDefault = tags.some(tag => tag.lang === 'x-default')
  if (!hasDefault) {
    warnings.push('Missing x-default hreflang tag (recommended)')
  }

  // Check URL format
  for (const tag of tags) {
    try {
      new URL(tag.url)
    } catch {
      errors.push(`Invalid URL for ${tag.lang}: ${tag.url}`)
    }
  }

  // Check for duplicate lang codes
  const langCodes = tags.map(tag => tag.lang)
  const duplicates = langCodes.filter((item, index) => langCodes.indexOf(item) !== index)
  if (duplicates.length > 0) {
    const uniqueDuplicates = Array.from(new Set(duplicates))
    errors.push(`Duplicate hreflang codes: ${uniqueDuplicates.join(', ')}`)
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  }
}
