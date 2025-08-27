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
  title: "Recover Surplus Funds in Pasco County, FL - Expert Recovery Services",
  description: "Professional surplus funds recovery in Pasco County, Florida. Expert assistance with tax deed sales, foreclosure surplus, and county-specific procedures. Free consultation available.",
  path: "/counties/pasco",
  keywords: [
    "Pasco County surplus funds",
    "New Port Richey surplus recovery",
    "Pasco County tax deed surplus",
    "foreclosure surplus Pasco",
    "surplus funds recovery Dade City FL",
    "Pasco County courthouse surplus",
    "Zephyrhills surplus funds",
    "Wesley Chapel surplus recovery",
    "Land O' Lakes surplus funds"
  ]
})

const countyInfo = {
  name: "Pasco County",
  seat: "Dade City",
  population: "553,000",
  clerk: "Paula S. O'Neil",
  courthouse: "7530 Little Rd, New Port Richey, FL 34654",
  phone: "(727) 847-8000",
  website: "pascoclerk.com",
  establishedYear: "1887",
  area: "868 sq miles",
  majorCities: ["New Port Richey", "Dade City", "Zephyrhills", "Wesley Chapel", "Land O' Lakes", "Holiday", "Trinity", "Port Richey"],
  neighboringCounties: ["Hernando", "Sumter", "Polk", "Hillsborough", "Pinellas"]
}

const deadlines = {
  taxDeed: "3 years from date of tax deed sale",
  foreclosure: "Varies - typically 120 days to 2 years", 
  sheriffSale: "Contact clerk within 10 days of discovery",
  generalRule: "Act immediately upon discovery"
}

const faqs = [
  {
    question: "How long do I have to claim surplus funds in Pasco County?",
    answer: "For tax deed sales, you have 3 years from the date of the tax deed sale. For foreclosure surplus, deadlines vary but are typically between 120 days to 2 years. Sheriff's sales require immediate action - contact the clerk within 10 days of discovery. Pasco County has streamlined procedures but strict deadline enforcement."
  },
  {
    question: "Where is the Pasco County Courthouse located?",
    answer: "The Pasco County Government Center is located at 7530 Little Rd, New Port Richey, FL 34654. The Clerk's office handles surplus fund claims and can be reached at (727) 847-8000. Office hours are typically Monday-Friday, 8:00 AM to 5:00 PM."
  },
  {
    question: "What makes Pasco County surplus recovery unique?",
    answer: "Pasco County is one of Florida's fastest-growing counties, with rapid suburban development and an aging retiree population. This creates unique surplus opportunities from new construction, rural land conversion, and estate-related property transactions."
  },
  {
    question: "How much are surplus funds typically worth in Pasco County?",
    answer: "Pasco County surplus funds vary based on property location and type. New developments in Wesley Chapel and Land O' Lakes area see higher values, while rural properties and manufactured home communities may have smaller but still significant surplus amounts, typically ranging from hundreds to tens of thousands of dollars."
  },
  {
    question: "Can I claim surplus funds if I live outside Pasco County?",
    answer: "Yes, you can claim surplus funds regardless of where you currently live. Many Pasco County property owners are retirees who moved from other states or investors. We assist clients nationwide in recovering their Pasco County surplus funds."
  },
  {
    question: "What about manufactured home and mobile home surplus in Pasco County?",
    answer: "Pasco County has many manufactured home communities and mobile home parks. These properties can generate surplus funds when sold at tax deed sales, though amounts are typically smaller than traditional real estate. We handle all types of property surplus recovery."
  }
]

const processSteps = [
  {
    step: 1,
    title: "Property Research",
    description: "We search Pasco County records to identify surplus funds tied to your former property, including manufactured homes and new developments."
  },
  {
    step: 2,
    title: "Documentation Preparation", 
    description: "We prepare all required forms and gather necessary supporting documents specific to Pasco County's streamlined digital procedures."
  },
  {
    step: 3,
    title: "New Port Richey Filing",
    description: "We file your claim with the Pasco County Clerk's office and track the processing status through their modern system."
  },
  {
    step: 4,
    title: "Fund Recovery",
    description: "Once approved, we ensure you receive your surplus funds promptly and securely, regardless of property type or amount."
  }
]

// Schema markup for local SEO and FAQ
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "name": "Surplus Funds Recovery in Pasco County, FL",
      "description": "Professional surplus funds recovery services for Pasco County, Florida including tax deed surplus and foreclosure surplus recovery for residential developments and manufactured home communities.",
      "provider": {
        "@type": "Organization",
        "name": "Riverview Assets Recovery",
        "url": "https://riverviewassetsrecoverygroup.com",
        "telephone": "+1-813-444-4241"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Pasco County, Florida"
      },
      "serviceType": "Surplus Funds Recovery",
      "url": "https://riverviewassetsrecoverygroup.com/counties/pasco"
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

export default function PascoCountyPage() {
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
                Recover Surplus Funds in Pasco County, FL
              </h1>
              <p className="mt-6 text-lg leading-8 text-blue-100">
                Expert surplus funds recovery services in Pasco County, Florida{"'"}s fastest-growing region. Specializing in 
                suburban development surplus, manufactured home communities, and navigating Pasco County{"'"}s modern procedures.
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
                Pasco County Quick Facts
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Essential information for surplus funds recovery in Pasco County, Florida{"'"}s growth leader.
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

        {/* Pasco County Specifics */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Why Pasco County Expertise Matters
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                As one of Florida{"'"}s fastest-growing counties, Pasco has unique development patterns and diverse property types creating surplus opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Rapid Growth Dynamics
                </h3>
                <div className="space-y-4">
                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Suburban Development</h4>
                      <p className="text-gray-600">Wesley Chapel and Land O{"'"} Lakes new developments often generate surplus from rapidly appreciating property values.</p>
                    </div>
                  </div>
                  
                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Retirement Communities</h4>
                      <p className="text-gray-600">Large retiree population creates estate-related surplus opportunities and manufactured home community transactions.</p>
                    </div>
                  </div>

                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Tampa Spillover Growth</h4>
                      <p className="text-gray-600">Tampa Bay area growth spillover drives property values and surplus opportunities in southern Pasco County.</p>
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
                  Pasco County Government Center Information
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
                  Major Cities in Pasco County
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
                Pasco County surplus fund deadlines are strictly enforced. Missing a deadline means 
                permanent loss of your money to the county. Don{"'"}t lose your Tampa area surplus!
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

        {/* Pasco County Suburban Growth & Economic Factors */}
        <section className="py-16 sm:py-24 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Pasco County Growth Market Insights
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Understanding North Tampa Bay&apos;s rapid suburban development and economic factors driving property values and surplus fund opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Major Economic Drivers & Infrastructure</h3>
                <div className="space-y-4">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">I-75 Corridor Development</h4>
                    <p className="text-gray-600">Major north-south transportation artery driving commercial development and residential growth, creating substantial property value appreciation and surplus opportunities.</p>
                  </div>
                  
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Suncoast Parkway System</h4>
                    <p className="text-gray-600">Premium transportation infrastructure connecting Tampa Bay to central Florida, supporting master-planned communities and commercial developments with significant surplus potential.</p>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Master-Planned Communities</h4>
                    <p className="text-gray-600">Extensive new construction including Wesley Chapel, Trinity, and Land O&apos; Lakes developments creating premium residential properties with substantial equity and surplus recovery opportunities.</p>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Tampa Bay Proximity Premium</h4>
                    <p className="text-gray-600">Strategic location north of Tampa Bay creates commuter community appeal, driving property values and investment opportunities that frequently generate surplus funds from sales.</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Growth Market Legal Requirements</h3>
                <div className="space-y-4">
                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Florida Statute 197.582</h4>
                    <p className="text-gray-600">Pasco County must return surplus funds to rightful owners. Rapid development and property appreciation create exceptional surplus opportunities from new construction and established properties.</p>
                  </div>

                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">New Port Richey Filing Procedures</h4>
                    <p className="text-gray-600">The county seat handles surplus claims with modern procedures adapted for rapid growth areas, master-planned communities, and mixed-use developments.</p>
                  </div>

                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">HOA & Community Development District Requirements</h4>
                    <p className="text-gray-600">New developments often have Community Development District bonds and HOA assessments that must be considered in surplus fund calculations and recovery procedures.</p>
                  </div>

                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">New Construction Property Compliance</h4>
                    <p className="text-gray-600">Recently built properties in master-planned communities may have construction liens, warranty issues, and builder obligations affecting surplus fund recovery timing.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pasco County Market Statistics & Trends */}
        <section className="py-16 bg-gray-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Pasco County Market Statistics & Trends
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Current market data and trends affecting surplus fund recovery potential in Florida&apos;s fastest-growing county.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div className="bg-white rounded-lg p-6 text-center shadow-sm">
                <div className="text-3xl font-bold text-blue-600 mb-2">$315K</div>
                <div className="text-sm font-medium text-gray-900 mb-1">Median Home Value</div>
                <div className="text-xs text-gray-600">18% annual increase</div>
              </div>

              <div className="bg-white rounded-lg p-6 text-center shadow-sm">
                <div className="text-3xl font-bold text-green-600 mb-2">28%</div>
                <div className="text-sm font-medium text-gray-900 mb-1">Population Growth (10yr)</div>
                <div className="text-xs text-gray-600">Fastest in Florida</div>
              </div>

              <div className="bg-white rounded-lg p-6 text-center shadow-sm">
                <div className="text-3xl font-bold text-purple-600 mb-2">67%</div>
                <div className="text-sm font-medium text-gray-900 mb-1">New Construction Properties</div>
                <div className="text-xs text-gray-600">Built since 2005</div>
              </div>

              <div className="bg-white rounded-lg p-6 text-center shadow-sm">
                <div className="text-3xl font-bold text-orange-600 mb-2">$75K</div>
                <div className="text-sm font-medium text-gray-900 mb-1">Average Surplus Range</div>
                <div className="text-xs text-gray-600">New construction focus</div>
              </div>
            </div>
          </div>
        </section>

        {/* Pasco County Communities We Serve */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Pasco County Communities We Serve
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Each growing community in Pasco County has unique development characteristics affecting surplus fund recovery potential.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-6 shadow-sm">
                <div className="flex items-center mb-4">
                  <div className="bg-blue-100 rounded-lg p-2 mr-3">
                    <Building2 className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">Wesley Chapel</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Master-planned community with newer construction, premium amenities, and proximity to Tampa. Popular with young families and professionals seeking suburban lifestyle.
                </p>
                <div className="bg-white rounded p-3 text-sm">
                  <div className="font-semibold text-gray-900 mb-1">Property Value Range</div>
                  <div className="text-blue-600 font-medium">$285K - $650K</div>
                  <div className="text-gray-600 mt-1">Surplus Potential: $25K - $85K</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg p-6 shadow-sm">
                <div className="flex items-center mb-4">
                  <div className="bg-emerald-100 rounded-lg p-2 mr-3">
                    <MapPin className="h-6 w-6 text-emerald-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">New Port Richey</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  County seat with mix of historic properties and new development. Growing downtown district and waterfront properties along the Gulf Coast provide diverse opportunities.
                </p>
                <div className="bg-white rounded p-3 text-sm">
                  <div className="font-semibold text-gray-900 mb-1">Property Value Range</div>
                  <div className="text-emerald-600 font-medium">$195K - $485K</div>
                  <div className="text-gray-600 mt-1">Surplus Potential: $18K - $65K</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-6 shadow-sm">
                <div className="flex items-center mb-4">
                  <div className="bg-purple-100 rounded-lg p-2 mr-3">
                    <Users className="h-6 w-6 text-purple-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">Spring Hill</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Large planned community with diverse housing options, from established neighborhoods to new construction. Popular retirement destination with active adult communities.
                </p>
                <div className="bg-white rounded p-3 text-sm">
                  <div className="font-semibold text-gray-900 mb-1">Property Value Range</div>
                  <div className="text-purple-600 font-medium">$225K - $425K</div>
                  <div className="text-gray-600 mt-1">Surplus Potential: $20K - $58K</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-lg p-6 shadow-sm">
                <div className="flex items-center mb-4">
                  <div className="bg-orange-100 rounded-lg p-2 mr-3">
                    <DollarSign className="h-6 w-6 text-orange-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">Land O&apos; Lakes</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Upscale master-planned community with luxury amenities, golf courses, and premium schools. High-end properties with significant appreciation and surplus potential.
                </p>
                <div className="bg-white rounded p-3 text-sm">
                  <div className="font-semibold text-gray-900 mb-1">Property Value Range</div>
                  <div className="text-orange-600 font-medium">$385K - $875K</div>
                  <div className="text-gray-600 mt-1">Surplus Potential: $35K - $125K</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-lg p-6 shadow-sm">
                <div className="flex items-center mb-4">
                  <div className="bg-cyan-100 rounded-lg p-2 mr-3">
                    <Scale className="h-6 w-6 text-cyan-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">Port Richey</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Historic waterfront community with Gulf access, older established neighborhoods, and ongoing revitalization efforts. Mix of waterfront and inland properties.
                </p>
                <div className="bg-white rounded p-3 text-sm">
                  <div className="font-semibold text-gray-900 mb-1">Property Value Range</div>
                  <div className="text-cyan-600 font-medium">$165K - $425K</div>
                  <div className="text-gray-600 mt-1">Surplus Potential: $15K - $55K</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg p-6 shadow-sm">
                <div className="flex items-center mb-4">
                  <div className="bg-indigo-100 rounded-lg p-2 mr-3">
                    <CheckCircle className="h-6 w-6 text-indigo-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">Holiday</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Established community with mix of residential neighborhoods, mobile home parks, and newer developments. Growing commercial district along US-19 corridor.
                </p>
                <div className="bg-white rounded p-3 text-sm">
                  <div className="font-semibold text-gray-900 mb-1">Property Value Range</div>
                  <div className="text-indigo-600 font-medium">$185K - $385K</div>
                  <div className="text-gray-600 mt-1">Surplus Potential: $16K - $48K</div>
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
                Pasco County Surplus Funds FAQ
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Common questions about surplus fund recovery in Pasco County, Florida{"'"}s fastest-growing region.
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
                Our Pasco County Services
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Specialized surplus recovery services for all types of property sales in Pasco County{"'"}s diverse markets.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <DollarSign className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Tax Deed Surplus Recovery</h3>
                <p className="text-gray-600 mb-4">
                  Recover surplus funds from Pasco County tax deed sales. We handle all paperwork and county procedures.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services/tax-deed-surplus">Learn More</Link>
                </Button>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Scale className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Foreclosure Surplus Recovery</h3>
                <p className="text-gray-600 mb-4">
                  Professional assistance with foreclosure surplus claims in Pasco County courts and clerk offices.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services/foreclosure-surplus">Learn More</Link>
                </Button>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Users className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Full Recovery Service</h3>
                <p className="text-gray-600 mb-4">
                  Complete surplus fund recovery service covering all types of sales and procedures in Pasco County.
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
                Don{"'"}t Let Pasco County Keep Your Growth Area Surplus
              </h2>
              <p className="text-blue-100 mb-8 text-lg">
                If you lost property to tax sale or foreclosure in Pasco County, you may be entitled to substantial surplus funds. 
                Our experts know the county{"'"}s modern procedures and can help you recover what{"'"}s rightfully yours.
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
                <p>✓ Pasco County procedure experts</p>
                <p>✓ New development and retirement community specialists</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}