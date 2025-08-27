import { Metadata } from "next"

interface SEOProps {
  title: string
  description: string
  path: string
  keywords?: string[]
  noIndex?: boolean
  canonical?: string
}

export function generateSEO({
  title,
  description,
  path,
  keywords = [],
  noIndex = false,
  canonical
}: SEOProps): Metadata {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://riverviewassetsrecoverygroup.com"
  const fullUrl = `${baseUrl}${path}`
  const canonicalUrl = canonical || fullUrl

  const defaultKeywords = [
    "surplus funds recovery",
    "florida surplus funds",
    "tax deed surplus",
    "foreclosure surplus",
    "riverview assets recovery"
  ]

  const allKeywords = Array.from(new Set([...defaultKeywords, ...keywords]))

  return {
    title,
    description,
    keywords: allKeywords.join(", "),
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
      },
    },
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: fullUrl,
      title,
      description,
      siteName: "Riverview Assets Recovery",
      images: [
        {
          url: `${baseUrl}/images/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: title,
        },
        {
          url: `${baseUrl}/images/favicon.webp`,
          width: 32,
          height: 32,
          alt: "Riverview Assets Recovery Logo",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${baseUrl}/images/og-image.jpg`],
    },
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION,
    },
  }
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://riverviewassetsrecoverygroup.com/#organization",
  name: "Riverview Assets Recovery",
  description: "Professional surplus funds recovery services in Florida. We help former property owners recover surplus funds from tax deed sales and foreclosures.",
  url: "https://riverviewassetsrecoverygroup.com",
  telephone: "+1-813-444-4241",
  email: "contact@riverviewassetsrecoverygroup.com",
  logo: {
    "@type": "ImageObject",
    url: "https://riverviewassetsrecoverygroup.com/images/favicon.webp",
    width: "32",
    height: "32"
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Riverview",
    addressRegion: "FL",
    addressCountry: "US",
    postalCode: "33578"
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "27.8663",
    longitude: "-82.3265"
  },
  openingHours: [
    "Mo-Fr 08:00-18:00"
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+1-813-444-4241",
    contactType: "customer service",
    availableLanguage: ["English", "Spanish"]
  },
  areaServed: {
    "@type": "State",
    name: "Florida"
  },
  serviceType: "Surplus Funds Recovery",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Surplus Recovery Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Tax Deed Surplus Recovery",
          description: "Recovery of surplus funds from tax deed sales"
        }
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Foreclosure Surplus Recovery",
          description: "Recovery of surplus funds from foreclosure sales"
        }
      }
    ]
  },
  founder: {
    "@type": "Person",
    name: "Chris Njonjo"
  }
}