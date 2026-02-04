/**
 * Subdomain SEO Utilities
 *
 * Helpers for generating canonical URLs, hreflang tags,
 * and other SEO elements for multi-tenant subdomain setup
 */

import { Metadata } from 'next'
import { getCanonicalURL, getMainDomainCanonicalURL, getStateMetadata } from './subdomain'

/**
 * Generate metadata for a state subdomain page
 */
export function generateStateSubdomainMetadata(options: {
  stateCode: string
  path: string
  title: string
  description: string
  ogImage?: string
}): Metadata {
  const { stateCode, path, title, description, ogImage } = options
  const stateMetadata = getStateMetadata(stateCode)
  const mainDomain = process.env.NEXT_PUBLIC_MAIN_DOMAIN || 'riverviewassetsrecoverygroup.com'
  const subdomain = stateMetadata?.slug || stateCode

  const canonicalUrl = getCanonicalURL(subdomain, path, mainDomain)

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: 'Riverview Assets Recovery',
      locale: 'en_US',
      type: 'website',
      images: ogImage ? [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        }
      ] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ogImage ? [ogImage] : [],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  }
}

/**
 * Generate metadata for main domain pages
 */
export function generateMainDomainMetadata(options: {
  path: string
  title: string
  description: string
  ogImage?: string
}): Metadata {
  const { path, title, description, ogImage } = options
  const mainDomain = process.env.NEXT_PUBLIC_MAIN_DOMAIN || 'riverviewassetsrecoverygroup.com'

  const canonicalUrl = getMainDomainCanonicalURL(path, mainDomain)

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: 'Riverview Assets Recovery',
      locale: 'en_US',
      type: 'website',
      images: ogImage ? [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        }
      ] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ogImage ? [ogImage] : [],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  }
}

/**
 * Generate hreflang tags for state subdomains
 * Useful if you have similar content across different states
 */
export function generateHreflangTags(
  currentStateCode: string,
  currentPath: string
): Array<{ lang: string; url: string }> {
  const mainDomain = process.env.NEXT_PUBLIC_MAIN_DOMAIN || 'riverviewassetsrecoverygroup.com'
  const tags: Array<{ lang: string; url: string }> = []

  // Add x-default (main domain)
  tags.push({
    lang: 'x-default',
    url: getMainDomainCanonicalURL(currentPath, mainDomain),
  })

  // Add en-US for current state subdomain
  const stateMetadata = getStateMetadata(currentStateCode)
  if (stateMetadata) {
    tags.push({
      lang: 'en-US',
      url: getCanonicalURL(stateMetadata.slug, currentPath, mainDomain),
    })
  }

  return tags
}

/**
 * Generate sitemap entries for state subdomains
 */
export interface SitemapEntry {
  url: string
  lastModified?: string | Date
  changeFrequency?: 'daily' | 'weekly' | 'monthly' | 'yearly'
  priority?: number
}

export function generateSubdomainSitemaps(
  paths: string[],
  stateCodes: string[]
): SitemapEntry[] {
  const mainDomain = process.env.NEXT_PUBLIC_MAIN_DOMAIN || 'riverviewassetsrecoverygroup.com'
  const entries: SitemapEntry[] = []

  // Main domain entries
  for (const path of paths) {
    entries.push({
      url: getMainDomainCanonicalURL(path, mainDomain),
      changeFrequency: 'weekly',
      priority: 1.0,
    })
  }

  // State subdomain entries
  for (const stateCode of stateCodes) {
    const stateMetadata = getStateMetadata(stateCode)
    if (!stateMetadata) continue

    for (const path of paths) {
      entries.push({
        url: getCanonicalURL(stateMetadata.slug, path, mainDomain),
        changeFrequency: 'weekly',
        priority: 0.8,
      })
    }
  }

  return entries
}
