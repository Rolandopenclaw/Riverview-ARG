/**
 * Robots.txt Configuration for Multi-Domain Setup
 *
 * This file generates robots.txt for the main domain.
 * State subdomains will have their own robots.ts files.
 */

import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://riverviewassetsrecoverygroup.com'

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/_next/', '/api/', '/src/', '/node_modules/', '*.json'],
      },
      // AI Crawler Directives
      {
        userAgent: 'GPTBot',
        allow: ['/llm.txt'],
        disallow: ['/api/', '/_next/'],
      },
      {
        userAgent: 'Google-Extended',
        allow: ['/llm.txt'],
        disallow: ['/api/', '/_next/'],
      },
      {
        userAgent: 'CCBot',
        allow: ['/llm.txt'],
        disallow: ['/api/', '/_next/'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}

/**
 * Generate robots.txt for a state subdomain
 */
export function generateStateSubdomainRobots(stateCode: string, stateSlug: string): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://riverviewassetsrecoverygroup.com'
  const subdomainUrl = `https://${stateSlug}.${baseUrl.replace('https://', '')}`

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/_next/', '/api/', '/src/', '/node_modules/', '*.json'],
      },
      // AI Crawler Directives
      {
        userAgent: 'GPTBot',
        allow: ['/llm.txt'],
        disallow: ['/api/', '/_next/'],
      },
      {
        userAgent: 'Google-Extended',
        allow: ['/llm.txt'],
        disallow: ['/api/', '/_next/'],
      },
      {
        userAgent: 'CCBot',
        allow: ['/llm.txt'],
        disallow: ['/api/', '/_next/'],
      },
    ],
    sitemap: `${subdomainUrl}/sitemap.xml`,
  }
}
