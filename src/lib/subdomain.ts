/**
 * Subdomain and State Management Utilities
 *
 * Helper functions for managing multi-tenant subdomain routing,
 * state codes, and canonical URLs
 */

// Parse supported states from environment variable
export function parseSupportedStates(): Record<string, string> {
  const envVar = process.env.NEXT_PUBLIC_SUPPORTED_STATES || ''

  const states: Record<string, string> = envVar
    .split(',')
    .filter(Boolean)
    .reduce((acc, pair) => {
      const [code, subdomain] = pair.split(':')
      if (code && subdomain) {
        acc[subdomain.trim()] = code.trim()
      }
      return acc
    }, {} as Record<string, string>)

  // Fallback to default states if env var not set
  if (Object.keys(states).length === 0) {
    return {
      'florida': 'fl',
      'texas': 'tx',
      'georgia': 'ga',
      'alabama': 'al',
      'north-carolina': 'nc',
      'south-carolina': 'sc',
      'tennessee': 'tn',
      'louisiana': 'la',
      'virginia': 'va',
      'ohio': 'oh',
      'california': 'ca',
      'colorado': 'co',
    }
  }

  return states
}

/**
 * Get state code from subdomain
 */
export function getStateCodeFromSubdomain(subdomain: string): string | null {
  const states = parseSupportedStates()
  return states[subdomain] || null
}

/**
 * Get subdomain from state code (reverse lookup)
 */
export function getSubdomainFromStateCode(stateCode: string): string | null {
  const states = parseSupportedStates()
  for (const [subdomain, code] of Object.entries(states)) {
    if (code === stateCode) {
      return subdomain
    }
  }
  return null
}

/**
 * Get canonical URL for a state subdomain
 */
export function getCanonicalURL(
  subdomain: string,
  path: string,
  mainDomain?: string
): string {
  const domain = mainDomain || process.env.NEXT_PUBLIC_MAIN_DOMAIN || 'riverviewassetsrecoverygroup.com'
  const cleanPath = path.startsWith('/') ? path : `/${path}`
  return `https://${subdomain}.${domain}${cleanPath}`
}

/**
 * Get canonical URL for main domain
 */
export function getMainDomainCanonicalURL(path: string, mainDomain?: string): string {
  const domain = mainDomain || process.env.NEXT_PUBLIC_MAIN_DOMAIN || 'riverviewassetsrecoverygroup.com'
  const cleanPath = path.startsWith('/') ? path : `/${path}`
  return `https://${domain}${cleanPath}`
}

/**
 * Check if a hostname is a state subdomain
 */
export function isStateSubdomain(hostname: string): boolean {
  const states = parseSupportedStates()
  const subdomain = hostname.split('.')[0]
  return subdomain in states
}

/**
 * Get all supported state subdomains
 */
export function getSupportedSubdomains(): string[] {
  const states = parseSupportedStates()
  return Object.keys(states)
}

/**
 * Get all supported state codes
 */
export function getSupportedStateCodes(): string[] {
  const states = parseSupportedStates()
  return Object.values(states)
}

/**
 * State metadata for SEO and display purposes
 */
export const STATE_METADATA: Record<string, {
  name: string
  abbreviation: string
  slug: string
  countiesCount?: number
}> = {
  fl: { name: 'Florida', abbreviation: 'FL', slug: 'florida', countiesCount: 67 },
  tx: { name: 'Texas', abbreviation: 'TX', slug: 'texas', countiesCount: 254 },
  ga: { name: 'Georgia', abbreviation: 'GA', slug: 'georgia', countiesCount: 159 },
  al: { name: 'Alabama', abbreviation: 'AL', slug: 'alabama', countiesCount: 67 },
  nc: { name: 'North Carolina', abbreviation: 'NC', slug: 'north-carolina', countiesCount: 100 },
  sc: { name: 'South Carolina', abbreviation: 'SC', slug: 'south-carolina', countiesCount: 46 },
  tn: { name: 'Tennessee', abbreviation: 'TN', slug: 'tennessee', countiesCount: 95 },
  la: { name: 'Louisiana', abbreviation: 'LA', slug: 'louisiana', countiesCount: 64 }, // Parishes
  va: { name: 'Virginia', abbreviation: 'VA', slug: 'virginia', countiesCount: 133 }, // Includes independent cities
  oh: { name: 'Ohio', abbreviation: 'OH', slug: 'ohio', countiesCount: 88 },
  ca: { name: 'California', abbreviation: 'CA', slug: 'california', countiesCount: 58 },
  co: { name: 'Colorado', abbreviation: 'CO', slug: 'colorado', countiesCount: 64 },
}

/**
 * Get state metadata by code
 */
export function getStateMetadata(stateCode: string) {
  return STATE_METADATA[stateCode] || null
}
