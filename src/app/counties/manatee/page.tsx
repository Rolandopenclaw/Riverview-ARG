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
  Users,
  DollarSign,
  Calendar
} from "lucide-react"

export const metadata: Metadata = generateSEO({
  title: "Recover Surplus Funds in Manatee County, FL - Expert Recovery Services",
  description: "Professional surplus funds recovery in Manatee County, Florida. Expert assistance with tax deed sales, foreclosure surplus, and county-specific procedures. Free consultation available.",
  path: "/counties/manatee",
  keywords: [
    "Manatee County surplus funds",
    "Bradenton surplus recovery",
    "Manatee County tax deed surplus",
    "foreclosure surplus Manatee",
    "surplus funds recovery Ellenton FL",
    "Manatee County courthouse surplus",
    "Anna Maria Island surplus funds",
    "Palmetto surplus recovery",
    "Lakewood Ranch surplus funds"
  ]
})

const countyInfo = {
  name: "Manatee County",
  seat: "Bradenton",
  population: "399,000",
  clerk: "Angel Colonneso",
  courthouse: "1115 Manatee Ave W, Bradenton, FL 34205",
  phone: "(941) 741-4041",
  website: "manateeclerk.com",
  establishedYear: "1855",
  area: "893 sq miles",
  majorCities: ["Bradenton", "Palmetto", "Holmes Beach", "Anna Maria", "Bradenton Beach", "Longboat Key", "Ellenton", "Lakewood Ranch"],
  neighboringCounties: ["Hillsborough", "Hardee", "DeSoto", "Sarasota", "Pinellas"]
}

const deadlines = {
  taxDeed: "3 years from date of tax deed sale",
  foreclosure: "Varies - typically 120 days to 2 years", 
  sheriffSale: "Contact clerk within 10 days of discovery",
  generalRule: "Act immediately upon discovery"
}

const faqs = [
  {
    question: "How long do I have to claim surplus funds in Manatee County?",
    answer: "For tax deed sales, you have 3 years from the date of the tax deed sale. For foreclosure surplus, deadlines vary but are typically between 120 days to 2 years. Sheriff{"'"}s sales require immediate action - contact the clerk within 10 days of discovery. Manatee County has efficient procedures with strict deadline enforcement."
  },
  {
    question: "Where is the Manatee County Courthouse located?",
    answer: "The Manatee County Courthouse is located at 1115 Manatee Ave W, Bradenton, FL 34205. The Clerk{"'"}s office handles surplus fund claims and can be reached at (941) 741-4041. Office hours are typically Monday-Friday, 8:00 AM to 5:00 PM."
  },
  {
    question: "What makes Manatee County surplus recovery unique?",
    answer: "Manatee County features both luxury coastal properties on Anna Maria Island and Longboat Key, plus growing inland communities like Lakewood Ranch. The county has diverse property types from beachfront condos to master-planned communities, creating various surplus opportunities."
  },
  {
    question: "How much are surplus funds typically worth in Manatee County?",
    answer: "Manatee County surplus funds vary widely based on location. Coastal properties on Anna Maria Island and luxury developments can generate substantial surplus amounts, while inland properties may have smaller but still significant amounts, typically ranging from thousands to tens of thousands of dollars."
  },
  {
    question: "Can I claim surplus funds if I live outside Manatee County?",
    answer: "Yes, you can claim surplus funds regardless of where you currently live. Many Manatee County property owners are seasonal residents, retirees, or investors from other states. We assist clients nationwide in recovering their Manatee County surplus funds."
  },
  {
    question: "What about surplus from Anna Maria Island beachfront properties?",
    answer: "Anna Maria Island and other coastal properties in Manatee County often have premium values due to their beachfront locations and vacation rental potential. When these properties are sold at tax deed sales or foreclosure, they frequently generate substantial surplus amounts due to high property values."
  }
]

const processSteps = [
  {
    step: 1,
    title: "Property Research",
    description: "We search Manatee County records to identify surplus funds tied to your former property, including beachfront and master-planned community properties."
  },
  {
    step: 2,
    title: "Documentation Preparation", 
    description: "We prepare all required forms and gather necessary supporting documents specific to Manatee County's efficient procedures."
  },
  {
    step: 3,
    title: "Bradenton Courthouse Filing",
    description: "We file your claim with the Manatee County Clerk{"'"}s office in Bradenton and track the processing status through completion."
  },
  {
    step: 4,
    title: "Fund Recovery",
    description: "Once approved, we ensure you receive your surplus funds promptly and securely, handling both high-value coastal and inland recoveries."
  }
]

// Schema markup for local SEO and FAQ
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "name": "Surplus Funds Recovery in Manatee County, FL",
      "description": "Professional surplus funds recovery services for Manatee County, Florida including tax deed surplus and foreclosure surplus recovery for coastal and master-planned community properties.",
      "provider": {
        "@type": "Organization",
        "name": "Riverview Assets Recovery",
        "url": "https://riverviewassetsrecoverygroup.com",
        "telephone": "+1-813-444-4241"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Manatee County, Florida"
      },
      "serviceType": "Surplus Funds Recovery",
      "url": "https://riverviewassetsrecoverygroup.com/counties/manatee"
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

export default function ManateeCountyPage() {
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
                Recover Surplus Funds in Manatee County, FL
              </h1>
              <p className="mt-6 text-lg leading-8 text-blue-100">
                Expert surplus funds recovery services in Manatee County, Florida{"'"}s diverse coastal region. Specializing in 
                Anna Maria Island properties, Lakewood Ranch developments, and navigating Manatee County{"'"}s efficient procedures.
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
                Manatee County Quick Facts
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Essential information for surplus funds recovery in Manatee County, Florida{"'"}s coastal paradise.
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

        {/* Manatee County Specifics */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Why Manatee County Expertise Matters
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                With both luxury coastal properties and growing inland communities, Manatee County offers diverse property types and surplus opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Diverse Market Dynamics
                </h3>
                <div className="space-y-4">
                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Anna Maria Island Properties</h4>
                      <p className="text-gray-600">Premium beachfront properties and vacation rentals on Anna Maria Island often generate substantial surplus due to coastal location values.</p>
                    </div>
                  </div>
                  
                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Master-Planned Communities</h4>
                      <p className="text-gray-600">Lakewood Ranch and other planned communities create surplus opportunities from new construction and development investments.</p>
                    </div>
                  </div>

                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Tampa Bay Proximity</h4>
                      <p className="text-gray-600">Proximity to Tampa Bay area drives property values and creates surplus opportunities for residential and commercial properties.</p>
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
                  Manatee County Courthouse Information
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
                  Major Cities in Manatee County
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

        {/* Critical Deadline Warning */}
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
                Manatee County surplus fund deadlines are strictly enforced. Missing a deadline means 
                permanent loss of your money to the county.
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

        {/* Economic Factors & Market Insights */}
        <section className="py-16 sm:py-24 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Manatee County Property Market Insights
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Understanding Gulf Coast development and master-planned community dynamics affecting property values and surplus fund opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Major Landmarks & Economic Drivers</h3>
                <div className="space-y-4">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Anna Maria Island & Beaches</h4>
                    <p className="text-gray-600">Premium Gulf Coast barrier island with luxury beachfront properties, vacation rentals, and resort developments driving high property values and substantial surplus potential.</p>
                  </div>
                  
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Lakewood Ranch</h4>
                    <p className="text-gray-600">Master-planned community consistently ranked among America's best-selling developments, featuring golf courses, shopping, and premium residential properties with significant surplus opportunities.</p>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Bradenton Downtown Riverfront</h4>
                    <p className="text-gray-600">Revitalized downtown district along the Manatee River with luxury condominiums, commercial developments, and waterfront properties creating diverse surplus recovery opportunities.</p>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">IMG Academy</h4>
                    <p className="text-gray-600">World-renowned sports training facility attracting international families and supporting residential developments, student housing, and commercial properties throughout the area.</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">County-Specific Legal Requirements</h3>
                <div className="space-y-4">
                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Florida Statute 197.582</h4>
                    <p className="text-gray-600">Manatee County must return surplus funds to rightful owners. Gulf Coast luxury markets and master-planned communities create unique surplus opportunities from premium property types.</p>
                  </div>

                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Bradenton Filing Procedures</h4>
                    <p className="text-gray-600">The county seat processes surplus claims with specialized procedures for beachfront properties, master-planned community assessments, and luxury coastal developments.</p>
                  </div>

                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Luxury Property Documentation</h4>
                    <p className="text-gray-600">Anna Maria Island and Lakewood Ranch properties often require enhanced documentation for homeowner associations, beach access rights, and community development district obligations.</p>
                  </div>

                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Coastal Development Regulations</h4>
                    <p className="text-gray-600">Gulf Coast properties may have coastal construction requirements, flood zone considerations, and environmental regulations affecting surplus recovery timing and procedures.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Market Statistics & Trends */}
        <section className="py-16 bg-gray-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Gulf Coast Development Property Market Trends
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                How Gulf Coast luxury markets and Lakewood Ranch master-planning influence property sales and surplus fund availability.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-orange-600 mb-2">$45K - $125K</div>
                <p className="text-gray-600 font-medium">Typical Surplus Range</p>
                <p className="text-sm text-gray-500 mt-2">Coastal and luxury community properties</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-orange-600 mb-2">7.8M</div>
                <p className="text-gray-600 font-medium">Annual Visitors</p>
                <p className="text-sm text-gray-500 mt-2">Anna Maria Island and beaches</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-orange-600 mb-2">399K+</div>
                <p className="text-gray-600 font-medium">County Population</p>
                <p className="text-sm text-gray-500 mt-2">Growing Gulf Coast community</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-orange-600 mb-2">1855</div>
                <p className="text-gray-600 font-medium">County Established</p>
                <p className="text-sm text-gray-500 mt-2">Historic Gulf Coast region</p>
              </div>
            </div>
          </div>
        </section>

        {/* Neighborhood-Specific Information */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Manatee County Communities We Serve
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Each area in Manatee County has unique characteristics affecting surplus fund recovery potential.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Bradenton & Downtown</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Revitalized downtown riverfront district</li>
                  <li>• Luxury condominiums and high-rises</li>
                  <li>• Historic neighborhoods and commercial areas</li>
                  <li>• Manatee River waterfront properties</li>
                  <li>• Cultural district and entertainment venues</li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Anna Maria Island</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Premium Gulf Coast barrier island</li>
                  <li>• Luxury beachfront homes and condos</li>
                  <li>• Vacation rental and resort properties</li>
                  <li>• Historic island communities</li>
                  <li>• Beach access and waterfront lifestyle</li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Lakewood Ranch</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Master-planned community development</li>
                  <li>• Golf courses and country club properties</li>
                  <li>• Premium residential neighborhoods</li>
                  <li>• Shopping and entertainment districts</li>
                  <li>• Top-rated schools and amenities</li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Palmetto</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Historic riverfront community</li>
                  <li>• Established residential neighborhoods</li>
                  <li>• Manatee River access and marinas</li>
                  <li>• Mix of historic and newer properties</li>
                  <li>• Commercial and industrial areas</li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Ellenton</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Growing suburban community</li>
                  <li>• Family-oriented residential developments</li>
                  <li>• Outlet shopping and commercial areas</li>
                  <li>• Mix of established and new construction</li>
                  <li>• Proximity to major transportation routes</li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Holmes Beach & Bradenton Beach</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Gulf Coast beachfront communities</li>
                  <li>• Vacation rental and seasonal properties</li>
                  <li>• Beach access and waterfront lifestyle</li>
                  <li>• Historic beach cottage neighborhoods</li>
                  <li>• Tourism and hospitality properties</li>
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
                Manatee County Surplus Funds FAQ
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Common questions about surplus fund recovery in Manatee County, Florida.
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
                Our Manatee County Services
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Specialized surplus recovery services for all types of property sales in Manatee County.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <DollarSign className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Tax Deed Surplus Recovery</h3>
                <p className="text-gray-600 mb-4">
                  Recover surplus funds from Manatee County tax deed sales. We handle all paperwork and county procedures.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services/tax-deed-surplus">Learn More</Link>
                </Button>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Scale className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Foreclosure Surplus Recovery</h3>
                <p className="text-gray-600 mb-4">
                  Professional assistance with foreclosure surplus claims in Manatee County courts and clerk offices.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services/foreclosure-surplus">Learn More</Link>
                </Button>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Users className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Full Recovery Service</h3>
                <p className="text-gray-600 mb-4">
                  Complete surplus fund recovery service covering all types of sales and procedures in Manatee County.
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
                Don{"'"}t Let Manatee County Keep Your Surplus
              </h2>
              <p className="text-blue-100 mb-8 text-lg">
                If you lost property to tax sale or foreclosure in Manatee County, you may be entitled to substantial surplus funds. 
                Our experts know the county{"'"}s procedures and specialize in coastal and development property recovery.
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
                <p>✓ Manatee County procedure experts</p>
                <p>✓ Coastal and planned community specialists</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}