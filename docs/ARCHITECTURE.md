# Multi-State Multi-Tenant Architecture

## Overview
Transform the Florida-only Next.js site into a multi-tenant platform with:
- **Main domain**: riverviewassetsrecoverygroup.com (State selection hub)
- **State subdomains**: florida.*, texas.*, georgia.*, alabama.*, north-carolina.*, tennessee.*, california.*, colorado.*, louisiana.*, virginia.*, south-carolina.*, ohio.*

**Total: 12 states with ~165 county pages**

---

## Technical Architecture

### 1. Subdomain Routing (Middleware)

**File**: `middleware.ts`

```typescript
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const HOSTNAMES = {
  main: 'riverviewassetsrecoverygroup.com',
  florida: 'florida.riverviewassetsrecoverygroup.com',
  texas: 'texas.riverviewassetsrecoverygroup.com',
  georgia: 'georgia.riverviewassetsrecoverygroup.com',
  alabama: 'alabama.riverviewassetsrecoverygroup.com',
  northCarolina: 'north-carolina.riverviewassetsrecoverygroup.com',
  tennessee: 'tennessee.riverviewassetsrecoverygroup.com',
  california: 'california.riverviewassetsrecoverygroup.com',
  colorado: 'colorado.riverviewassetsrecoverygroup.com',
  louisiana: 'louisiana.riverviewassetsrecoverygroup.com',
  virginia: 'virginia.riverviewassetsrecoverygroup.com',
  southCarolina: 'south-carolina.riverviewassetsrecoverygroup.com',
  ohio: 'ohio.riverviewassetsrecoverygroup.com',
}

export function middleware(request: NextRequest) {
  const url = request.nextUrl
  const hostname = request.headers.get('host')?.replace('www.', '') || ''

  // Detect state from subdomain
  const subdomain = hostname.split('.')[0]

  // Main domain - show state selection
  if (hostname === HOSTNAMES.main || hostname === `www.${HOSTNAMES.main}`) {
    return NextResponse.rewrite(new URL(`/home`, request.url))
  }

  // State subdomains
  const stateMap: Record<string, string> = {
    florida: 'fl',
    texas: 'tx',
    georgia: 'ga',
    alabama: 'al',
    'north-carolina': 'nc',
    tennessee: 'tn',
    california: 'ca',
    colorado: 'co',
    louisiana: 'la',
    virginia: 'va',
    'south-carolina': 'sc',
    ohio: 'oh',
  }

  const stateCode = stateMap[subdomain]

  if (stateCode) {
    // Rewrite to state-specific pages
    // Example: texas.riverview.../counties/harris -> /states/tx/counties/harris
    return NextResponse.rewrite(
      new URL(`/states/${stateCode}${url.pathname}`, request.url)
    )
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
```

---

### 2. Directory Structure

```
src/
├── app/
│   ├── layout.tsx                 # Root layout
│   ├── page.tsx                   # State selection (main domain)
│   ├── states/
│   │   ├── [stateCode]/
│   │   │   ├── layout.tsx         # State-specific layout
│   │   │   ├── page.tsx           # State homepage
│   │   │   └── counties/
│   │   │       └── [countySlug]/
│   │   │           └── page.tsx   # County pages
│   ├── services/                  # Main domain services pages
│   ├── about/                     # Main domain about
│   └── contact/                   # Main domain contact
├── components/
│   ├── states/
│   │   ├── StateCard.tsx
│   │   ├── StateGrid.tsx
│   │   └── StateNavigation.tsx
│   ├── counties/
│   │   ├── CountyHero.tsx
│   │   ├── CourthouseInfo.tsx
│   │   ├── CountyMap.tsx
│   │   └── CountyNavigation.tsx
│   └── shared/                    # Existing components
├── lib/
│   ├── data/
│   │   ├── states.ts              # State metadata
│   │   ├── counties.ts            # All county data
│   │   └── deadlines.ts           # State laws/deadlines
│   ├── seo/
│   │   ├── generate-sitemap.ts
│   │   └── schema-markup.ts
│   └── utils/
│       └── detect-subdomain.ts
└── public/
    ├── states/
    │   ├── florida/
    │   ├── texas/
    │   └── ...                    # State-specific images
    └── courthouses/               # Courthouse images by county
```

---

### 3. State Metadata Structure

**File**: `src/lib/data/states.ts`

```typescript
export const states = {
  fl: {
    name: 'Florida',
    slug: 'florida',
    subdomain: 'florida.riverviewassetsrecoverygroup.com',
    population: '22.6M',
    countiesCount: 67,
    majorCities: ['Miami', 'Tampa', 'Orlando', 'Jacksonville'],
    image: '/states/florida/hero.jpg',
    description: 'Professional surplus funds recovery services across Florida.',
    taxDeedDeadline: '3 years from sale',
    foreclosureDeadline: 'Varies by county',
    statute: 'Florida Statute 197.582',
    color: 'blue',
  },
  tx: {
    name: 'Texas',
    slug: 'texas',
    subdomain: 'texas.riverviewassetsrecoverygroup.com',
    population: '30.5M',
    countiesCount: 254,
    majorCities: ['Houston', 'Dallas', 'San Antonio', 'Austin'],
    image: '/states/texas/hero.jpg',
    description: 'Texas surplus funds recovery for tax deed and foreclosure sales.',
    taxDeedDeadline: 'Varies by county',
    foreclosureDeadline: 'Varies by county',
    statute: 'Texas Property Code Chapter 34',
    color: 'red',
  },
  // ... other states
}
```

---

### 4. County Data Structure

**File**: `src/lib/data/counties.ts`

```typescript
export const counties = {
  fl: {
    miamiDade: {
      name: 'Miami-Dade County',
      slug: 'miami-dade',
      seat: 'Miami',
      population: '2.7M',
      clerk: 'Juan C. Fernandez-Barquin',
      courthouse: {
        address: '73 W Flagler St, Miami, FL 33130',
        phone: '(305) 275-1155',
        website: 'miami-dadeclerk.com',
        coordinates: { lat: 25.7617, lng: -80.1918 },
        image: '/courthouses/fl/miami-dade.jpg',
      },
      majorCities: ['Miami', 'Miami Beach', 'Hialeah', 'Homestead'],
      neighboringCounties: ['broward', 'monroe', 'collier'],
      deadlines: {
        taxDeed: '3 years from date of tax deed sale',
        foreclosure: 'Varies - typically 120 days to 2 years',
      },
      faqs: [
        {
          question: 'How long do I have to claim surplus funds?',
          answer: '...'
        }
      ],
      // State-specific data
      stateCode: 'fl',
    },
    // ... other Florida counties
  },
  tx: {
    harris: {
      name: 'Harris County',
      slug: 'harris',
      seat: 'Houston',
      // ... similar structure
    },
    // ... other Texas counties
  },
  // ... other states
}
```

---

### 5. County Page Template

**File**: `src/app/states/[stateCode]/counties/[countySlug]/page.tsx`

```typescript
import { notFound } from 'next/navigation'
import { states } from '@/lib/data/states'
import { counties } from '@/lib/data/counties'
import { generateCountySEO } from '@/lib/seo'
import { CountyHero } from '@/components/counties/CountyHero'
import { CourthouseInfo } from '@/components/counties/CourthouseInfo'
import { CountyMap } from '@/components/counties/CountyMap'
import { CountyNavigation } from '@/components/counties/CountyNavigation'

interface CountyPageProps {
  params: {
    stateCode: string
    countySlug: string
  }
}

export async function generateMetadata({ params }: CountyPageProps) {
  const state = states[params.stateCode]
  const county = counties[params.stateCode]?.[params.countySlug]

  if (!state || !county) return {}

  return generateCountySEO(state, county)
}

export default function CountyPage({ params }: CountyPageProps) {
  const state = states[params.stateCode]
  const county = counties[params.stateCode]?.[params.countySlug]

  if (!state || !county) {
    notFound()
  }

  return (
    <>
      <CountyHero state={state} county={county} />
      <CountyNavigation state={state} county={county} />
      <CourthouseInfo county={county} />
      <CountyMap county={county} />
      {/* FAQ sections, etc. */}
    </>
  )
}
```

---

### 6. State Selection Homepage

**File**: `src/app/home/page.tsx`

```typescript
import { states } from '@/lib/data/states'
import { StateGrid } from '@/components/states/StateGrid'
import Link from 'next/link'

export default function StateSelectionPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h1 className="text-5xl font-bold text-white text-center">
            Select Your State
          </h1>
          <p className="mt-6 text-xl text-blue-100 text-center">
            Professional surplus funds recovery services across 8 states
          </p>
        </div>
      </section>

      {/* State Grid */}
      <section className="py-16">
        <StateGrid states={states} />
      </section>

      {/* CTA */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold">
            Don't See Your State?
          </h2>
          <p className="mt-4 text-gray-600">
            We're expanding rapidly. Contact us to see if we can help.
          </p>
          <Link href="/contact" className="mt-8 inline-block">
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  )
}
```

---

## SEO & LLM Optimization

### Sitemap Generation

**File**: `src/lib seo/generate-sitemap.ts`

```typescript
import { MetadataRoute } from 'next'
import { states } from '@/lib/data/states'
import { counties } from '@/lib/data/counties'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://riverviewassetsrecoverygroup.com'

  // Main domain pages
  const mainPages = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
  ]

  // State subdomain sitemaps
  const stateSitemaps = Object.values(states).map(state => ({
    url: `https://${state.subdomain}/sitemap.xml`,
    lastModified: new Date(),
  }))

  return [...mainPages, ...stateSitemaps]
}
```

### Schema Markup

**File**: `src/lib/seo/schema-markup.ts`

```typescript
export function generateCountySchema(state, county) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: `Surplus Funds Recovery in ${county.name}, ${state.name}`,
        provider: {
          '@type': 'Organization',
          name: 'Riverview Assets Recovery',
          url: 'https://riverviewassetsrecoverygroup.com',
        },
        areaServed: {
          '@type': 'Place',
          name: `${county.name}, ${state.name}`,
        },
      },
      {
        '@type': 'Courthouse',
        name: `${county.name} Courthouse`,
        address: county.courthouse.address,
        telephone: county.courthouse.phone,
      },
      {
        '@type': 'FAQPage',
        mainEntity: county.faqs.map(faq => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  }
}
```

---

## Deployment Configuration

### Environment Variables

```bash
# .env.local
NEXT_PUBLIC_MAIN_DOMAIN=riverviewassetsrecoverygroup.com
NEXT_PUBLIC_STATE_SUBDOMAINS=florida,texas,georgia,alabama,north-carolina,tennessee,california,colorado

# Netlify/Vercel subdomain configuration
# Each subdomain needs to point to the same deployment
```

### DNS Configuration

```
# Add these DNS records
florida.riverviewassetsrecoverygroup.com  CNAME  [deployment]
texas.riverviewassetsrecoverygroup.com    CNAME  [deployment]
georgia.riverviewassetsrecoverygroup.com  CNAME  [deployment]
# ... etc
```

---

## Development Steps

1. ✅ **Phase 1**: Architecture & Routing
   - Set up middleware for subdomain routing
   - Create state data structures
   - Build state selection homepage

2. **Phase 2**: Florida Migration
   - Move existing pages to `/states/fl/counties/`
   - Update all internal links
   - Test on `florida.` subdomain

3. **Phase 3**: County Data Collection
   - Research Texas counties
   - Create county data files
   - Source courthouse images

4. **Phase 4**: County Page Generation
   - Build county page template
   - Generate Texas pages
   - Add maps and images

5. **Phase 5**: SEO Optimization
   - Generate sitemaps
   - Add schema markup
   - Optimize for LLMs

6. **Phase 6**: Launch
   - Deploy to production
   - Configure DNS
   - Submit to search engines

---

## Performance Considerations

- **Static Generation**: All county pages should be static
- **Image Optimization**: Use Next.js Image for all courthouse photos
- **Code Splitting**: Lazy load state-specific components
- **CDN**: Serve all assets from CDN
- **Caching**: Aggressive caching for static county pages

---

## Future Enhancements

- User authentication for admin dashboard
- County data CMS for easy updates
- Automated surplus fund eligibility checker
- Live chat integration
- Multi-language support (Spanish for Texas/Florida)
- Analytics dashboard per state/county
