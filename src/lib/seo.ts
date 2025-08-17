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
  telephone: "+1-XXX-XXX-XXXX", // TODO: Add actual phone number
  email: "contact@riverviewassetsrecoverygroup.com", // TODO: Add actual email
  address: {
    "@type": "PostalAddress",
    addressRegion: "FL",
    addressCountry: "US"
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