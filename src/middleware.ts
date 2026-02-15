import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

/**
 * Multi-Tenant Subdomain Routing Middleware
 *
 * This middleware handles subdomain-based routing for different states:
 * - florida.riverviewassetsrecoverygroup.com → Florida content
 * - texas.riverviewassetsrecoverygroup.com → Texas content
 * - georgia.riverviewassetsrecoverygroup.com → Georgia content
 * - etc.
 *
 * Also handles www redirects and canonical URL management
 */

// Parse supported states from environment variable
// Format: "fl:florida,tx:texas,ga:georgia,..."
const SUPPORTED_STATES_ENV = process.env.NEXT_PUBLIC_SUPPORTED_STATES || ''

const STATE_SUBDOMAINS: Record<string, string> = SUPPORTED_STATES_ENV
  .split(',')
  .filter(Boolean)
  .reduce((acc, pair) => {
    const [code, subdomain] = pair.split(':')
    if (code && subdomain) {
      acc[subdomain.trim()] = code.trim()
    }
    return acc
  }, {} as Record<string, string>)

// Fallback to hardcoded states if env var not set
if (Object.keys(STATE_SUBDOMAINS).length === 0) {
  Object.assign(STATE_SUBDOMAINS, {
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
  })
}

// Main domain configuration
const MAIN_DOMAIN = process.env.NEXT_PUBLIC_MAIN_DOMAIN || 'riverviewassetsrecoverygroup.com'
const WWW_DOMAIN = `www.${MAIN_DOMAIN}`

// Enable/disable subdomain routing via environment
const ENABLE_SUBDOMAIN_ROUTING = process.env.NEXT_PUBLIC_ENABLE_SUBDOMAIN_ROUTING !== 'false'

/**
 * Extract subdomain from hostname
 */
function getSubdomain(hostname: string): string | null {
  // Remove port if present
  const hostWithoutPort = hostname.split(':')[0]

  // Check if hostname matches main domain
  if (hostWithoutPort === MAIN_DOMAIN || hostWithoutPort === WWW_DOMAIN) {
    return null
  }

  // Extract subdomain
  const parts = hostWithoutPort.split('.')
  if (parts.length >= 2) {
    const potentialSubdomain = parts[0]

    // Check if it's a known state subdomain
    if (potentialSubdomain in STATE_SUBDOMAINS) {
      return potentialSubdomain
    }

    // Check for www subdomain
    if (potentialSubdomain === 'www') {
      return 'www'
    }
  }

  return null
}

/**
 * Middleware main handler
 */
export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone()
  const hostname = request.headers.get('host') || ''
  const pathname = url.pathname

  // NEW URL STRUCTURE: Support /states/[state]/counties/[county] paths
  // Rewrite internally to old /counties/[county] structure
  // This allows gradual migration without duplicating files
  const stateCountiesMatch = pathname.match(/^\/states\/([^\/]+)\/counties\/(.+)$/)
  if (stateCountiesMatch) {
    const [, stateSlug, countySlug] = stateCountiesMatch

    // Only rewrite for known states
    if (Object.values(STATE_SUBDOMAINS).includes(stateSlug)) {
      const oldPathUrl = request.nextUrl.clone()
      oldPathUrl.pathname = `/counties/${countySlug}`

      // Return rewrite with canonical header pointing to new URL
      const response = NextResponse.rewrite(oldPathUrl)
      response.headers.set(
        'x-canonical-url',
        `https://${hostname}${pathname}`
      )
      return response
    }
  }

  // If subdomain routing is disabled, just continue
  if (!ENABLE_SUBDOMAIN_ROUTING) {
    return NextResponse.next()
  }

  // Get subdomain
  const subdomain = getSubdomain(hostname)

  // Handle www redirect to main domain (for SEO)
  if (subdomain === 'www') {
    const wwwUrl = request.nextUrl.clone()
    wwwUrl.protocol = request.headers.get('x-forwarded-proto') || 'https'
    wwwUrl.hostname = MAIN_DOMAIN
    return NextResponse.redirect(wwwUrl, 301)
  }

  // Handle state subdomain routing
  if (subdomain && subdomain in STATE_SUBDOMAINS) {
    // Rewrite to state-specific pages using state slug (not code)
    // For example: texas.riverviewassetsrecoverygroup.com/counties/harris
    // becomes: riverviewassetsrecoverygroup.com/states/texas/counties/harris

    // Check if the URL is already a state path
    if (url.pathname.startsWith(`/states/${subdomain}`)) {
      // URL is already correct, just continue
      return NextResponse.rewrite(url)
    }

    // Rewrite to include state slug in path
    const stateUrl = request.nextUrl.clone()
    stateUrl.pathname = `/states/${subdomain}${url.pathname}`

    // Add canonical URL header for SEO
    const response = NextResponse.rewrite(stateUrl)

    // Set canonical URL header
    response.headers.set(
      'x-canonical-url',
      `https://${subdomain}.${MAIN_DOMAIN}${url.pathname}`
    )

    return response
  }

  // No subdomain or unknown subdomain - serve main site
  return NextResponse.next()
}

/**
 * Configure which paths the middleware should run on
 */
export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder files
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
