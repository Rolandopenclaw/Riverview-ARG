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
  title: "Recover Surplus Funds in Pinellas County, FL - Expert Recovery Services",
  description: "Professional surplus funds recovery in Pinellas County, Florida. Expert assistance with tax deed sales, foreclosure surplus, and county-specific procedures. Free consultation available.",
  path: "/counties/pinellas",
  keywords: [
    "Pinellas County surplus funds",
    "St. Petersburg surplus recovery",
    "Pinellas County tax deed surplus",
    "foreclosure surplus Pinellas",
    "surplus funds recovery Clearwater FL",
    "Pinellas County courthouse surplus",
    "St. Pete surplus funds",
    "Largo surplus recovery",
    "Pinellas Park surplus funds"
  ]
})

const countyInfo = {
  name: "Pinellas County",
  seat: "Clearwater",
  population: "959,000",
  clerk: "Ken Burke",
  courthouse: "315 Court St, Clearwater, FL 33756",
  phone: "(727) 464-7000",
  website: "pinellasclerk.org",
  establishedYear: "1912",
  area: "608 sq miles",
  majorCities: ["St. Petersburg", "Clearwater", "Largo", "Pinellas Park", "Seminole", "Belcher", "Indian Shores", "Redington Beach"],
  neighboringCounties: ["Hillsborough", "Pasco", "Manatee"]
}

const deadlines = {
  taxDeed: "3 years from date of tax deed sale",
  foreclosure: "Varies - typically 120 days to 2 years", 
  sheriffSale: "Contact clerk within 10 days of discovery",
  generalRule: "Act immediately upon discovery"
}

const faqs = [
  {
    question: "How long do I have to claim surplus funds in Pinellas County?",
    answer: "For tax deed sales, you have 3 years from the date of the tax deed sale. For foreclosure surplus, deadlines vary but are typically between 120 days to 2 years. Sheriff's sales require immediate action - contact the clerk within 10 days of discovery. Pinellas County has efficient processing but strict deadline enforcement."
  },
  {
    question: "Where is the Pinellas County Courthouse located?",
    answer: "The Pinellas County Courthouse is located at 315 Court St, Clearwater, FL 33756. The Clerk's office handles surplus fund claims and can be reached at (727) 464-7000. Office hours are typically Monday-Friday, 8:00 AM to 5:00 PM."
  },
  {
    question: "What makes Pinellas County surplus recovery unique?",
    answer: "Pinellas County is known for its high density, beachfront properties, and active real estate market. The county has many condominiums, vacation rentals, and beach properties that often generate significant surplus funds due to premium coastal values."
  },
  {
    question: "How much are surplus funds typically worth in Pinellas County?",
    answer: "Pinellas County surplus funds vary widely based on property location. Beachfront and waterfront properties in St. Pete Beach, Clearwater Beach, and Indian Shores can generate substantial surplus amounts, often ranging from thousands to tens of thousands of dollars."
  },
  {
    question: "Can I claim surplus funds if I live outside Pinellas County?",
    answer: "Yes, you can claim surplus funds regardless of where you currently live. Many Pinellas County property owners are from other states or are vacation property investors. We assist clients nationwide in recovering their Pinellas County surplus funds."
  },
  {
    question: "What's special about beach property surplus in Pinellas County?",
    answer: "Pinellas County's extensive coastline means many properties have beach or water access, driving up property values. Beach condos, waterfront homes, and vacation rentals frequently have significant surplus amounts when sold at tax deed or foreclosure sales."
  }
]

const processSteps = [
  {
    step: 1,
    title: "Property Research",
    description: "We search Pinellas County records to identify surplus funds tied to your former property, including beachfront and condominium properties."
  },
  {
    step: 2,
    title: "Documentation Preparation", 
    description: "We prepare all required forms and gather necessary supporting documents specific to Pinellas County's streamlined procedures."
  },
  {
    step: 3,
    title: "Clearwater Courthouse Filing",
    description: "We file your claim with the Pinellas County Clerk's office in Clearwater and track the processing status through completion."
  },
  {
    step: 4,
    title: "Fund Recovery",
    description: "Once approved, we ensure you receive your surplus funds promptly and securely, regardless of property type."
  }
]

// Schema markup for local SEO and FAQ
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "name": "Surplus Funds Recovery in Pinellas County, FL",
      "description": "Professional surplus funds recovery services for Pinellas County, Florida including tax deed surplus and foreclosure surplus recovery for beachfront and coastal properties.",
      "provider": {
        "@type": "Organization",
        "name": "Riverview Assets Recovery",
        "url": "https://riverviewassetsrecoverygroup.com",
        "telephone": "+1-813-444-4241"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Pinellas County, Florida"
      },
      "serviceType": "Surplus Funds Recovery",
      "url": "https://riverviewassetsrecoverygroup.com/counties/pinellas"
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

export default function PinellasCountyPage() {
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
                Recover Surplus Funds in Pinellas County, FL
              </h1>
              <p className="mt-6 text-lg leading-8 text-blue-100">
                Expert surplus funds recovery services in Pinellas County, Florida{"'"}s coastal paradise. Specializing in 
                beachfront property surplus, condominium recovery, and navigating Pinellas County{"'"}s efficient procedures.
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
                Pinellas County Quick Facts
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Essential information for surplus funds recovery in Pinellas County, Florida{"'"}s coastal hub.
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

        {/* Pinellas County Specifics */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Why Pinellas County Expertise Matters
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Known for its pristine beaches and high property density, Pinellas County has unique coastal property dynamics and surplus opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Coastal Property Market Dynamics
                </h3>
                <div className="space-y-4">
                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Beachfront Properties</h4>
                      <p className="text-gray-600">Clearwater Beach, St. Pete Beach, and Indian Shores properties often generate substantial surplus due to premium coastal values.</p>
                    </div>
                  </div>
                  
                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Condominium Market</h4>
                      <p className="text-gray-600">High density of condominiums and vacation rentals creates frequent surplus recovery opportunities from tax deed sales.</p>
                    </div>
                  </div>

                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Tourism Properties</h4>
                      <p className="text-gray-600">St. Petersburg{"'"}s revitalized downtown and tourism properties often have significant surplus amounts when sold.</p>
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
                  Pinellas County Courthouse Information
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
                  Major Cities in Pinellas County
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
                Pinellas County surplus fund deadlines are strictly enforced. Missing a deadline means 
                permanent loss of your money to the county. Don{"'"}t lose your coastal property surplus!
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

        {/* Tampa Bay Beaches Market & Economic Factors */}
        <section className="py-16 sm:py-24 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Pinellas County Gulf Coast Market Insights
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Understanding Tampa Bay&apos;s premium beachfront market dynamics and economic factors affecting coastal property values and surplus fund opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Major Economic Drivers & Landmarks</h3>
                <div className="space-y-4">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">St. Petersburg Downtown Arts District</h4>
                    <p className="text-gray-600">World-class museums like the Dalí and Chihuly Collection drive cultural tourism, supporting downtown condominiums and waterfront properties with substantial surplus potential.</p>
                  </div>
                  
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Clearwater Beach & Tourism Infrastructure</h4>
                    <p className="text-gray-600">Consistently ranked among America&apos;s best beaches, creating premium beachfront property values and vacation rental opportunities that generate significant surplus funds.</p>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Tampa Bay Bridges & Transportation</h4>
                    <p className="text-gray-600">Howard Frankland, Courtney Campbell, and Bayside Bridge connections to Tampa create unique peninsula location premium for residential and commercial properties.</p>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Gulf Coast Retirement Communities</h4>
                    <p className="text-gray-600">Extensive senior living developments and active adult communities create steady property turnover and surplus recovery opportunities from estate properties.</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Coastal Market Legal Requirements</h3>
                <div className="space-y-4">
                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Florida Statute 197.582</h4>
                    <p className="text-gray-600">Pinellas County must return surplus funds to rightful owners. Gulf Coast beachfront dynamics create exceptional surplus opportunities from coastal and waterfront properties.</p>
                  </div>

                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Clearwater Filing Procedures</h4>
                    <p className="text-gray-600">The county seat has specific procedures for surplus claims involving beachfront properties, condominiums, and vacation rentals throughout the peninsula.</p>
                  </div>

                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Condominium Association Requirements</h4>
                    <p className="text-gray-600">High-density beachfront and waterfront condominiums require special attention to association liens and assessments affecting surplus fund calculations.</p>
                  </div>

                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Vacation Rental Property Compliance</h4>
                    <p className="text-gray-600">Short-term rental properties near beaches must comply with local zoning and occupancy regulations affecting property values and surplus potential.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pinellas County Market Statistics & Trends */}
        <section className="py-16 bg-gray-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Pinellas County Market Statistics & Trends
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Current market data and trends affecting surplus fund recovery potential in Tampa Bay&apos;s coastal markets.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div className="bg-white rounded-lg p-6 text-center shadow-sm">
                <div className="text-3xl font-bold text-blue-600 mb-2">$485K</div>
                <div className="text-sm font-medium text-gray-900 mb-1">Median Home Value</div>
                <div className="text-xs text-gray-600">15% annual increase</div>
              </div>

              <div className="bg-white rounded-lg p-6 text-center shadow-sm">
                <div className="text-3xl font-bold text-green-600 mb-2">18.5%</div>
                <div className="text-sm font-medium text-gray-900 mb-1">Vacation Rental Properties</div>
                <div className="text-xs text-gray-600">Highest in Florida</div>
              </div>

              <div className="bg-white rounded-lg p-6 text-center shadow-sm">
                <div className="text-3xl font-bold text-purple-600 mb-2">1,847</div>
                <div className="text-sm font-medium text-gray-900 mb-1">People per Sq Mile</div>
                <div className="text-xs text-gray-600">Most dense FL county</div>
              </div>

              <div className="bg-white rounded-lg p-6 text-center shadow-sm">
                <div className="text-3xl font-bold text-orange-600 mb-2">$125K</div>
                <div className="text-sm font-medium text-gray-900 mb-1">Average Surplus Range</div>
                <div className="text-xs text-gray-600">Beachfront properties higher</div>
              </div>
            </div>
          </div>
        </section>

        {/* Pinellas County Communities We Serve */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Pinellas County Communities We Serve
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Each Gulf Coast and inland community in Pinellas County has unique characteristics affecting surplus fund recovery potential.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-6 shadow-sm">
                <div className="flex items-center mb-4">
                  <div className="bg-blue-100 rounded-lg p-2 mr-3">
                    <Building2 className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">St. Petersburg</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Downtown arts district with waterfront condominiums, historic homes, and cultural venues. The Pier District and surrounding areas have seen significant appreciation.
                </p>
                <div className="bg-white rounded p-3 text-sm">
                  <div className="font-semibold text-gray-900 mb-1">Property Value Range</div>
                  <div className="text-blue-600 font-medium">$350K - $2.1M+</div>
                  <div className="text-gray-600 mt-1">Surplus Potential: $25K - $185K</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg p-6 shadow-sm">
                <div className="flex items-center mb-4">
                  <div className="bg-emerald-100 rounded-lg p-2 mr-3">
                    <MapPin className="h-6 w-6 text-emerald-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">Clearwater Beach</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Award-winning white sand beaches with beachfront condominiums, luxury hotels, and vacation rentals. Premium coastal location commands highest values.
                </p>
                <div className="bg-white rounded p-3 text-sm">
                  <div className="font-semibold text-gray-900 mb-1">Property Value Range</div>
                  <div className="text-emerald-600 font-medium">$650K - $4.2M+</div>
                  <div className="text-gray-600 mt-1">Surplus Potential: $45K - $285K</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-6 shadow-sm">
                <div className="flex items-center mb-4">
                  <div className="bg-purple-100 rounded-lg p-2 mr-3">
                    <Users className="h-6 w-6 text-purple-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">Largo</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Central Pinellas location with mix of residential neighborhoods, active adult communities, and proximity to beaches and cultural attractions.
                </p>
                <div className="bg-white rounded p-3 text-sm">
                  <div className="font-semibold text-gray-900 mb-1">Property Value Range</div>
                  <div className="text-purple-600 font-medium">$280K - $750K</div>
                  <div className="text-gray-600 mt-1">Surplus Potential: $22K - $85K</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-lg p-6 shadow-sm">
                <div className="flex items-center mb-4">
                  <div className="bg-orange-100 rounded-lg p-2 mr-3">
                    <DollarSign className="h-6 w-6 text-orange-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">Dunedin</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Historic downtown with Scottish heritage, waterfront properties, and proximity to Honeymoon Island State Park. Growing arts and dining scene.
                </p>
                <div className="bg-white rounded p-3 text-sm">
                  <div className="font-semibold text-gray-900 mb-1">Property Value Range</div>
                  <div className="text-orange-600 font-medium">$320K - $1.4M</div>
                  <div className="text-gray-600 mt-1">Surplus Potential: $25K - $125K</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-lg p-6 shadow-sm">
                <div className="flex items-center mb-4">
                  <div className="bg-cyan-100 rounded-lg p-2 mr-3">
                    <Scale className="h-6 w-6 text-cyan-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">Pinellas Park</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Inland community with affordable housing options, established neighborhoods, and easy access to beaches and Tampa Bay employment centers.
                </p>
                <div className="bg-white rounded p-3 text-sm">
                  <div className="font-semibold text-gray-900 mb-1">Property Value Range</div>
                  <div className="text-cyan-600 font-medium">$195K - $485K</div>
                  <div className="text-gray-600 mt-1">Surplus Potential: $18K - $65K</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg p-6 shadow-sm">
                <div className="flex items-center mb-4">
                  <div className="bg-indigo-100 rounded-lg p-2 mr-3">
                    <CheckCircle className="h-6 w-6 text-indigo-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">Seminole</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Family-friendly community with good schools, established neighborhoods, and quick access to beaches, shopping, and dining throughout the peninsula.
                </p>
                <div className="bg-white rounded p-3 text-sm">
                  <div className="font-semibold text-gray-900 mb-1">Property Value Range</div>
                  <div className="text-indigo-600 font-medium">$250K - $625K</div>
                  <div className="text-gray-600 mt-1">Surplus Potential: $20K - $75K</div>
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
                Pinellas County Surplus Funds FAQ
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Common questions about surplus fund recovery in Pinellas County, Florida{"'"}s coastal paradise.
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
                Our Pinellas County Services
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Specialized surplus recovery services for all types of property sales in Pinellas County{"'"}s coastal markets.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <DollarSign className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Tax Deed Surplus Recovery</h3>
                <p className="text-gray-600 mb-4">
                  Recover surplus funds from Pinellas County tax deed sales. We handle all paperwork and county procedures.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services/tax-deed-surplus">Learn More</Link>
                </Button>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Scale className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Foreclosure Surplus Recovery</h3>
                <p className="text-gray-600 mb-4">
                  Professional assistance with foreclosure surplus claims in Pinellas County courts and clerk offices.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services/foreclosure-surplus">Learn More</Link>
                </Button>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Users className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Full Recovery Service</h3>
                <p className="text-gray-600 mb-4">
                  Complete surplus fund recovery service covering all types of sales and procedures in Pinellas County.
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
                Don{"'"}t Let Pinellas County Keep Your Coastal Surplus
              </h2>
              <p className="text-blue-100 mb-8 text-lg">
                If you lost property to tax sale or foreclosure in Pinellas County, you may be entitled to substantial surplus funds. 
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
                <p>✓ Pinellas County procedure experts</p>
                <p>✓ Beachfront and condominium specialists</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}