import { Metadata } from "next"
import { generateSEO } from "@/lib/seo"
import { generateCountyLocalBusinessSchema } from "@/lib/schema"
import { generateHreflangTags, hreflangToMetadata } from "@/lib/hreflang"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CourthouseImage, GoogleMapsEmbed } from "@/components/county"
import {
  ArrowRight,
  MapPin,
  Phone,
  Clock,
  Building2,
  Scale,
  CheckCircle,
  Users,
  DollarSign,
  Calendar
} from "lucide-react"

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://riverviewassetsrecoverygroup.com"
const currentPath = "/counties/miami-dade"

export const metadata: Metadata = {
  ...generateSEO({
    title: "Recover Surplus Funds in Miami-Dade County, FL - Expert Recovery Services",
    description: "Professional surplus funds recovery in Miami-Dade County, Florida. Expert assistance with tax deed sales, foreclosure surplus, and county-specific procedures. Free consultation available.",
    path: currentPath,
    keywords: [
      "Miami-Dade County surplus funds",
      "Miami surplus recovery",
      "Miami-Dade County tax deed surplus",
      "foreclosure surplus Miami-Dade",
      "surplus funds recovery Miami FL",
      "Miami-Dade County courthouse surplus",
      "Doral surplus funds",
      "Hialeah surplus recovery",
      "Homestead surplus funds"
    ]
  }),
  // Add hreflang tags for regional content
  alternates: {
    canonical: `${baseUrl}${currentPath}`,
    ...hreflangToMetadata(generateHreflangTags(currentPath, 'fl')).languages,
  },
}

const countyInfo = {
  name: "Miami-Dade County",
  seat: "Miami",
  population: "2.7M",
  clerk: "Juan C. Fernandez-Barquin",
  courthouse: "73 W Flagler St, Miami, FL 33130",
  phone: "(305) 275-1155",
  website: "miami-dadeclerk.com",
  establishedYear: "1836",
  area: "2,431 sq miles",
  majorCities: ["Miami", "Miami Beach", "Hialeah", "Homestead", "Coral Gables", "Doral", "Aventura", "Palmetto Bay"],
  neighboringCounties: ["Broward", "Monroe", "Collier"]
}

const deadlines = {
  taxDeed: "3 years from date of tax deed sale",
  foreclosure: "Varies - typically 120 days to 2 years", 
  sheriffSale: "Contact clerk within 10 days of discovery",
  generalRule: "Act immediately upon discovery"
}

const faqs = [
  {
    question: "How long do I have to claim surplus funds in Miami-Dade County?",
    answer: "For tax deed sales, you have 3 years from the date of the tax deed sale. For foreclosure surplus, deadlines vary but are typically between 120 days to 2 years. Sheriff's sales require immediate action - contact the clerk within 10 days of discovery. Miami-Dade County strictly enforces these deadlines due to high volume."
  },
  {
    question: "Where is the Miami-Dade County Courthouse located?",
    answer: "The Miami-Dade County Courthouse is located at 73 W Flagler St, Miami, FL 33130. The Clerk's office handles surplus fund claims and can be reached at (305) 275-1155. Office hours are typically Monday-Friday, 8:00 AM to 5:00 PM."
  },
  {
    question: "What makes Miami-Dade County surplus recovery unique?",
    answer: "Miami-Dade County has the highest property values in Florida, leading to larger surplus amounts. The county also has a high volume of international real estate transactions, foreclosures related to luxury properties, and complex ownership structures that require specialized expertise."
  },
  {
    question: "How much are surplus funds typically worth in Miami-Dade County?",
    answer: "Miami-Dade County typically has the highest surplus amounts in Florida. Surplus funds can range from thousands to hundreds of thousands of dollars, particularly for waterfront properties, commercial real estate, and luxury residential properties in areas like Miami Beach, Coral Gables, and Brickell."
  },
  {
    question: "Can I claim surplus funds if I live outside Miami-Dade County or outside the US?",
    answer: "Yes, you can claim surplus funds regardless of where you currently live, including international residents. Many Miami-Dade property owners are international investors. We assist clients worldwide in recovering their Miami-Dade County surplus funds."
  },
  {
    question: "What's special about luxury property surplus in Miami-Dade County?",
    answer: "Luxury properties in Miami-Dade often generate substantial surplus funds due to high market values. Waterfront condos, commercial properties, and international investment properties frequently have significant surplus amounts when sold at tax deed or foreclosure sales."
  }
]

const processSteps = [
  {
    step: 1,
    title: "Property Research",
    description: "We search Miami-Dade County records to identify surplus funds tied to your former property, including luxury and international properties."
  },
  {
    step: 2,
    title: "Documentation Preparation", 
    description: "We prepare all required forms and gather necessary supporting documents specific to Miami-Dade County's high-volume procedures."
  },
  {
    step: 3,
    title: "Downtown Miami Filing",
    description: "We file your claim with the Miami-Dade County Clerk's office and navigate the complex processing system for timely results."
  },
  {
    step: 4,
    title: "Fund Recovery",
    description: "Once approved, we ensure you receive your surplus funds promptly and securely, regardless of the amount size."
  }
]

// Schema markup for local SEO and FAQ - using new schema library
const countySchema = generateCountyLocalBusinessSchema('fl', 'Miami-Dade')
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqs.map(faq => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer
    }
  }))
}

export default function MiamiDadeCountyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(countySchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      
      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-900 to-blue-700 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Recover Surplus Funds in Miami-Dade County, FL
              </h1>
              <p className="mt-6 text-lg leading-8 text-blue-100">
                Expert surplus funds recovery services in Miami-Dade County, Florida{"'"}s largest county. Specializing in 
                luxury property surplus, international real estate, and navigating Miami-Dade{"'"}s complex procedures.
              </p>
              <div className="mt-10 flex items-center justify-center gap-x-6">
                <Button size="lg" variant="cta" asChild>
                  <Link href="/eligibility-checker">
                    Check Your Eligibility
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="phone" asChild>
                  <Link href="tel:+1-813-444-4241">
                    <Phone className="mr-2 h-4 w-4" />
                    Call (813) 444-4241
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* County Quick Facts */}
        <section className="py-16 bg-blue-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Miami-Dade County Quick Facts
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Essential information for surplus funds recovery in Miami-Dade County, Florida{"'"}s largest county.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div className="text-center">
                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <MapPin className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                  <h3 className="text-lg font-semibold text-gray-900">County Seat</h3>
                  <p className="text-gray-600">{countyInfo.seat}</p>
                  <p className="text-sm text-gray-500">Population: {countyInfo.population}</p>
                </div>
              </div>

              <div className="text-center">
                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <Building2 className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                  <h3 className="text-lg font-semibold text-gray-900">County Clerk</h3>
                  <p className="text-gray-600">{countyInfo.clerk}</p>
                  <p className="text-sm text-gray-500">{countyInfo.phone}</p>
                </div>
              </div>

              <div className="text-center">
                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <Clock className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                  <h3 className="text-lg font-semibold text-gray-900">Tax Deed Deadline</h3>
                  <p className="text-gray-600">{deadlines.taxDeed}</p>
                  <p className="text-sm text-gray-500">From sale date</p>
                </div>
              </div>

              <div className="text-center">
                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <Scale className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                  <h3 className="text-lg font-semibold text-gray-900">Established</h3>
                  <p className="text-gray-600">{countyInfo.establishedYear}</p>
                  <p className="text-sm text-gray-500">{countyInfo.area}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Courthouse Visuals - Image & Map */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Visit the Miami-Dade County Courthouse
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                View the courthouse and get interactive directions to the Miami-Dade County Clerk&apos;s office.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              {/* Courthouse Image */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Miami-Dade County Courthouse</h3>
                <CourthouseImage
                  src="/images/courthouses/miami-dade-county-courthouse.jpg"
                  alt="Miami-Dade County Courthouse building located at 73 W Flagler St, Miami, FL"
                  countyName="Miami-Dade"
                  className="w-full h-80"
                  priority={true}
                />
                <p className="mt-4 text-sm text-gray-600">
                  The historic Miami-Dade County Courthouse in downtown Miami handles all surplus fund claims and county court proceedings.
                </p>
              </div>

              {/* Interactive Map */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Interactive Location Map</h3>
                <GoogleMapsEmbed
                  countyName="Miami-Dade"
                  courthouseAddress="73 W Flagler St, Miami, FL 33130"
                  coordinates={{ lat: 25.7617, lng: -80.1918 }}
                  className="h-80"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Miami-Dade County Specifics */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Why Miami-Dade County Expertise Matters
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                As Florida{"'"}s largest county with the highest property values, Miami-Dade has unique surplus fund opportunities and complex procedures.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Luxury Property Market Dynamics
                </h3>
                <div className="space-y-4">
                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Waterfront Properties</h4>
                      <p className="text-gray-600">Miami Beach, Brickell, and waterfront condos often generate substantial surplus funds due to premium values.</p>
                    </div>
                  </div>
                  
                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">International Real Estate</h4>
                      <p className="text-gray-600">High volume of international property ownership creates unique surplus recovery opportunities and challenges.</p>
                    </div>
                  </div>

                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Commercial Properties</h4>
                      <p className="text-gray-600">Downtown Miami{"'"}s commercial district and Brickell Avenue properties often have significant surplus amounts.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Local Recovery Process
                </h3>
                <div className="space-y-6">
                  {processSteps.map((step) => (
                    <div key={step.step} className="flex">
                      <div className="flex-shrink-0">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                          <span className="text-blue-600 font-semibold">{step.step}</span>
                        </div>
                      </div>
                      <div className="ml-4">
                        <h4 className="text-lg font-semibold text-gray-900">{step.title}</h4>
                        <p className="text-gray-600">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Courthouse & Contact Information */}
        <section className="py-16 bg-gray-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Miami-Dade County Courthouse Information
                </h3>
                <div className="bg-white rounded-lg p-6 shadow-sm space-y-4">
                  <div className="flex items-start">
                    <Building2 className="h-5 w-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900">Address</h4>
                      <p className="text-gray-600">{countyInfo.courthouse}</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <Phone className="h-5 w-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900">Clerk{"'"}s Office</h4>
                      <p className="text-gray-600">{countyInfo.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <Users className="h-5 w-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900">County Clerk</h4>
                      <p className="text-gray-600">{countyInfo.clerk}</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <Clock className="h-5 w-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900">Office Hours</h4>
                      <p className="text-gray-600">Monday - Friday: 8:00 AM - 5:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Major Cities in Miami-Dade County
                </h3>
                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <div className="grid grid-cols-2 gap-4">
                    {countyInfo.majorCities.map((city) => (
                      <div key={city} className="flex items-center">
                        <MapPin className="h-4 w-4 text-blue-600 mr-2" />
                        <span className="text-gray-700">{city}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <h4 className="font-semibold text-gray-900 mb-3">Neighboring Counties</h4>
                    <div className="flex flex-wrap gap-2">
                      {countyInfo.neighboringCounties.map((county) => (
                        <span key={county} className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800">
                          {county}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Critical Deadlines Warning */}
        <section className="py-16 bg-red-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="bg-red-100 rounded-full p-3 w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                <Calendar className="h-8 w-8 text-red-600" />
              </div>
              <h2 className="text-3xl font-bold text-red-900 mb-4">
                Critical Deadline Warning
              </h2>
              <p className="text-lg text-red-800 mb-6">
                Miami-Dade County surplus fund deadlines are strictly enforced due to high volume. Missing a deadline means 
                permanent loss of your money to the county. Don{"'"}t lose your Miami surplus!
              </p>
              
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-8">
                <div className="bg-white rounded-lg p-4 border border-red-200">
                  <h3 className="font-semibold text-red-900 mb-2">Tax Deed Sales</h3>
                  <p className="text-red-700 text-sm">{deadlines.taxDeed}</p>
                </div>
                <div className="bg-white rounded-lg p-4 border border-red-200">
                  <h3 className="font-semibold text-red-900 mb-2">Foreclosure Sales</h3>
                  <p className="text-red-700 text-sm">{deadlines.foreclosure}</p>
                </div>
                <div className="bg-white rounded-lg p-4 border border-red-200">
                  <h3 className="font-semibold text-red-900 mb-2">Sheriff{"'"}s Sales</h3>
                  <p className="text-red-700 text-sm">{deadlines.sheriffSale}</p>
                </div>
              </div>

              <Button size="lg" variant="cta" asChild className="bg-red-600 hover:bg-red-700">
                <Link href="/eligibility-checker">
                  Check Your Eligibility Today
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Miami International & Luxury Market */}
        <section className="py-16 sm:py-24 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Miami-Dade International Luxury Market Insights  
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Understanding South Florida{"'"}s international gateway and how global investment, luxury real estate, and diverse economy create exceptional surplus fund opportunities in Miami-Dade County.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Major International Landmarks</h3>
                <div className="space-y-4">
                  <div className="bg-pink-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">South Beach & Art Deco District</h4>
                    <p className="text-gray-600">World-famous luxury hotels, condos, and commercial properties generate the highest surplus fund amounts in Florida due to international investment and premium values.</p>
                  </div>
                  
                  <div className="bg-pink-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Brickell Financial District</h4>
                    <p className="text-gray-600">International banking and high-rise luxury condominiums create substantial surplus opportunities from both residential and commercial foreclosures.</p>
                  </div>

                  <div className="bg-pink-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Port of Miami</h4>
                    <p className="text-gray-600">Major cruise and cargo port drives commercial real estate values, with hospitality, logistics, and maritime properties offering significant surplus potential.</p>
                  </div>

                  <div className="bg-pink-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Miami International Airport</h4>
                    <p className="text-gray-600">Gateway to Latin America supports commercial developments, hotels, and international business properties with substantial surplus recovery potential.</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">International Legal Considerations</h3>
                <div className="space-y-4">
                  <div className="border-l-4 border-pink-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Florida Statute 197.582</h4>
                    <p className="text-gray-600">Miami-Dade handles the highest-value surplus cases in Florida, requiring specialized procedures for international owners and luxury properties.</p>
                  </div>

                  <div className="border-l-4 border-pink-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">International Property Ownership</h4>
                    <p className="text-gray-600">Extensive international ownership requires translation services, consulate coordination, and specialized legal procedures for surplus recovery.</p>
                  </div>

                  <div className="border-l-4 border-pink-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Ultra-High Value Verification</h4>
                    <p className="text-gray-600">Luxury properties worth millions require enhanced identity verification and anti-fraud measures due to extremely high surplus amounts.</p>
                  </div>

                  <div className="border-l-4 border-pink-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Multi-Language Documentation</h4>
                    <p className="text-gray-600">Surplus claims often require Spanish translation and may involve Portuguese, French, or other languages for international property owners.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Miami-Dade Market Statistics */}
        <section className="py-16 bg-gray-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Miami International Market Statistics
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                How international investment, luxury real estate, and global business drive the highest surplus fund values in Florida.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-pink-600 mb-2">$50K - $500K+</div>
                <p className="text-gray-600 font-medium">Typical Surplus Range</p>
                <p className="text-sm text-gray-500 mt-2">Highest values in Florida</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-pink-600 mb-2">2.7M</div>
                <p className="text-gray-600 font-medium">County Population</p>
                <p className="text-sm text-gray-500 mt-2">Most populous in Florida</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-pink-600 mb-2">$890K</div>
                <p className="text-gray-600 font-medium">Median Home Value</p>
                <p className="text-sm text-gray-500 mt-2">International luxury market</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-pink-600 mb-2">40%</div>
                <p className="text-gray-600 font-medium">International Buyers</p>
                <p className="text-sm text-gray-500 mt-2">Global investment hub</p>
              </div>
            </div>
          </div>
        </section>

        {/* Miami-Dade Communities */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Miami-Dade Communities We Serve
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Each Miami-Dade community offers distinct international market characteristics and exceptional surplus recovery opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              <div className="bg-pink-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Miami Beach & South Beach</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Ultra-luxury oceanfront condominiums</li>
                  <li>• Art Deco historic luxury hotels</li>
                  <li>• International investment properties</li>
                  <li>• Luxury retail and entertainment venues</li>
                  <li>• Celebrity and high-net-worth residences</li>
                </ul>
              </div>

              <div className="bg-pink-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Brickell & Downtown Miami</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• International banking district towers</li>
                  <li>• Ultra-high-rise luxury condominiums</li>
                  <li>• Corporate headquarters properties</li>
                  <li>• Mixed-use luxury developments</li>
                  <li>• International business centers</li>
                </ul>
              </div>

              <div className="bg-pink-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Coral Gables</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Mediterranean revival luxury estates</li>
                  <li>• Historic luxury residential districts</li>
                  <li>• Upscale commercial and office properties</li>
                  <li>• International corporate campuses</li>
                  <li>• Luxury shopping and dining districts</li>
                </ul>
              </div>

              <div className="bg-pink-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Biscayne</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Exclusive island luxury developments</li>
                  <li>• Waterfront estates and mansions</li>
                  <li>• Resort and spa luxury properties</li>
                  <li>• International family compounds</li>
                  <li>• Premium vacation rental investments</li>
                </ul>
              </div>

              <div className="bg-pink-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Aventura & North Miami</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• International luxury shopping centers</li>
                  <li>• High-rise luxury condominiums</li>
                  <li>• Resort-style master communities</li>
                  <li>• International business parks</li>
                  <li>• Luxury hospitality properties</li>
                </ul>
              </div>

              <div className="bg-pink-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Kendall & Southwest Miami-Dade</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Large planned luxury communities</li>
                  <li>• International family neighborhoods</li>
                  <li>• Golf course and country club developments</li>
                  <li>• Shopping and lifestyle centers</li>
                  <li>• Mixed residential and commercial growth areas</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Miami-Dade County Surplus Funds FAQ
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Common questions about surplus fund recovery in Miami-Dade County, Florida{"'"}s largest county.
              </p>
            </div>

            <div className="mx-auto max-w-4xl">
              <div className="space-y-8">
                {faqs.map((faq, index) => (
                  <div key={index} className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                      {faq.question}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Services Links */}
        <section className="py-16 bg-blue-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Our Miami-Dade County Services
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Specialized surplus recovery services for all types of property sales in Miami-Dade County{"'"}s diverse markets.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <DollarSign className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Tax Deed Surplus Recovery</h3>
                <p className="text-gray-600 mb-4">
                  Recover surplus funds from Miami-Dade County tax deed sales. We handle all paperwork and county procedures.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services/tax-deed-surplus">Learn More</Link>
                </Button>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Scale className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Foreclosure Surplus Recovery</h3>
                <p className="text-gray-600 mb-4">
                  Professional assistance with foreclosure surplus claims in Miami-Dade County courts and clerk offices.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services/foreclosure-surplus">Learn More</Link>
                </Button>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Users className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Full Recovery Service</h3>
                <p className="text-gray-600 mb-4">
                  Complete surplus fund recovery service covering all types of sales and procedures in Miami-Dade County.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services/surplus-recovery">Learn More</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-16 bg-blue-900">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold text-white mb-6">
                Don{"'"}t Let Miami-Dade County Keep Your Money
              </h2>
              <p className="text-blue-100 mb-8 text-lg">
                If you lost property to tax sale or foreclosure in Miami-Dade County, you may be entitled to substantial surplus funds. 
                Our experts know the county{"'"}s complex procedures and can help you recover what{"'"}s rightfully yours.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="cta" asChild>
                  <Link href="/eligibility-checker">
                    Free Eligibility Check
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="phone" asChild>
                  <Link href="/contact">
                    Contact Our Experts
                  </Link>
                </Button>
              </div>

              <div className="mt-8 text-sm text-blue-200 space-y-2">
                <p>✓ No upfront fees - we only get paid when you do</p>
                <p>✓ Miami-Dade County procedure experts</p>
                <p>✓ Luxury property and international client specialists</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}