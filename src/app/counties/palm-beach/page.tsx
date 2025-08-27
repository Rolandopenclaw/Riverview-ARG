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
  title: "Recover Surplus Funds in Palm Beach County, FL - Expert Recovery Services",
  description: "Professional surplus funds recovery in Palm Beach County, Florida. Expert assistance with tax deed sales, foreclosure surplus, and county-specific procedures. Free consultation available.",
  path: "/counties/palm-beach",
  keywords: [
    "Palm Beach County surplus funds",
    "West Palm Beach surplus recovery",
    "Palm Beach County tax deed surplus",
    "foreclosure surplus Palm Beach",
    "surplus funds recovery West Palm Beach FL",
    "Palm Beach County courthouse surplus"
  ]
})

const countyInfo = {
  name: "Palm Beach County",
  seat: "West Palm Beach",
  population: "1,582,055",
  clerk: "Joseph Abruzzo",
  courthouse: "205 N Dixie Hwy, West Palm Beach, FL 33401",
  phone: "(561) 355-2996",
  website: "mypalmbeachclerk.com",
  establishedYear: "1909",
  area: "2,383 sq miles",
  majorCities: ["West Palm Beach", "Boca Raton", "Boynton Beach", "Delray Beach", "Wellington", "Jupiter"],
  neighboringCounties: ["Broward", "Martin", "Hendry", "Glades", "Okeechobee"]
}

const deadlines = {
  taxDeed: "3 years from date of tax deed sale",
  foreclosure: "Varies - typically 120 days to 2 years",
  sheriffSale: "Contact clerk within 10 days of discovery",
  generalRule: "Act immediately upon discovery"
}

const faqs = [
  {
    question: "How long do I have to claim surplus funds in Palm Beach County?",
    answer: "For tax deed sales, you have 3 years from the date of the tax deed sale. For foreclosure surplus, deadlines vary but are typically between 120 days to 2 years. Sheriff's sales require immediate action - contact the clerk within 10 days of discovery. Time limits are strictly enforced, so don't delay."
  },
  {
    question: "Where is the Palm Beach County Courthouse located?",
    answer: "The Palm Beach County Courthouse is located at 205 N Dixie Hwy, West Palm Beach, FL 33401. The Clerk's office handles surplus fund claims and can be reached at (561) 355-2996. Office hours are typically Monday-Friday, 8:00 AM to 5:00 PM."
  },
  {
    question: "What documents do I need to claim surplus funds in Palm Beach County?",
    answer: "Required documents typically include: valid photo ID, proof of ownership or interest in the property, copies of relevant deeds or liens, and properly completed claim forms. Additional documentation may be required depending on your specific situation and the type of surplus."
  },
  {
    question: "How much are surplus funds typically worth in Palm Beach County?",
    answer: "Surplus amounts vary widely based on property values and debt amounts. In Palm Beach County, surplus funds can range from a few hundred dollars to tens of thousands. University town properties and commercial properties often generate higher surplus amounts due to increased property values."
  },
  {
    question: "Can I claim surplus funds if I live outside Palm Beach County?",
    answer: "Yes, you can claim surplus funds regardless of where you currently live. Many former property owners move away before discovering they have surplus funds available. We assist clients nationwide in recovering their Palm Beach County surplus funds."
  },
  {
    question: "What's the difference between tax deed and foreclosure surplus in Palm Beach County?",
    answer: "Tax deed surplus comes from county tax deed sales when the property sells for more than the taxes owed. Foreclosure surplus results from mortgage foreclosure sales where the sale price exceeds the total debt. Both have different procedures and deadlines in Palm Beach County."
  }
]

const processSteps = [
  {
    step: 1,
    title: "Property Research",
    description: "We search Palm Beach County records to identify surplus funds tied to your former property."
  },
  {
    step: 2,
    title: "Documentation Preparation", 
    description: "We prepare all required forms and gather necessary supporting documents for your claim."
  },
  {
    step: 3,
    title: "Clerk Filing",
    description: "We file your claim with the Palm Beach County Clerk's office and track the processing status."
  },
  {
    step: 4,
    title: "Fund Recovery",
    description: "Once approved, we ensure you receive your surplus funds promptly and securely."
  }
]

// Schema markup for local SEO and FAQ
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "name": "Surplus Funds Recovery in Palm Beach County, FL",
      "description": "Professional surplus funds recovery services for Palm Beach County, Florida including tax deed surplus and foreclosure surplus recovery.",
      "provider": {
        "@type": "Organization",
        "name": "Riverview Assets Recovery",
        "url": "https://riverviewassetsrecoverygroup.com",
        "telephone": "+1-813-444-4241"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Palm Beach County, Florida"
      },
      "serviceType": "Surplus Funds Recovery",
      "url": "https://riverviewassetsrecoverygroup.com/counties/palm-beach"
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

export default function PalmBeachCountyPage() {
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
                Recover Surplus Funds in Palm Beach County, FL
              </h1>
              <p className="mt-6 text-lg leading-8 text-blue-100">
                Expert surplus funds recovery services in Palm Beach County, Florida. Specializing in tax deed surplus, 
                foreclosure surplus, and navigating Palm Beach County{"'"}s specific procedures and deadlines.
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
                Palm Beach County Quick Facts
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Essential information for surplus funds recovery in Palm Beach County, Florida.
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

        {/* Palm Beach County Specifics */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Why Palm Beach County Expertise Matters
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                A hub of wealth and corporate relocation, Palm Beach County presents unique surplus fund opportunities and challenges.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Affluent Market Dynamics
                </h3>
                <div className="space-y-4">
                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">High-Value Properties</h4>
                      <p className="text-gray-600">Luxury estates and waterfront properties can generate substantial surplus amounts after a sale.</p>
                    </div>
                  </div>
                  
                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Corporate & Financial Hub</h4>
                      <p className="text-gray-600">The influx of major financial firms and corporations creates a dynamic and complex property market.</p>
                    </div>
                  </div>

                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">International Owners</h4>
                      <p className="text-gray-600">We specialize in assisting international clients who may be unaware of surplus funds from their Florida properties.</p>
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
                  Palm Beach County Courthouse Information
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
                  Major Cities in Palm Beach County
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
                Palm Beach County surplus fund deadlines are strictly enforced. Missing a deadline means 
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

        {/* Palm Beach County Luxury Coastal Market & Economic Factors */}
        <section className="py-16 sm:py-24 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Palm Beach County Luxury Market Insights
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Understanding South Florida&apos;s luxury coastal market dynamics and economic factors affecting ultra-premium property values and surplus fund opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Major Economic Drivers & Landmarks</h3>
                <div className="space-y-4">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Port of Palm Beach International Commerce</h4>
                    <p className="text-gray-600">Major deepwater port facilitating international trade and business, supporting luxury commercial properties and waterfront developments with exceptional surplus potential.</p>
                  </div>
                  
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Worth Avenue & CityPlace Luxury Districts</h4>
                    <p className="text-gray-600">World-renowned luxury shopping districts attracting international buyers and supporting ultra-high-end residential and commercial properties with substantial surplus recovery opportunities.</p>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Wellington Equestrian Capital</h4>
                    <p className="text-gray-600">International equestrian community and Winter Equestrian Festival creating unique luxury estate market with significant property values and surplus fund potential.</p>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Atlantic Coast Premium Beachfront</h4>
                    <p className="text-gray-600">Miles of pristine Atlantic coastline from Palm Beach to Delray Beach supporting ultra-luxury beachfront properties, oceanfront condominiums, and resort developments.</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Luxury Market Legal Requirements</h3>
                <div className="space-y-4">
                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Florida Statute 197.582</h4>
                    <p className="text-gray-600">Palm Beach County must return surplus funds to rightful owners. Ultra-luxury coastal properties create exceptional surplus opportunities often exceeding typical ranges significantly.</p>
                  </div>

                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">West Palm Beach Filing Procedures</h4>
                    <p className="text-gray-600">The county seat handles complex surplus claims involving luxury properties, international ownership, and high-value coastal developments requiring specialized procedures.</p>
                  </div>

                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">International Ownership Considerations</h4>
                    <p className="text-gray-600">Many properties have international or corporate ownership structures requiring additional documentation and procedures for surplus fund recovery and ownership verification.</p>
                  </div>

                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Luxury Property Special Assessments</h4>
                    <p className="text-gray-600">High-end developments may have marina assessments, beach access fees, luxury amenity fees, and special district bonds affecting surplus calculations.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Palm Beach County Market Statistics & Trends */}
        <section className="py-16 bg-gray-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Palm Beach County Market Statistics & Trends
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Current market data and trends affecting surplus fund recovery potential in South Florida&apos;s luxury coastal markets.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div className="bg-white rounded-lg p-6 text-center shadow-sm">
                <div className="text-3xl font-bold text-blue-600 mb-2">$565K</div>
                <div className="text-sm font-medium text-gray-900 mb-1">Median Home Value</div>
                <div className="text-xs text-gray-600">22% annual increase</div>
              </div>

              <div className="bg-white rounded-lg p-6 text-center shadow-sm">
                <div className="text-3xl font-bold text-green-600 mb-2">35%</div>
                <div className="text-sm font-medium text-gray-900 mb-1">International Buyers</div>
                <div className="text-xs text-gray-600">Highest in Florida</div>
              </div>

              <div className="bg-white rounded-lg p-6 text-center shadow-sm">
                <div className="text-3xl font-bold text-purple-600 mb-2">47 mi</div>
                <div className="text-sm font-medium text-gray-900 mb-1">Atlantic Coastline</div>
                <div className="text-xs text-gray-600">Luxury beachfront</div>
              </div>

              <div className="bg-white rounded-lg p-6 text-center shadow-sm">
                <div className="text-3xl font-bold text-orange-600 mb-2">$285K</div>
                <div className="text-sm font-medium text-gray-900 mb-1">Average Surplus Range</div>
                <div className="text-xs text-gray-600">Luxury coastal properties</div>
              </div>
            </div>
          </div>
        </section>

        {/* Palm Beach County Communities We Serve */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Palm Beach County Communities We Serve
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Each luxury community in Palm Beach County has unique ultra-premium characteristics affecting surplus fund recovery potential.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-6 shadow-sm">
                <div className="flex items-center mb-4">
                  <div className="bg-blue-100 rounded-lg p-2 mr-3">
                    <Building2 className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">Palm Beach</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Ultra-exclusive island community with Worth Avenue luxury shopping, oceanfront estates, and historic landmarks. The epitome of luxury coastal living.
                </p>
                <div className="bg-white rounded p-3 text-sm">
                  <div className="font-semibold text-gray-900 mb-1">Property Value Range</div>
                  <div className="text-blue-600 font-medium">$2.5M - $50M+</div>
                  <div className="text-gray-600 mt-1">Surplus Potential: $185K - $1.2M+</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg p-6 shadow-sm">
                <div className="flex items-center mb-4">
                  <div className="bg-emerald-100 rounded-lg p-2 mr-3">
                    <MapPin className="h-6 w-6 text-emerald-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">West Palm Beach</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  County seat with revitalized downtown, luxury high-rises, cultural districts, and waterfront properties. Mix of urban luxury and business centers.
                </p>
                <div className="bg-white rounded p-3 text-sm">
                  <div className="font-semibold text-gray-900 mb-1">Property Value Range</div>
                  <div className="text-emerald-600 font-medium">$385K - $3.2M</div>
                  <div className="text-gray-600 mt-1">Surplus Potential: $45K - $285K</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-6 shadow-sm">
                <div className="flex items-center mb-4">
                  <div className="bg-purple-100 rounded-lg p-2 mr-3">
                    <Users className="h-6 w-6 text-purple-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">Boca Raton</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Upscale planned community with luxury shopping, golf courses, beachfront properties, and prestigious neighborhoods. Popular with affluent retirees and executives.
                </p>
                <div className="bg-white rounded p-3 text-sm">
                  <div className="font-semibold text-gray-900 mb-1">Property Value Range</div>
                  <div className="text-purple-600 font-medium">$485K - $2.8M</div>
                  <div className="text-gray-600 mt-1">Surplus Potential: $55K - $225K</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-lg p-6 shadow-sm">
                <div className="flex items-center mb-4">
                  <div className="bg-orange-100 rounded-lg p-2 mr-3">
                    <DollarSign className="h-6 w-6 text-orange-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">Delray Beach</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Vibrant beach community with Atlantic Avenue entertainment district, luxury beachfront condos, and growing arts scene. Mix of coastal luxury and cultural amenities.
                </p>
                <div className="bg-white rounded p-3 text-sm">
                  <div className="font-semibold text-gray-900 mb-1">Property Value Range</div>
                  <div className="text-orange-600 font-medium">$425K - $2.1M</div>
                  <div className="text-gray-600 mt-1">Surplus Potential: $48K - $185K</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-lg p-6 shadow-sm">
                <div className="flex items-center mb-4">
                  <div className="bg-cyan-100 rounded-lg p-2 mr-3">
                    <Scale className="h-6 w-6 text-cyan-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">Jupiter</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Coastal community with lighthouse landmark, luxury waterfront properties, excellent schools, and proximity to pristine beaches. Growing luxury market.
                </p>
                <div className="bg-white rounded p-3 text-sm">
                  <div className="font-semibold text-gray-900 mb-1">Property Value Range</div>
                  <div className="text-cyan-600 font-medium">$465K - $1.8M</div>
                  <div className="text-gray-600 mt-1">Surplus Potential: $52K - $155K</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg p-6 shadow-sm">
                <div className="flex items-center mb-4">
                  <div className="bg-indigo-100 rounded-lg p-2 mr-3">
                    <CheckCircle className="h-6 w-6 text-indigo-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">Wellington</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  International equestrian capital with luxury estates, polo grounds, and world-class equestrian facilities. Ultra-premium properties with unique characteristics.
                </p>
                <div className="bg-white rounded p-3 text-sm">
                  <div className="font-semibold text-gray-900 mb-1">Property Value Range</div>
                  <div className="text-indigo-600 font-medium">$685K - $5.2M+</div>
                  <div className="text-gray-600 mt-1">Surplus Potential: $75K - $485K</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Palm Beach County Surplus Funds FAQ
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Common questions about surplus fund recovery in Palm Beach County, Florida.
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
                Our Palm Beach County Services
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Specialized surplus recovery services for all types of property sales in Palm Beach County.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <DollarSign className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Tax Deed Surplus Recovery</h3>
                <p className="text-gray-600 mb-4">
                  Recover surplus funds from Palm Beach County tax deed sales. We handle all paperwork and county procedures.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services/tax-deed-surplus">Learn More</Link>
                </Button>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Scale className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Foreclosure Surplus Recovery</h3>
                <p className="text-gray-600 mb-4">
                  Professional assistance with foreclosure surplus claims in Palm Beach County courts and clerk offices.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services/foreclosure-surplus">Learn More</Link>
                </Button>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Users className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Full Recovery Service</h3>
                <p className="text-gray-600 mb-4">
                  Complete surplus fund recovery service covering all types of sales and procedures in Palm Beach County.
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
                Don{"'"}t Let Palm Beach County Keep Your Money
              </h2>
              <p className="text-blue-100 mb-8 text-lg">
                If you lost property to tax sale or foreclosure in Palm Beach County, you may be entitled to surplus funds. 
                Our experts know the county{"'"}s procedures and can help you recover what{"'"}s rightfully yours.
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
                <p>✓ Palm Beach County procedure experts</p>
                <p>✓ Free consultation and case evaluation</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
