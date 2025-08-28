import { Metadata } from "next"
import { generateSEO } from "@/lib/seo"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { 
  ArrowRight, 
  MapPin, 
  Phone, 
  Clock, 
  Building2, 
  Scale, 
  CheckCircle,
  Calendar,
  Users,
  DollarSign
} from "lucide-react"

export const metadata: Metadata = generateSEO({
  title: "Recover Surplus Funds in Okaloosa County, FL - Expert Recovery Services",
  description: "Professional surplus funds recovery in Okaloosa County, Florida. Expert assistance with tax deed sales, foreclosure surplus, and county-specific procedures. Free consultation available.",
  path: "/counties/okaloosa",
  keywords: [
    "Okaloosa County surplus funds",
    "Crestview surplus recovery",
    "Okaloosa County tax deed surplus",
    "foreclosure surplus Okaloosa",
    "surplus funds recovery Fort Walton Beach FL",
    "Okaloosa County courthouse surplus",
    "Destin surplus funds",
    "Niceville surplus recovery",
    "Emerald Coast surplus funds"
  ]
})

const countyInfo = {
  name: "Okaloosa County",
  seat: "Crestview",
  population: "222,464",
  clerk: "Brad E. Embry",
  courthouse: "101 E James Lee Blvd, Crestview, FL 32536",
  phone: "(850) 689-5000",
  website: "okaloosaclerk.com",
  establishedYear: "1915",
  area: "1,082 sq miles",
  majorCities: ["Crestview", "Fort Walton Beach", "Destin", "Niceville", "Mary Esther", "Valparaiso", "Shalimar", "Laurel Hill"],
  neighboringCounties: ["Santa Rosa", "Walton", "Escambia"]
}

const deadlines = {
  taxDeed: "3 years from date of tax deed sale",
  foreclosure: "Varies - typically 120 days to 2 years", 
  sheriffSale: "Contact clerk within 10 days of discovery",
  generalRule: "Act immediately upon discovery"
}

const faqs = [
  {
    question: "How long do I have to claim surplus funds in Okaloosa County?",
    answer: "For tax deed sales, you have 3 years from the date of the tax deed sale. For foreclosure surplus, deadlines vary but are typically between 120 days to 2 years. Sheriff's sales require immediate action - contact the clerk within 10 days of discovery. Okaloosa County has organized procedures with strict deadline enforcement."
  },
  {
    question: "Where is the Okaloosa County Courthouse located?",
    answer: "The Okaloosa County Courthouse is located at 101 E James Lee Blvd, Crestview, FL 32536. The Clerk's office handles surplus fund claims and can be reached at (850) 689-5000. Office hours are typically Monday-Friday, 8:00 AM to 5:00 PM."
  },
  {
    question: "What makes Okaloosa County surplus recovery unique?",
    answer: "Okaloosa County combines military presence from Eglin Air Force Base, beautiful Emerald Coast beaches, and growing communities. The county serves military families, beach property investors, and tourists, creating diverse surplus recovery opportunities from beach properties to military housing."
  },
  {
    question: "How much are surplus funds typically worth in Okaloosa County?",
    answer: "Okaloosa County surplus funds vary based on property location and type. Beach properties in Destin and Fort Walton Beach often have higher values, while inland properties and military housing may have smaller but still significant surplus amounts, typically ranging from hundreds to tens of thousands of dollars."
  },
  {
    question: "Can I claim surplus funds if I live outside Okaloosa County or am military?",
    answer: "Yes, you can claim surplus funds regardless of where you currently live or if you{\"'\"}re active military stationed elsewhere. Many Okaloosa County property owners are military families who have relocated or beach property investors from other states. We assist clients nationwide, including active military, in recovering their Okaloosa County surplus funds."
  },
  {
    question: "What about surplus from beach properties and vacation rentals?",
    answer: "Okaloosa County{\"'\"}s Emerald Coast beaches, including Destin and Fort Walton Beach, attract significant vacation rental investment. When these high-value beach properties face tax issues or foreclosure, they frequently generate substantial surplus funds due to the premium coastal real estate market and tourism demand."
  }
]

const processSteps = [
  {
    step: 1,
    title: "Property Research",
    description: "We search Okaloosa County records to identify surplus funds tied to your former property, including beach properties and military housing."
  },
  {
    step: 2,
    title: "Documentation Preparation", 
    description: "We prepare all required forms and gather necessary supporting documents specific to Okaloosa County's organized procedures, accommodating military documentation."
  },
  {
    step: 3,
    title: "Crestview Courthouse Filing",
    description: "We file your claim with the Okaloosa County Clerk's office in Crestview and track the processing status through completion."
  },
  {
    step: 4,
    title: "Fund Recovery",
    description: "Once approved, we ensure you receive your surplus funds promptly and securely, coordinating with military addresses if needed."
  }
]

// Schema markup for local SEO and FAQ
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "name": "Surplus Funds Recovery in Okaloosa County, FL",
      "description": "Professional surplus funds recovery services for Okaloosa County, Florida including tax deed surplus and foreclosure surplus recovery for military families and Emerald Coast beach properties.",
      "provider": {
        "@type": "Organization",
        "name": "Riverview Assets Recovery",
        "url": "https://riverviewassetsrecoverygroup.com",
        "telephone": "+1-813-444-4241"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Okaloosa County, Florida"
      },
      "serviceType": "Surplus Funds Recovery",
      "url": "https://riverviewassetsrecoverygroup.com/counties/okaloosa"
    },
    {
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
  ]
}

export default function OkaloosaCountyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-900 to-blue-700 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Recover Surplus Funds in Okaloosa County, FL
              </h1>
              <p className="mt-6 text-lg leading-8 text-blue-100">
                Expert surplus funds recovery services in Okaloosa County, Florida{"'"}s Emerald Coast region. Specializing in 
                military family properties, beach investments, and navigating Okaloosa County{"'"}s organized procedures.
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
                Okaloosa County Quick Facts
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Essential information for surplus funds recovery in Okaloosa County, Florida{"'"}s Emerald Coast.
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

        {/* Okaloosa County Specifics */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Why Okaloosa County Expertise Matters
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Home to Eglin Air Force Base and the world-famous Emerald Coast beaches, Okaloosa County has unique military and tourism-driven surplus opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Military & Beach Dynamics
                </h3>
                <div className="space-y-4">
                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Military Family Properties</h4>
                      <p className="text-gray-600">Eglin Air Force Base creates unique opportunities with military families who relocate, often leaving properties behind that can face tax issues.</p>
                    </div>
                  </div>
                  
                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Emerald Coast Beach Properties</h4>
                      <p className="text-gray-600">Destin and Fort Walton Beach properties benefit from world-class beaches and tourism, creating premium surplus opportunities from vacation rentals and beach homes.</p>
                    </div>
                  </div>

                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Tourism Investment Properties</h4>
                      <p className="text-gray-600">High concentration of vacation rentals and tourism properties creates frequent surplus recovery opportunities for out-of-state investors.</p>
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

        {/* Economic Factors & Market Insights */}
        <section className="py-16 sm:py-24 bg-gray-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Economic Factors & Market Insights
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Understanding Okaloosa County&apos;s military-driven economy and premier Emerald Coast tourism market dynamics.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Key Economic Drivers
                </h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Eglin Air Force Base Impact</h4>
                    <p className="text-gray-600">
                      As the largest Air Force base in the western world, Eglin AFB employs over 13,000 military and civilian personnel, 
                      creating substantial housing demand and economic stability. Military families often relocate unexpectedly, creating surplus opportunities from abandoned properties.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Tourism & Beach Economy</h4>
                    <p className="text-gray-600">
                      The Emerald Coast beaches attract over 4 million annual visitors, generating $2.2 billion in tourism revenue. 
                      This creates strong vacation rental markets in Destin and Fort Walton Beach, driving property values and surplus potential.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Defense Contracting Industry</h4>
                    <p className="text-gray-600">
                      Hundreds of defense contractors support Eglin AFB operations, creating a stable professional workforce. 
                      Contract changes and relocations can lead to property abandonment and subsequent tax issues with surplus recovery potential.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Market Challenges & Opportunities
                </h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Military Relocations</h4>
                    <p className="text-gray-600">
                      Frequent military Permanent Change of Station (PCS) moves create unique challenges for property ownership. 
                      Some military families struggle to manage properties remotely, leading to tax delinquency and foreclosure situations with significant surplus potential.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Beach Property Investment Cycles</h4>
                    <p className="text-gray-600">
                      Vacation rental properties in Destin and Fort Walton Beach experience cyclical ownership changes as investors 
                      enter and exit the market. Market downturns can lead to overleveraged properties facing foreclosure with substantial surplus amounts.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Hurricane Risk Management</h4>
                    <p className="text-gray-600">
                      Coastal properties face hurricane risks that can strain owner finances through insurance costs and damage recovery. 
                      Some owners abandon hurricane-damaged properties, creating tax deed sale opportunities with significant surplus potential.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Okaloosa County Statistics & Trends */}
        <section className="py-16 bg-gray-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Emerald Coast Property Market Trends
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                How Okaloosa County{"'"}s military presence and Emerald Coast beaches influence property sales and surplus fund availability.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-orange-600 mb-2">$25K - $150K</div>
                <p className="text-gray-600 font-medium">Typical Surplus Range</p>
                <p className="text-sm text-gray-500 mt-2">Military and Emerald Coast beach properties</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-orange-600 mb-2">23%</div>
                <p className="text-gray-600 font-medium">Military Personnel</p>
                <p className="text-sm text-gray-500 mt-2">Drives stable housing demand</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-orange-600 mb-2">222K+</div>
                <p className="text-gray-600 font-medium">County Population</p>
                <p className="text-sm text-gray-500 mt-2">Growing military and tourism community</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-orange-600 mb-2">1915</div>
                <p className="text-gray-600 font-medium">County Established</p>
                <p className="text-sm text-gray-500 mt-2">Historic Emerald Coast community</p>
              </div>
            </div>
          </div>
        </section>

        {/* Neighborhood-Specific Information */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Okaloosa County Communities We Serve
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Each area in Okaloosa County has unique characteristics affecting surplus fund recovery potential.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Destin</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• World-famous fishing village turned resort</li>
                  <li>• Luxury beachfront condominiums</li>
                  <li>• HarborWalk Village development</li>
                  <li>• Premium vacation rental properties</li>
                  <li>• Gulf front luxury developments</li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Fort Walton Beach</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Military community hub near Eglin AFB</li>
                  <li>• The Boardwalk entertainment district</li>
                  <li>• Beachfront residential properties</li>
                  <li>• Military family housing areas</li>
                  <li>• Established residential neighborhoods</li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Crestview</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• County seat and government center</li>
                  <li>• Blackwater River access properties</li>
                  <li>• New residential developments</li>
                  <li>• Military contractor housing</li>
                  <li>• Historic downtown commercial area</li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Niceville</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Affluent community near Eglin AFB</li>
                  <li>• Twin Cities area with Valparaiso</li>
                  <li>• Rocky Bayou waterfront access</li>
                  <li>• Upscale military housing</li>
                  <li>• Military officer neighborhoods</li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Mary Esther & Shalimar</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Military communities adjacent to base</li>
                  <li>• Established military family housing</li>
                  <li>• Convenient Eglin AFB access</li>
                  <li>• Base housing and off-base rentals</li>
                  <li>• Military support service areas</li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Baker & Laurel Hill</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Rural communities north of Crestview</li>
                  <li>• Agricultural and rural properties</li>
                  <li>• Traditional small-town character</li>
                  <li>• Affordable rural residential</li>
                  <li>• Expanding growth corridor areas</li>
                </ul>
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
                  Okaloosa County Courthouse Information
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
                  Major Cities in Okaloosa County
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
                Okaloosa County surplus fund deadlines are strictly enforced. Missing a deadline means 
                permanent loss of your money to the county. Don{"'"}t lose your Emerald Coast surplus!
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

        {/* FAQ Section */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Okaloosa County Surplus Funds FAQ
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Common questions about recovering surplus funds in Okaloosa County, Florida{"'"}s military and coastal region.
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
                Our Okaloosa County Recovery Services
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Specialized surplus funds recovery services for military families and Emerald Coast beach properties.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <DollarSign className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Tax Deed Surplus Recovery</h3>
                <p className="text-gray-600 mb-4">
                  Recover surplus funds from Okaloosa County tax deed sales. We handle all paperwork and county procedures including military and beach properties.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services/tax-deed-surplus">Learn More</Link>
                </Button>
              </div>
              
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Scale className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Foreclosure Surplus Recovery</h3>
                <p className="text-gray-600 mb-4">
                  Navigate Okaloosa County{"'"}s foreclosure surplus procedures. Specialized expertise in military family and beach property recovery.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services/foreclosure-surplus">Learn More</Link>
                </Button>
              </div>
              
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <CheckCircle className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Full Recovery Service</h3>
                <p className="text-gray-600 mb-4">
                  Complete end-to-end surplus recovery for all Okaloosa County property types. From research to check delivery.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services/full-recovery">Learn More</Link>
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
                Don{"'"}t Let Okaloosa County Keep Your Emerald Coast Surplus
              </h2>
              <p className="text-blue-100 mb-8 text-lg">
                If you lost property to tax sale or foreclosure in Okaloosa County, you may be entitled to substantial surplus funds. 
                Our experts know the county{"'"}s procedures and specialize in military family and beach property recovery.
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
                <p>✓ Okaloosa County procedure experts</p>
                <p>✓ Military family and beach property specialists</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}