# Multi-Domain SEO Architecture

## Overview

This document describes the comprehensive SEO architecture implemented for the multi-domain (multi-state subdomain) setup of the Riverview Assets Recovery website.

## Architecture Components

### 1. Dynamic Sitemap Generation

**File:** `src/app/sitemap.ts`

Next.js 14 automatically discovers and uses this file to generate sitemaps.

**Features:**
- Main domain sitemap with all pages
- Support for Florida county pages
- Priority-based routing (homepage = 1.0, services = 0.9, etc.)
- Change frequency optimization
- Helper function for state subdomain sitemaps

**Usage:**
```typescript
// Automatic - Next.js serves at /sitemap.xml
export default function sitemap(): MetadataRoute.Sitemap {
  // Returns array of { url, lastModified, changeFrequency, priority }
}

// Generate state-specific sitemap
export function generateStateSubdomainSitemap(stateCode: string): MetadataRoute.Sitemap {
  // Returns sitemap entries for a state subdomain
}
```

### 2. Robots.txt Configuration

**File:** `src/app/robots.ts`

Next.js 14 automatically discovers and serves this at `/robots.txt`.

**Features:**
- Main domain robots.txt configuration
- Blocks unnecessary paths (`/_next/`, `/api/`, etc.)
- Points to sitemap location
- Helper for state subdomain robots.txt

**Usage:**
```typescript
// Automatic - Next.js serves at /robots.txt
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/_next/', '/api/'] }],
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
```

### 3. Schema.org Structured Data

**File:** `src/lib/schema.ts`

Comprehensive schema generation for all entity types.

**Supported Schema Types:**

#### Organization Schema (Multi-Location)
```typescript
generateMultiLocationOrganizationSchema()
```
- Main organization with multiple branch locations
- Services offered (tax deed, foreclosure surplus recovery)
- Contact information and hours
- Founder and contact point details
- Area served (all supported states)

#### State-Specific LocalBusiness Schema
```typescript
generateStateLocalBusinessSchema(stateCode: string)
```
- LegalService type for each state
- Links to parent organization
- State-specific area served
- Geographic coordinates
- State-specific service catalog

#### County-Specific LocalBusiness Schema
```typescript
generateCountyLocalBusinessSchema(stateCode: string, countyName: string)
```
- County-level service details
- Links to parent organization
- County as area served

#### Service Schema
```typescript
generateServiceSchema(serviceName: string, description: string)
```
- Individual service descriptions
- Provider information
- Area served (500-mile radius)
- Price specification (contingency fee)

#### FAQ Schema
```typescript
generateFAQSchema(faqs: FAQItem[])
```
- Question-answer pairs
- Automatic JSON-LD formatting

#### HowTo Schema
```typescript
generateHowToSchema(name: string, description: string, steps: HowToStep[])
```
- Step-by-step process
- Tool requirements
- Ordered steps with positions

#### Courthouse/Government Office Schema
```typescript
generateCourthouseSchema(courthouseName, countyName, stateCode, address)
```
- Government office type
- Address and contact details
- Operating hours

### 4. StructuredData Component

**File:** `src/components/StructuredData.tsx`

React component for injecting JSON-LD into pages.

**Usage:**
```tsx
import StructuredData from '@/components/StructuredData'

<StructuredData data={schemaObject} />

// Or use helper components:
import { MainDomainStructuredData } from '@/components/StructuredData'

<MainDomainStructuredData />
```

### 5. Hreflang Tag Management

**File:** `src/lib/hreflang.ts`

Generates proper hreflang tags for regional content.

**Features:**
- `x-default` for main domain
- `en-US` for all variations
- State subdomain hreflang variants
- Language support ready for future expansion
- Validation utilities

**Usage:**
```typescript
import { generateHreflangTags, hreflangToMetadata } from '@/lib/hreflang'

// Generate tags for current page
const tags = generateHreflangTags('/counties/miami-dade', 'fl')

// Convert to Next.js metadata
const metadata = {
  alternates: {
    ...hreflangToMetadata(tags).languages,
  },
}
```

### 6. Canonical URL Metadata

**Files:**
- `src/lib/subdomain.ts` - Core utilities
- `src/lib/subdomain-seo.ts` - SEO helpers

**Features:**
- Main domain canonical URLs
- State subdomain canonical URLs
- SEO-friendly URL preservation
- Proper redirect handling (www → non-www)

**Usage:**
```typescript
import { getCanonicalURL, getMainDomainCanonicalURL } from '@/lib/subdomain'
import { generateStateSubdomainMetadata } from '@/lib/subdomain-seo'

// Main domain
const canonical = getMainDomainCanonicalURL('/about', mainDomain)

// State subdomain
const metadata = generateStateSubdomainMetadata({
  stateCode: 'fl',
  path: '/counties/miami-dade',
  title: 'Page Title',
  description: 'Page description',
})
```

## Implementation by Page Type

### Homepage (Main Domain)
```tsx
// src/app/page.tsx
import { MainDomainStructuredData } from '@/components/StructuredData'

export default function HomePage() {
  return (
    <>
      <MainDomainStructuredData />
      {/* page content */}
    </>
  )
}
```

### State Subdomain Homepage
```tsx
// src/app/[stateCode]/page.tsx (future)
import { StateSubdomainStructuredData } from '@/components/StructuredData'

export default function StateHomePage({ params }) {
  return (
    <>
      <StateSubdomainStructuredData stateCode={params.stateCode} />
      {/* page content */}
    </>
  )
}
```

### County Page
```tsx
// src/app/counties/[county]/page.tsx
import { generateCountyLocalBusinessSchema } from '@/lib/schema'
import { generateHreflangTags, hreflangToMetadata } from '@/lib/hreflang'

export const metadata = {
  // ... other metadata
  alternates: {
    ...hreflangToMetadata(generateHreflangTags(currentPath, 'fl')).languages,
  },
}

export default function CountyPage() {
  const schema = generateCountyLocalBusinessSchema('fl', 'Miami-Dade')
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      {/* page content */}
    </>
  )
}
```

## SEO Best Practices Implemented

### 1. Duplicate Content Prevention
- Canonical URLs specify the preferred version
- Hreflang tags indicate regional variations
- Self-referencing canonicals on each page

### 2. Crawlability
- robots.txt allows all important pages
- Sitemaps include all indexed URLs
- Proper internal linking structure

### 3. Rich Results
- FAQ schema for FAQ pages
- HowTo schema for process pages
- LocalBusiness schema for local SEO
- Organization schema for brand visibility

### 4. International/Regional Targeting
- Hreflang tags for regional content
- State-specific subdomains
- Area served in schema markup

### 5. Mobile-First Indexing
- Responsive design
- Mobile-friendly structured data
- Proper viewport configuration

## Testing and Validation

### Google Rich Results Test
1. Navigate to: https://search.google.com/test/rich-results
2. Enter your page URL
3. Verify all schema types are detected
4. Check for errors or warnings

### Google Search Console
1. Submit main domain sitemap: `https://domain.com/sitemap.xml`
2. Submit state subdomain sitemaps: `https://state.domain.com/sitemap.xml`
3. Monitor Coverage report for indexing issues
4. Check Enhancements report for schema errors

### Structured Data Testing Tool
1. Navigate to: https://validator.schema.org/
2. Test page URLs or code snippets
3. Verify no errors in structured data

### Sitemap Validation
1. Check: `https://domain.com/sitemap.xml`
2. Verify all URLs are accessible
3. Check for proper XML formatting
4. Validate lastModified dates are current

## Configuration

### Environment Variables

```bash
# .env.local
NEXT_PUBLIC_SITE_URL=https://riverviewassetsrecoverygroup.com
NEXT_PUBLIC_MAIN_DOMAIN=riverviewassetsrecoverygroup.com
NEXT_PUBLIC_ENABLE_SUBDOMAIN_ROUTING=true
NEXT_PUBLIC_SUPPORTED_STATES=fl:florida,tx:texas,ga:georgia,al:alabama,nc:north-carolina,sc:south-carolina,tn:tennessee,la:louisiana,va:virginia,oh:ohio,ca:california,co:colorado
GOOGLE_SITE_VERIFICATION=your_verification_code
```

## Next Steps for Production

### 1. Create State-Specific Content
- Create state pages in `src/app/[stateCode]/`
- Add state-specific counties and courthouses
- Customize content for each state's laws

### 2. Set Up Subdomain DNS
- Add CNAME records: `state.domain.com` → `domain.com`
- Or A records pointing to server IP
- Configure wildcard SSL for `*.domain.com`

### 3. Submit Sitemaps to Google
- Main domain: Submit to Google Search Console
- Each state subdomain: Submit separate property
- Submit sitemap for each property

### 4. Monitor Performance
- Set up Google Search Console for all subdomains
- Monitor indexing status
- Track rich results performance
- Check for crawl errors

## File Structure

```
src/
├── app/
│   ├── sitemap.ts           # Dynamic sitemap generation
│   ├── robots.ts            # Robots.txt configuration
│   └── layout.tsx           # Root layout with organization schema
├── lib/
│   ├── schema.ts            # All schema generation functions
│   ├── subdomain.ts         # Subdomain utilities
│   ├── subdomain-seo.ts     # SEO helpers for subdomains
│   ├── hreflang.ts          # Hreflang tag management
│   └── seo.ts               # General SEO utilities
└── components/
    └── StructuredData.tsx   # JSON-LD injection component
```

## Troubleshooting

### Sitemap Not Updating
- Clear Next.js cache: `rm -rf .next`
- Rebuild: `npm run build`
- Check environment variables are set
- Verify sitemap.ts exports default function

### Schema Not Detected
- Validate JSON-LD syntax
- Check script tag has `type="application/ld+json"`
- Ensure dangerouslySetInnerHTML is used
- Test with Google's Rich Results Test

### Hreflang Tags Missing
- Verify metadata.alternates is set correctly
- Check hreflangToMetadata is called
- Validate hreflang tags with browser inspector
- Ensure tags include x-default

### Canonical URL Issues
- Verify canonical URL is absolute (includes https://)
- Check for self-referencing canonical
- Ensure canonical matches page URL
- No redirect chains to canonical URL

## Additional Resources

- [Next.js Metadata Documentation](https://nextjs.org/docs/app/building-your-application/optimizing/metadata)
- [Schema.org Documentation](https://schema.org/)
- [Google Search Central - Structured Data](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)
- [Hreflang Implementation Guide](https://developers.google.com/search/docs/specialty/international/localized-versions)
- [Sitemap Best Practices](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
