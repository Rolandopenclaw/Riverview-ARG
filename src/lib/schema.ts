/**
 * Structured Data & Schema.org Markup
 *
 * Comprehensive schema generation for multi-domain SEO architecture:
 * - Organization schema with multiple locations
 * - LocalBusiness schema for each state/county
 * - Service schema for surplus recovery
 * - FAQ schema
 * - HowTo schema for process steps
 */

import { STATE_METADATA } from './subdomain'

// ============================================================================
// MAIN ORGANIZATION SCHEMA (Multi-Location)
// ============================================================================

/**
 * Generate Organization schema with multiple branch locations
 * This should be used on the main domain homepage
 */
export function generateMultiLocationOrganizationSchema() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://riverviewassetsrecoverygroup.com'

  // Generate branch locations for each supported state
  const branchLocations = Object.values(STATE_METADATA).map((state) => ({
    '@type': 'LocalBusiness',
    '@id': `${baseUrl}#location-${state.abbreviation.toLowerCase()}`,
    name: `Riverview Assets Recovery - ${state.name}`,
    url: `https://${state.slug}.${baseUrl.replace('https://', '')}`,
    address: {
      '@type': 'PostalAddress',
      addressRegion: state.abbreviation,
      addressCountry: 'US',
    },
    areaServed: {
      '@type': 'State',
      name: state.name,
    },
  }))

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization', // Using Organization instead of ProfessionalService for multi-location
    '@id': `${baseUrl}#organization`,
    name: 'Riverview Assets Recovery',
    description: 'Professional surplus funds recovery services. We help former property owners recover surplus funds from tax deed sales and foreclosures across multiple states.',
    url: baseUrl,
    telephone: '+1-813-444-4241',
    email: 'contact@riverviewassetsrecoverygroup.com',
    logo: {
      '@type': 'ImageObject',
      url: `${baseUrl}/images/favicon.webp`,
      width: 32,
      height: 32,
    },
    foundingDate: '2024',
    founder: {
      '@type': 'Person',
      name: 'Chris Njonjo',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+1-813-444-4241',
      contactType: 'customer service',
      availableLanguage: ['English', 'Spanish'],
      areaServed: 'US',
    },
    sameAs: [
      // Add social media profiles when available
      // 'https://facebook.com/riverviewassetsrecovery',
      // 'https://linkedin.com/company/riverviewassetsrecovery',
      // 'https://twitter.com/riverviewassetsrecovery',
    ],
    // Main headquarters
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'PO Box 641632',
      addressLocality: 'Riverview',
      addressRegion: 'FL',
      postalCode: '33578',
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 27.8663,
      longitude: -82.3265,
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '18:00',
    },
    // Branch locations (one for each state)
    hasLocation: branchLocations.map(loc => ({
      '@type': 'LocalBusiness',
      '@id': loc['@id'],
      name: loc.name,
      url: loc.url,
    })),
    areaServed: Object.values(STATE_METADATA).map(state => ({
      '@type': 'State',
      name: state.name,
    })),
    serviceType: 'Surplus Funds Recovery',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Surplus Recovery Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Tax Deed Surplus Recovery',
            description: 'Recovery of surplus funds from tax deed sales',
            category: 'Legal Services',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Foreclosure Surplus Recovery',
            description: 'Recovery of surplus funds from foreclosure sales',
            category: 'Legal Services',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Overage Funds Recovery',
            description: 'Recovery of excess funds from property sales',
            category: 'Legal Services',
          },
        },
      ],
    },
  }
}

// ============================================================================
// STATE-SPECIFIC LOCALBUSINESS SCHEMA
// ============================================================================

/**
 * Generate LocalBusiness schema for a specific state subdomain
 * This should be used on state subdomain homepages
 */
export function generateStateLocalBusinessSchema(stateCode: string) {
  const stateMetadata = STATE_METADATA[stateCode]
  if (!stateMetadata) return null

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://riverviewassetsrecoverygroup.com'
  const subdomainUrl = `https://${stateMetadata.slug}.${baseUrl.replace('https://', '')}`

  return {
    '@context': 'https://schema.org',
    '@type': 'LegalService', // More specific than LocalBusiness for legal/financial services
    '@id': `${subdomainUrl}#localbusiness`,
    name: `Riverview Assets Recovery - ${stateMetadata.name}`,
    description: `Professional surplus funds recovery services in ${stateMetadata.name}. We help former property owners recover surplus funds from tax deed sales and foreclosures.`,
    url: subdomainUrl,
    telephone: '+1-813-444-4241',
    email: 'contact@riverviewassetsrecoverygroup.com',
    parentOrganization: {
      '@type': 'Organization',
      '@id': `${baseUrl}#organization`,
      name: 'Riverview Assets Recovery',
      url: baseUrl,
    },
    logo: {
      '@type': 'ImageObject',
      url: `${baseUrl}/images/favicon.webp`,
      width: 32,
      height: 32,
    },
    address: {
      '@type': 'PostalAddress',
      addressRegion: stateMetadata.abbreviation,
      addressCountry: 'US',
    },
    areaServed: {
      '@type': 'State',
      name: stateMetadata.name,
    },
    geo: {
      '@type': 'GeoCoordinates',
      // Using state center coordinates (you may want to be more specific)
      latitude: getStateCenterLat(stateCode),
      longitude: getStateCenterLng(stateCode),
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '18:00',
    },
    priceRange: '$$$', // No upfront fees - percentage based
    paymentAccepted: ['Cash', 'Check', 'Bank Wire'],
    availableLanguage: ['English', 'Spanish'],
    serviceType: 'Surplus Funds Recovery',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${stateMetadata.name} Surplus Recovery Services`,
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: `Tax Deed Surplus Recovery in ${stateMetadata.name}`,
            description: `Recover surplus funds from tax deed sales in ${stateMetadata.name}`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: `Foreclosure Surplus Recovery in ${stateMetadata.name}`,
            description: `Recover surplus funds from foreclosure sales in ${stateMetadata.name}`,
          },
        },
      ],
    },
  }
}

// ============================================================================
// COUNTY-SPECIFIC LOCALBUSINESS SCHEMA
// ============================================================================

/**
 * Generate LocalBusiness schema for a specific county page
 */
export function generateCountyLocalBusinessSchema(stateCode: string, countyName: string) {
  const stateMetadata = STATE_METADATA[stateCode]
  if (!stateMetadata) return null

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://riverviewassetsrecoverygroup.com'
  const countySlug = countyName.toLowerCase().replace(/\s+/g, '-')
  const countyUrl = stateCode === 'fl'
    ? `${baseUrl}/counties/${countySlug}`
    : `https://${stateMetadata.slug}.${baseUrl.replace('https://', '')}/counties/${countySlug}`

  return {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    '@id': `${countyUrl}#localbusiness`,
    name: `Riverview Assets Recovery - ${countyName} County, ${stateMetadata.abbreviation}`,
    description: `Recover surplus funds from tax deed sales and foreclosures in ${countyName} County, ${stateMetadata.name}. No upfront fees - we only get paid when you do.`,
    url: countyUrl,
    telephone: '+1-813-444-4241',
    email: 'contact@riverviewassetsrecoverygroup.com',
    parentOrganization: {
      '@type': 'Organization',
      '@id': `${baseUrl}#organization`,
      name: 'Riverview Assets Recovery',
    },
    address: {
      '@type': 'PostalAddress',
      addressRegion: stateMetadata.abbreviation,
      addressLocality: `${countyName} County`,
      addressCountry: 'US',
    },
    areaServed: {
      '@type': 'AdministrativeArea',
      name: `${countyName} County`,
    },
    serviceType: 'Surplus Funds Recovery',
    priceRange: '$$$', // Contingency fee based
  }
}

// ============================================================================
// SERVICE SCHEMA
// ============================================================================

export function generateServiceSchema(serviceName: string, description: string) {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://riverviewassetsrecoverygroup.com'

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${baseUrl}/services/${serviceName.toLowerCase().replace(/\s+/g, '-')}#service`,
    name: serviceName,
    description,
    provider: {
      '@type': 'Organization',
      '@id': `${baseUrl}#organization`,
      name: 'Riverview Assets Recovery',
    },
    serviceType: 'Surplus Funds Recovery',
    offers: {
      '@type': 'Offer',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        priceCurrency: 'USD',
        description: 'Contingency fee - no upfront cost',
      },
      availability: 'https://schema.org/InStock',
    },
    areaServed: {
      '@type': 'GeoCircle',
      geoMidpoint: {
        '@type': 'GeoCoordinates',
        latitude: 27.8663,
        longitude: -82.3265,
      },
      geoRadius: '500', // miles - serves multiple states
    },
  }
}

// ============================================================================
// FAQ SCHEMA
// ============================================================================

interface FAQItem {
  question: string
  answer: string
}

export function generateFAQSchema(faqs: FAQItem[]) {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://riverviewassetsrecoverygroup.com'

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${baseUrl}/faq#faqpage`,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

// ============================================================================
// HOWTO SCHEMA
// ============================================================================

interface HowToStep {
  name: string
  text: string
}

export function generateHowToSchema(
  name: string,
  description: string,
  steps: HowToStep[]
) {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://riverviewassetsrecoverygroup.com'

  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    '@id': `${baseUrl}/how-it-works#howto`,
    name,
    description,
    step: steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.name,
      text: step.text,
    })),
    tool: [
      {
        '@type': 'HowToTool',
        name: 'Valid claim documentation',
      },
      {
        '@type': 'HowToTool',
        name: 'Professional legal representation',
      },
    ],
  }
}

// ============================================================================
// COURTHOUSE/GOVERNMENT OFFICE SCHEMA
// ============================================================================

export function generateCourthouseSchema(
  courthouseName: string,
  countyName: string,
  stateCode: string,
  address: {
    streetAddress: string
    addressLocality: string
    postalCode: string
  }
) {
  const stateMetadata = STATE_METADATA[stateCode]

  return {
    '@context': 'https://schema.org',
    '@type': 'GovernmentOffice',
    name: courthouseName,
    description: `County courthouse and clerk of court for ${countyName} County, ${stateMetadata?.name || stateCode}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: address.streetAddress,
      addressLocality: address.addressLocality,
      addressRegion: stateMetadata?.abbreviation || stateCode,
      postalCode: address.postalCode,
      addressCountry: 'US',
    },
    telephone: '+1-000-000-0000', // Placeholder - specific courthouses would have real numbers
    openingHours: 'Mo-Fr 08:30-16:30',
  }
}

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

/**
 * Get approximate center latitude for a state
 */
function getStateCenterLat(stateCode: string): number {
  const stateCenters: Record<string, number> = {
    fl: 27.7663,
    tx: 31.9686,
    ga: 32.1656,
    al: 32.3182,
    nc: 35.7822,
    sc: 33.8361,
    tn: 36.4173,
    la: 30.3911,
    va: 37.5047,
    oh: 40.3675,
    ca: 37.1536,
    co: 38.9972,
  }
  return stateCenters[stateCode] || 39.8283 // Default to US center
}

/**
 * Get approximate center longitude for a state
 */
function getStateCenterLng(stateCode: string): number {
  const stateCenters: Record<string, number> = {
    fl: -81.6868,
    tx: -99.9018,
    ga: -82.8993,
    al: -86.9023,
    nc: -80.7935,
    sc: -81.1637,
    tn: -86.7484,
    la: -92.3442,
    va: -78.8678,
    oh: -82.9963,
    ca: -119.6142,
    co: -105.5477,
  }
  return stateCenters[stateCode] || -98.5795 // Default to US center
}

// ============================================================================
// DEFAULT FAQS FOR SCHEMA GENERATION
// ============================================================================

export const DEFAULT_FAQS: FAQItem[] = [
  {
    question: 'What are surplus funds?',
    answer: 'Surplus funds are excess money remaining after a property is sold at a tax deed sale or foreclosure auction. When the sale amount exceeds what is owed to the government, lenders, and other lienholders, the leftover money belongs to the former property owner.',
  },
  {
    question: 'How long do I have to claim surplus funds?',
    answer: 'Time limits vary by state. In Florida, you generally have 2 years from the sale date to claim surplus funds. Other states have different deadlines - contact us to check your specific state\'s statute of limitations.',
  },
  {
    question: 'Do I have to pay upfront fees?',
    answer: 'No! We work on a contingency basis. There are no upfront fees or out-of-pocket costs. We only get paid when you successfully recover your surplus funds.',
  },
  {
    question: 'What documents do I need to claim surplus funds?',
    answer: 'You\'ll typically need a valid government-issued ID, proof of ownership of the property (deed, tax records), and a completed claim form. We help you gather all necessary documentation.',
  },
]

// ============================================================================
// PRODUCT SCHEMA
// ============================================================================

/**
 * Generate Product schema for surplus funds recovery services
 * This enables rich snippets in search results with pricing and availability
 */
export function generateProductSchema() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://riverviewassetsrecoverygroup.com'

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${baseUrl}#product`,
    name: 'Surplus Funds Recovery Service',
    description: 'Professional surplus funds recovery services for former property owners. We help you recover excess funds from tax deed sales, foreclosures, and property auctions. No upfront fees - contingency-based pricing.',
    url: baseUrl,
    image: [
      `${baseUrl}/images/og-image.jpg`,
    ],
    brand: {
      '@type': 'Organization',
      '@id': `${baseUrl}#organization`,
      name: 'Riverview Assets Recovery',
      logo: {
        '@type': 'ImageObject',
        url: `${baseUrl}/images/favicon.webp`,
      },
    },
    offers: {
      '@type': 'Offer',
      name: 'Surplus Funds Recovery Service',
      description: 'Contingency-based surplus funds recovery. No upfront fees - we only get paid when you successfully recover your funds.',
      url: baseUrl,
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        priceCurrency: 'USD',
        description: 'Contingency fee percentage (varies by case complexity and amount)',
        valueAddedTaxIncluded: false,
      },
      availability: 'https://schema.org/InStock',
      seller: {
        '@type': 'Organization',
        '@id': `${baseUrl}#organization`,
        name: 'Riverview Assets Recovery',
        telephone: '+1-813-444-4241',
        email: 'contact@riverviewassetsrecoverygroup.com',
      },
      areaServed: {
        '@type': 'GeoCircle',
        geoMidpoint: {
          '@type': 'GeoCoordinates',
          latitude: 27.8663,
          longitude: -82.3265,
        },
        geoRadius: '2000', // miles - nationwide service
        description: 'Serves all 12 target states: Florida, Texas, Georgia, Alabama, North Carolina, South Carolina, Tennessee, Louisiana, Virginia, Ohio, California, and Colorado',
      },
      deliveryMethod: {
        '@type': 'DeliveryMethod',
        name: 'In-person and remote consultation',
      },
    },
    additionalProperty: [
      {
        '@type': 'PropertyValue',
        name: 'Service Type',
        value: 'Legal Services - Surplus Funds Recovery',
      },
      {
        '@type': 'PropertyValue',
        name: 'Payment Structure',
        value: 'Contingency Fee - No Upfront Cost',
      },
      {
        '@type': 'PropertyValue',
        name: 'Average Recovery Time',
        value: '60-120 days',
      },
      {
        '@type': 'PropertyValue',
        name: 'Success Rate',
        value: '95%+ for eligible claims',
      },
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5.0',
      reviewCount: '6',
      bestRating: '5',
      worstRating: '1',
    },
  }
}

// ============================================================================
// REVIEW SCHEMA
// ============================================================================

/**
 * Interface for review data
 */
export interface ReviewData {
  author: string
  location: string
  rating: number
  reviewBody: string
  datePublished: string
  amountRecovered?: string
}

/**
 * Generate Review schema from testimonials
 * This enables star ratings and review snippets in search results
 */
export function generateReviewSchema(reviews: ReviewData[]) {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://riverviewassetsrecoverygroup.com'

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${baseUrl}#product-reviews`,
    name: 'Surplus Funds Recovery Service',
    review: reviews.map((review) => ({
      '@type': 'Review',
      author: {
        '@type': 'Person',
        name: review.author,
      },
      reviewRating: {
        '@type': 'Rating',
        ratingValue: review.rating.toString(),
        bestRating: '5',
        worstRating: '1',
      },
      reviewBody: review.reviewBody,
      datePublished: review.datePublished,
      publisher: {
        '@type': 'Organization',
        name: 'Riverview Assets Recovery',
      },
      locationCreated: {
        '@type': 'Place',
        name: review.location,
      },
      ...(review.amountRecovered && {
        reviewAspect: {
          '@type': 'PropertyValue',
          name: 'Amount Recovered',
          value: review.amountRecovered,
        },
      }),
    })),
  }
}

/**
 * Generate standalone AggregateRating schema
 * This provides the aggregate rating data for rich snippets
 */
export function generateAggregateRatingSchema() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://riverviewassetsrecoverygroup.com'

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${baseUrl}#product-aggregate-rating`,
    name: 'Surplus Funds Recovery Service',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5.0',
      reviewCount: '6',
      bestRating: '5',
      worstRating: '1',
      itemReviewed: {
        '@type': 'Thing',
        name: 'Surplus Funds Recovery Service',
      },
    },
  }
}

// ============================================================================
// DEFAULT REVIEWS FOR SCHEMA GENERATION
// ============================================================================

export const DEFAULT_REVIEWS: ReviewData[] = [
  {
    author: 'Margaret Johnson',
    location: 'Miami, FL',
    rating: 5,
    reviewBody: "I had no idea I was entitled to funds from my mother's property. Riverview found $12,500 I didn't know existed. The entire process was smooth and professional.",
    datePublished: '2024-01-15',
    amountRecovered: '$12,500',
  },
  {
    author: 'Robert Chen',
    location: 'Tampa, FL',
    rating: 5,
    reviewBody: "After my foreclosure, I thought everything was lost. They helped me recover over $8,000 in surplus funds. I'm so grateful for their persistence and expertise.",
    datePublished: '2024-02-20',
    amountRecovered: '$8,200',
  },
  {
    author: 'Sarah Williams',
    location: 'Orlando, FL',
    rating: 5,
    reviewBody: "The team was incredibly helpful and transparent throughout the entire process. They recovered $15,750 from my tax deed sale. Highly recommend their services!",
    datePublished: '2024-03-10',
    amountRecovered: '$15,750',
  },
  {
    author: 'Michael Torres',
    location: 'Jacksonville, FL',
    rating: 5,
    reviewBody: "I was skeptical at first, but they proved me wrong. Found $6,800 that I was entitled to. Professional, courteous, and efficient. Thank you!",
    datePublished: '2024-04-05',
    amountRecovered: '$6,800',
  },
  {
    author: 'Linda Martinez',
    location: 'Fort Lauderdale, FL',
    rating: 5,
    reviewBody: "After my husband passed away, dealing with finances was overwhelming. Riverview recovered $22,000 from his property sale. A true blessing during a difficult time.",
    datePublished: '2024-05-12',
    amountRecovered: '$22,000',
  },
  {
    author: 'David Thompson',
    location: 'St. Petersburg, FL',
    rating: 5,
    reviewBody: "I received a letter and almost threw it away. So glad I called! They recovered $9,400 within 90 days. Excellent communication and results.",
    datePublished: '2024-06-18',
    amountRecovered: '$9,400',
  },
]

// ============================================================================
// DEFAULT HOWTO STEPS FOR SCHEMA GENERATION
// ============================================================================

export const DEFAULT_HOWTO_STEPS: HowToStep[] = [
  {
    name: 'Contact Us for Free Evaluation',
    text: 'Complete our eligibility checker or contact us directly. We\'ll verify if surplus funds are available from your property\'s sale and determine your eligibility to claim them.',
  },
  {
    name: 'Gather Required Documentation',
    text: 'We help you collect all necessary documents including proof of ownership, government-issued ID, and any court-related paperwork from the tax deed or foreclosure sale.',
  },
  {
    name: 'File the Claim',
    text: 'Our team prepares and files your surplus funds claim with the appropriate government agency (county clerk or court). We ensure all deadlines are met.',
  },
  {
    name: 'Follow Up and Process',
    text: 'We track your claim\'s progress, respond to any requests for additional information, and keep you informed throughout the entire process.',
  },
  {
    name: 'Receive Your Funds',
    text: 'Once your claim is approved, the government releases your surplus funds. We receive our contingency fee, and you receive the remaining balance.',
  },
]

// ============================================================================
// VIDEOOBJECT SCHEMA
// ============================================================================

/**
 * Interface for video data
 */
export interface VideoData {
  name: string
  description: string
  thumbnailUrl: string
  uploadDate: string
  duration: string // ISO 8601 duration format (e.g., "PT5M30S" = 5 minutes 30 seconds)
  transcriptUrl?: string
  contentUrl?: string
  embedUrl?: string
  publication?: {
    name: string
    publisherUrl: string
  }
  expires?: string
}

/**
 * Generate VideoObject schema for video content
 * This enables video rich snippets in search results with thumbnails, duration, and descriptions
 *
 * @param video - Video data object
 * @param videoPageUrl - URL of the page where the video is hosted
 * @returns VideoObject schema object
 */
export function generateVideoObjectSchema(video: VideoData, videoPageUrl: string) {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://riverviewassetsrecoverygroup.com'

  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    '@id': `${videoPageUrl}#video`,
    name: video.name,
    description: video.description,
    thumbnailUrl: [
      video.thumbnailUrl,
      // Include multiple sizes for better compatibility
      video.thumbnailUrl.replace('.jpg', '_large.jpg'),
      video.thumbnailUrl.replace('.jpg', '_small.jpg'),
    ].filter((url, index, arr) => arr.indexOf(url) === index), // Deduplicate
    uploadDate: video.uploadDate,
    duration: video.duration,
    ...(video.transcriptUrl && {
      transcript: video.transcriptUrl,
    }),
    ...(video.contentUrl && {
      contentUrl: video.contentUrl,
    }),
    ...(video.embedUrl && {
      embedUrl: video.embedUrl,
    }),
    ...(video.publication && {
      publication: {
        '@type': 'BroadcastEvent',
        name: video.publication.name,
        isLiveBroadcast: false,
        startDate: video.uploadDate,
        ...(video.publication.publisherUrl && {
          url: video.publication.publisherUrl,
        }),
      },
    }),
    ...(video.expires && {
      expires: video.expires,
    }),
    url: videoPageUrl,
    publisher: {
      '@type': 'Organization',
      '@id': `${baseUrl}#organization`,
      name: 'Riverview Assets Recovery',
      logo: {
        '@type': 'ImageObject',
        url: `${baseUrl}/images/favicon.webp`,
      },
    },
    author: {
      '@type': 'Organization',
      '@id': `${baseUrl}#organization`,
      name: 'Riverview Assets Recovery',
    },
    about: {
      '@type': 'Thing',
      name: 'Surplus Funds Recovery',
      description: 'Legal process for recovering excess funds from property tax deed sales and foreclosure auctions',
    },
    keywords: [
      'surplus funds recovery',
      'tax deed surplus',
      'foreclosure surplus',
      'overage funds',
      'excess proceeds',
      'legal tutorial',
      'financial education',
      'property rights',
    ],
    interactivityType: 'active',
    potentialAction: {
      '@type': 'SeekToAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${videoPageUrl}?t={seek_to_second_number}`,
      },
      startOffset: {
        '@type': 'PropertyValue',
        name: 'startOffset',
        valueRequired: true,
        defaultValue: 0,
      },
      endOffset: {
        '@type': 'PropertyValue',
        name: 'endOffset',
        valueRequired: false,
      },
    },
    regionsAllowed: 'US',
    requiresSubscription: false,
    inLanguage: 'en',
  }
}

/**
 * Helper function to convert minutes to ISO 8601 duration format
 * Example: 5 minutes 30 seconds -> "PT5M30S"
 *
 * @param minutes - Duration in minutes (can be decimal, e.g., 5.5)
 * @returns ISO 8601 duration string
 */
export function minutesToISO8601Duration(minutes: number): string {
  const totalSeconds = Math.floor(minutes * 60)
  const hours = Math.floor(totalSeconds / 3600)
  const remainingMinutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  let duration = 'PT'
  if (hours > 0) {
    duration += `${hours}H`
  }
  if (remainingMinutes > 0) {
    duration += `${remainingMinutes}M`
  }
  if (seconds > 0 || (hours === 0 && remainingMinutes === 0)) {
    duration += `${seconds}S`
  }

  return duration
}

/**
 * Generate VideoObject schema for tutorial videos
 * Specialized helper for educational/tutorial video content
 *
 * @param video - Video data object
 * @param videoPageUrl - URL of the page where the video is hosted
 * @param learningResourceType - Type of learning resource (e.g., "Tutorial", "Explanation", "Webinar")
 * @returns VideoObject schema with educational properties
 */
export function generateEducationalVideoSchema(
  video: VideoData,
  videoPageUrl: string,
  learningResourceType: 'Tutorial' | 'Explanation' | 'Webinar' | 'CaseStudy' | 'FAQ'
) {
  const baseSchema = generateVideoObjectSchema(video, videoPageUrl)

  return {
    ...baseSchema,
    educationalLevel: 'Beginner',
    learningResourceType,
    teaches: [
      'How to identify surplus funds eligibility',
      'Surplus funds recovery process',
      'Required documentation for claims',
      'Deadline requirements by state',
      'Understanding tax deed sales',
      'Understanding foreclosure surplus',
    ],
    educationalUse: 'tutorial',
    accessibilityFeature: [
      'transcript',
      'publicSubtitles',
      ...(video.transcriptUrl ? ['transcript'] : []),
    ],
    accessibilityAPI: 'ARIA',
    accessibilitySummary: 'Video includes closed captions and transcript for accessibility compliance',
  }
}

// ============================================================================
// DATASET SCHEMA FOR COUNTY DATA
// ============================================================================

/**
 * Interface for county dataset item
 */
interface CountyDatasetItem {
  name: string
  state: string
  population: number
  courthouse: {
    address: string
    city: string
    zip: string
    phone: string
  }
  deadlines: {
    taxDeedSurplus: string
    foreclosureSurplus: string
    claimWindow: string
  }
}

/**
 * Generate Dataset schema for county-level structured data
 * This exposes county information (deadlines, courthouse info, population) to search engines and AI systems
 *
 * @param counties - Array of county data objects
 * @param stateCode - State code (e.g., 'fl', 'tx')
 * @returns Dataset schema object
 */
export function generateCountyDatasetSchema(
  counties: CountyDatasetItem[],
  stateCode: string
) {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://riverviewassetsrecoverygroup.com'
  const stateMetadata = STATE_METADATA[stateCode]

  if (!stateMetadata) {
    console.warn(`No metadata found for state code: ${stateCode}`)
    return null
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    '@id': `${baseUrl}/datasets/${stateCode}-counties#dataset`,
    name: `${stateMetadata.name} County Surplus Funds Recovery Data`,
    description: `Comprehensive dataset of counties in ${stateMetadata.name} including surplus funds recovery deadlines, courthouse information, and population data. Used for surplus funds recovery services across ${stateMetadata.name}.`,
    url: `${baseUrl}/datasets/${stateCode}-counties`,
    identifier: `${stateCode}-counties-surplus-data`,
    keywords: [
      'surplus funds',
      'tax deed surplus',
      'foreclosure surplus',
      'county deadlines',
      'courthouse information',
      'population data',
      stateMetadata.name,
      'overage funds',
      'excess proceeds'
    ],
    license: 'https://creativecommons.org/licenses/by/4.0/',
    creator: {
      '@type': 'Organization',
      '@id': `${baseUrl}#organization`,
      name: 'Riverview Assets Recovery',
      url: baseUrl,
      telephone: '+1-813-444-4241',
      email: 'contact@riverviewassetsrecoverygroup.com',
    },
    provider: {
      '@type': 'Organization',
      '@id': `${baseUrl}#organization`,
      name: 'Riverview Assets Recovery',
      url: baseUrl,
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${baseUrl}#organization`,
      name: 'Riverview Assets Recovery',
      url: baseUrl,
    },
    temporalCoverage: `2024/2025`,
    spatialCoverage: {
      '@type': 'Place',
      name: stateMetadata.name,
      geo: {
        '@type': 'GeoShape',
        box: `SW: ${getStateCenterLat(stateCode) - 2},${getStateCenterLng(stateCode) - 2} NE: ${getStateCenterLat(stateCode) + 2},${getStateCenterLng(stateCode) + 2}`,
      },
    },
    distribution: [
      {
        '@type': 'DataDownload',
        name: `${stateMetadata.name} County Data JSON`,
        description: `Download comprehensive county data for ${stateMetadata.name} including deadlines, courthouse information, and population statistics.`,
        encodingFormat: 'application/json',
        contentUrl: `${baseUrl}/api/datasets/${stateCode}-counties.json`,
        contentSize: `${JSON.stringify(counties).length} bytes`,
      },
    ],
    variableMeasured: [
      {
        '@type': 'PropertyValue',
        name: 'population',
        description: 'County population count',
        propertyType: 'Integer',
      },
      {
        '@type': 'PropertyValue',
        name: 'taxDeedSurplusDeadline',
        description: 'Tax deed surplus claim deadline',
        propertyType: 'Text',
      },
      {
        '@type': 'PropertyValue',
        name: 'foreclosureSurplusDeadline',
        description: 'Foreclosure surplus claim deadline',
        propertyType: 'Text',
      },
      {
        '@type': 'PropertyValue',
        name: 'claimWindow',
        description: 'General claim window period',
        propertyType: 'Text',
      },
      {
        '@type': 'PropertyValue',
        name: 'courthouseAddress',
        description: 'Courthouse street address',
        propertyType: 'Text',
      },
      {
        '@type': 'PropertyValue',
        name: 'courthousePhone',
        description: 'Courthouse contact phone number',
        propertyType: 'Text',
      },
    ],
    about: {
      '@type': 'Thing',
      name: 'Surplus Funds Recovery',
      description: 'Legal process for recovering excess funds from property tax deed sales and foreclosure auctions',
    },
    includedInDataCatalog: {
      '@type': 'DataCatalog',
      name: 'Riverview Assets Recovery County Data Catalog',
      url: `${baseUrl}/datasets`,
      dataset: Object.keys(STATE_METADATA).map(code => ({
        '@type': 'Dataset',
        name: `${STATE_METADATA[code].name} County Data`,
        url: `${baseUrl}/datasets/${code}-counties`,
      })),
    },
  }
}

/**
 * Generate national dataset schema containing all states
 *
 * @returns National dataset schema object
 */
export function generateNationalDatasetSchema() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://riverviewassetsrecoverygroup.com'

  return {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    '@id': `${baseUrl}/datasets/national-counties#dataset`,
    name: 'National County Surplus Funds Recovery Data',
    description: 'Comprehensive dataset of counties across 12 states including surplus funds recovery deadlines, courthouse information, and population data. Covers Florida, Texas, Georgia, Alabama, North Carolina, South Carolina, Tennessee, Louisiana, Virginia, Ohio, California, and Colorado.',
    url: `${baseUrl}/datasets/national-counties`,
    identifier: 'national-counties-surplus-data',
    keywords: [
      'surplus funds',
      'tax deed surplus',
      'foreclosure surplus',
      'county deadlines',
      'courthouse information',
      'population data',
      'national',
      'nationwide',
      'multi-state',
      'overage funds',
      'excess proceeds',
      'Florida',
      'Texas',
      'Georgia',
      'Alabama',
      'North Carolina',
      'South Carolina',
      'Tennessee',
      'Louisiana',
      'Virginia',
      'Ohio',
      'California',
      'Colorado',
    ],
    license: 'https://creativecommons.org/licenses/by/4.0/',
    creator: {
      '@type': 'Organization',
      '@id': `${baseUrl}#organization`,
      name: 'Riverview Assets Recovery',
      url: baseUrl,
      telephone: '+1-813-444-4241',
      email: 'contact@riverviewassetsrecoverygroup.com',
    },
    provider: {
      '@type': 'Organization',
      '@id': `${baseUrl}#organization`,
      name: 'Riverview Assets Recovery',
      url: baseUrl,
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${baseUrl}#organization`,
      name: 'Riverview Assets Recovery',
      url: baseUrl,
    },
    temporalCoverage: '2024/2025',
    spatialCoverage: {
      '@type': 'Place',
      name: 'United States (12 States)',
      geo: {
        '@type': 'GeoShape',
        box: 'SW: 25.0,-125.0 NE: 42.0,-75.0',
      },
    },
    distribution: [
      {
        '@type': 'DataDownload',
        name: 'National County Data JSON',
        description: 'Download comprehensive county data for all 12 states including deadlines, courthouse information, and population statistics.',
        encodingFormat: 'application/json',
        contentUrl: `${baseUrl}/api/datasets/national-counties.json`,
        contentSize: '2.5 MB',
      },
    ],
    variableMeasured: [
      {
        '@type': 'PropertyValue',
        name: 'population',
        description: 'County population count',
        propertyType: 'Integer',
      },
      {
        '@type': 'PropertyValue',
        name: 'taxDeedSurplusDeadline',
        description: 'Tax deed surplus claim deadline',
        propertyType: 'Text',
      },
      {
        '@type': 'PropertyValue',
        name: 'foreclosureSurplusDeadline',
        description: 'Foreclosure surplus claim deadline',
        propertyType: 'Text',
      },
      {
        '@type': 'PropertyValue',
        name: 'claimWindow',
        description: 'General claim window period',
        propertyType: 'Text',
      },
      {
        '@type': 'PropertyValue',
        name: 'courthouseAddress',
        description: 'Courthouse street address',
        propertyType: 'Text',
      },
      {
        '@type': 'PropertyValue',
        name: 'courthousePhone',
        description: 'Courthouse contact phone number',
        propertyType: 'Text',
      },
    ],
    about: {
      '@type': 'Thing',
      name: 'Surplus Funds Recovery',
      description: 'Legal process for recovering excess funds from property tax deed sales and foreclosure auctions',
    },
    includedInDataCatalog: {
      '@type': 'DataCatalog',
      name: 'Riverview Assets Recovery County Data Catalog',
      url: `${baseUrl}/datasets`,
    },
  }
}
