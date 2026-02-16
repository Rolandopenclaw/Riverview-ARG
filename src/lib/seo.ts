import { Metadata } from "next"

interface SEOProps {
  title: string
  description: string
  path: string
  keywords?: string[]
  noIndex?: boolean
  canonical?: string
  type?: "website" | "article"
  publishDate?: string
  modifiedDate?: string
  author?: string
  category?: string
  readTime?: string
}

export function generateSEO({
  title,
  description,
  path,
  keywords = [],
  noIndex = false,
  canonical,
  type = "website",
  publishDate,
  modifiedDate,
  author,
  category,
  readTime // eslint-disable-line @typescript-eslint/no-unused-vars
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
      type: type === "article" ? "article" : "website",
      locale: "en_US",
      url: fullUrl,
      title,
      description,
      siteName: "Riverview Assets Recovery",
      images: [
        {
          url: type === "article"
            ? `${baseUrl}/images/blog-og-image.jpg`
            : `${baseUrl}/images/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      ...(type === "article" && {
        publishedTime: publishDate,
        modifiedTime: modifiedDate || publishDate,
        authors: [author || "Riverview Assets Recovery"],
        section: category,
        tags: keywords,
      }),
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

export function generateArticleSchema({
  headline,
  description,
  author,
  publishDate,
  modifiedDate,
  url,
  category,
  keywords,
  readTime
}: {
  headline: string
  description: string
  author: string
  publishDate: string
  modifiedDate?: string
  url: string
  category: string
  keywords: string[]
  readTime: string
}) {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://riverviewassetsrecoverygroup.com"
  
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline,
    description,
    author: {
      "@type": "Organization",
      name: author,
      url: baseUrl
    },
    publisher: {
      "@type": "Organization",
      name: "Riverview Assets Recovery",
      url: baseUrl,
      logo: {
        "@type": "ImageObject",
        url: `${baseUrl}/images/favicon.webp`,
        width: 32,
        height: 32
      }
    },
    datePublished: publishDate,
    dateModified: modifiedDate || publishDate,
    url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url
    },
    image: {
      "@type": "ImageObject",
      url: `${baseUrl}/images/blog-og-image.jpg`,
      width: 1200,
      height: 630
    },
    articleSection: category,
    keywords: keywords.join(", "),
    timeRequired: readTime,
    about: {
      "@type": "Thing",
      name: "Surplus Funds Recovery",
      description: "Information about surplus funds recovery in Florida"
    },
    isPartOf: {
      "@type": "Blog",
      name: "Surplus Funds Recovery Blog",
      url: `${baseUrl}/blog`
    }
  }
}

/**
 * Generate BreadcrumbList schema for blog posts
 * Feature #20: Implement Article Breadcrumb Schema
 *
 * @param options - Breadcrumb options
 * @returns BreadcrumbList schema object
 */
export function generateBreadcrumbSchema({
  blogTitle,
  blogUrl,
  category,
  categoryUrl,
  articleTitle,
  articleUrl
}: {
  blogTitle: string
  blogUrl: string
  category?: string
  categoryUrl?: string
  articleTitle: string
  articleUrl: string
}) {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://riverviewassetsrecoverygroup.com"

  // Build breadcrumb items
  const breadcrumbList = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: baseUrl
    },
    {
      "@type": "ListItem",
      position: 2,
      name: blogTitle,
      item: `${baseUrl}${blogUrl}`
    }
  ]

  // Add category if provided
  if (category && categoryUrl) {
    breadcrumbList.push({
      "@type": "ListItem",
      position: 3,
      name: category,
      item: `${baseUrl}${categoryUrl}`
    })

    // Add article
    breadcrumbList.push({
      "@type": "ListItem",
      position: 4,
      name: articleTitle,
      item: `${baseUrl}${articleUrl}`
    })
  } else {
    // Add article directly after blog
    breadcrumbList.push({
      "@type": "ListItem",
      position: 3,
      name: articleTitle,
      item: `${baseUrl}${articleUrl}`
    })
  }

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbList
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