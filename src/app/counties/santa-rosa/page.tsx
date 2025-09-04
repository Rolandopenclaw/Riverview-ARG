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
  title: "Recover Surplus Funds in Santa Rosa County, FL - Expert Recovery Services",
  description: "Professional surplus funds recovery in Santa Rosa County, Florida. Expert assistance with tax deed sales, foreclosure surplus, and county-specific procedures. Free consultation available.",
  path: "/counties/santa-rosa",
  keywords: [
    "Santa Rosa County surplus funds",
    "Milton surplus recovery",
    "Santa Rosa County tax deed surplus",
    "foreclosure surplus Santa Rosa",
    "surplus funds recovery Milton FL",
    "Santa Rosa County courthouse surplus"
  ]
})

const countyInfo = {
  name: "Santa Rosa County",
  seat: "Milton",
  population: "188,000",
  clerk: "Jason D. English",
  courthouse: "6865 Caroline St, Milton, FL 32570",
  phone: "(850) 981-5554",
  website: "santarosaclerk.com",
  establishedYear: "1842",
  area: "1,174 sq miles",
  majorCities: ["Milton", "Navarre", "Gulf Breeze", "Pace", "Jay"],
  neighboringCounties: ["Escambia", "Okaloosa", "Covington", "Conecuh"]
}

const deadlines = {
  taxDeed: "3 years from date of tax deed sale",
  foreclosure: "Varies - typically 120 days to 2 years",
  sheriffSale: "Contact clerk within 10 days of discovery",
  generalRule: "Act immediately upon discovery"
}

const faqs = [
  {
    question: "How long do I have to claim surplus funds in Santa Rosa County?",
    answer: "For tax deed sales, you have 3 years from the date of the tax deed sale. For foreclosure surplus, deadlines vary but are typically between 120 days to 2 years. Sheriff's sales require immediate action - contact the clerk within 10 days of discovery. Time limits are strictly enforced, so don't delay."
  },
  {
    question: "Where is the Santa Rosa County Courthouse located?",
    answer: "The Santa Rosa County Courthouse is located at 6865 Caroline St, Milton, FL 32570. The Clerk's office handles surplus fund claims and can be reached at (850) 981-5554. Office hours are typically Monday-Friday, 8:00 AM to 4:30 PM."
  },
  {
    question: "What documents do I need to claim surplus funds in Santa Rosa County?",
    answer: "Required documents typically include: valid photo ID, proof of ownership or interest in the property, copies of relevant deeds or liens, and properly completed claim forms. Additional documentation may be required depending on your specific situation and the type of surplus."
  },
  {
    question: "How much are surplus funds typically worth in Santa Rosa County?",
    answer: "Surplus amounts vary widely based on property values and debt amounts. In Santa Rosa County, surplus funds can range from a few thousand dollars to tens of thousands. Waterfront properties in Gulf Breeze and Navarre often generate higher surplus amounts due to premium coastal property values."
  },
  {
    question: "Can I claim surplus funds if I live outside Santa Rosa County?",
    answer: "Yes, you can claim surplus funds regardless of where you currently live. Many former property owners move away before discovering they have surplus funds available. We assist clients nationwide in recovering their Santa Rosa County surplus funds."
  },
  {
    question: "What's the difference between tax deed and foreclosure surplus in Santa Rosa County?",
    answer: "Tax deed surplus comes from county tax deed sales when the property sells for more than the taxes owed. Foreclosure surplus results from mortgage foreclosure sales where the sale price exceeds the total debt. Both have different procedures and deadlines in Santa Rosa County."
  }
]

const processSteps = [
  {
    step: 1,
    title: "Property Research",
    description: "We search Santa Rosa County records to identify surplus funds tied to your former property."
  },
  {
    step: 2,
    title: "Documentation Preparation", 
    description: "We prepare all required forms and gather necessary supporting documents for your claim."
  },
  {
    step: 3,
    title: "Clerk Filing",
    description: "We file your claim with the Santa Rosa County Clerk's office and track the processing status."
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
      "name": "Surplus Funds Recovery in Santa Rosa County, FL",
      "description": "Professional surplus funds recovery services for Santa Rosa County, Florida including tax deed surplus and foreclosure surplus recovery.",
      "provider": {
        "@type": "Organization",
        "name": "Riverview Assets Recovery",
        "url": "https://riverviewassetsrecoverygroup.com",
        "telephone": "+1-813-444-4241"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Santa Rosa County, Florida"
      },
      "serviceType": "Surplus Funds Recovery",
      "url": "https://riverviewassetsrecoverygroup.com/counties/santa-rosa"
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

export default function SantaRosaCountyPage() {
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
                Recover Surplus Funds in Santa Rosa County, FL
              </h1>
              <p className="mt-6 text-lg leading-8 text-blue-100">
                Expert surplus funds recovery services in Santa Rosa County, Florida. Specializing in tax deed surplus, 
                foreclosure surplus, and navigating Santa Rosa County{"'"}s specific procedures and deadlines.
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
                Santa Rosa County Quick Facts
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Essential information for surplus funds recovery in Santa Rosa County, Florida.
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

        {/* Santa Rosa County Specifics */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Why Santa Rosa County Expertise Matters
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Northwest Florida{"'"}s coastal gem with waterfront properties and growing communities creating unique surplus opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Coastal & Growing Communities
                </h3>
                <div className="space-y-4">
                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Gulf Coast Waterfront Properties</h4>
                      <p className="text-gray-600">Premium waterfront homes in Gulf Breeze and Navarre often generate substantial surplus funds due to high coastal property values.</p>
                    </div>
                  </div>
                  
                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Military Community Properties</h4>
                      <p className="text-gray-600">Proximity to Pensacola Naval Air Station creates active military housing market with frequent property turnover and surplus opportunities.</p>
                    </div>
                  </div>

                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Rapid Growth Areas</h4>
                      <p className="text-gray-600">Fast-growing communities like Navarre and Pace see frequent development and property sales, increasing surplus fund availability.</p>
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
                  Santa Rosa County Courthouse Information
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
                      <p className="text-gray-600">Monday - Friday: 8:00 AM - 4:30 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Major Cities in Santa Rosa County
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
                Santa Rosa County surplus fund deadlines are strictly enforced. Missing a deadline means 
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

        {/* Gulf Coast & Economic Factors */}
        <section className="py-16 sm:py-24 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Santa Rosa County Property Market Insights
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Understanding the Gulf Coast location and military community impact on property values and surplus opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Major Communities & Attractions</h3>
                <div className="space-y-4">
                  <div className="bg-teal-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Gulf Breeze</h4>
                    <p className="text-gray-600">Upscale coastal community with premium waterfront properties and resort-style amenities creating high-value surplus opportunities.</p>
                  </div>
                  
                  <div className="bg-teal-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Navarre Beach</h4>
                    <p className="text-gray-600">Sugar-white sand beaches and growing vacation rental market drive property values and create frequent surplus recovery opportunities.</p>
                  </div>

                  <div className="bg-teal-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Pensacola Naval Air Station Proximity</h4>
                    <p className="text-gray-600">Military community creates steady housing demand and property turnover, supporting consistent surplus fund availability.</p>
                  </div>

                  <div className="bg-teal-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Blackwater River State Forest</h4>
                    <p className="text-gray-600">Natural recreation area supports eco-tourism and creates demand for rural and recreational properties with surplus potential.</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">County-Specific Legal Requirements</h3>
                <div className="space-y-4">
                  <div className="border-l-4 border-teal-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Florida Statute 197.582</h4>
                    <p className="text-gray-600">Santa Rosa County must return surplus funds to rightful owners. Coastal properties and military housing create unique surplus opportunities throughout the county.</p>
                  </div>

                  <div className="border-l-4 border-teal-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Milton Filing Procedures</h4>
                    <p className="text-gray-600">The county seat has specific procedures for surplus claims involving coastal properties and military-related housing investments.</p>
                  </div>

                  <div className="border-l-4 border-teal-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Waterfront Property Documentation</h4>
                    <p className="text-gray-600">Santa Rosa County requires enhanced documentation for waterfront properties due to higher property values and environmental considerations.</p>
                  </div>

                  <div className="border-l-4 border-teal-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Military Deployment Considerations</h4>
                    <p className="text-gray-600">Property sales and surplus processing may accommodate military deployment schedules and PCS (Permanent Change of Station) moves.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Santa Rosa County Statistics & Trends */}
        <section className="py-16 bg-gray-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Gulf Coast Property Market Trends
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                How coastal location and military community influence property sales and surplus fund availability.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-teal-600 mb-2">$18K - $95K</div>
                <p className="text-gray-600 font-medium">Typical Surplus Range</p>
                <p className="text-sm text-gray-500 mt-2">Coastal and military community properties</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-teal-600 mb-2">16K+</div>
                <p className="text-gray-600 font-medium">Naval Personnel</p>
                <p className="text-sm text-gray-500 mt-2">Creating housing demand and turnover</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-teal-600 mb-2">188K+</div>
                <p className="text-gray-600 font-medium">County Population</p>
                <p className="text-sm text-gray-500 mt-2">Fast-growing coastal community</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-teal-600 mb-2">1842</div>
                <p className="text-gray-600 font-medium">County Established</p>
                <p className="text-sm text-gray-500 mt-2">Historic county with modern growth</p>
              </div>
            </div>
          </div>
        </section>

        {/* Neighborhood-Specific Information */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Santa Rosa County Communities We Serve
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Each area in Santa Rosa County has unique characteristics affecting surplus fund recovery potential.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              <div className="bg-teal-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Milton</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Historic county seat and government center</li>
                  <li>• Blackwater River waterfront properties</li>
                  <li>• Growing residential and commercial areas</li>
                  <li>• Mix of historic and modern neighborhoods</li>
                  <li>• Central location serving entire county</li>
                </ul>
              </div>

              <div className="bg-teal-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Navarre</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Largest community in county</li>
                  <li>• Sugar-white sand beach access</li>
                  <li>• Vacation rental and tourism properties</li>
                  <li>• Military family neighborhoods</li>
                  <li>• Rapid residential development</li>
                </ul>
              </div>

              <div className="bg-teal-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Gulf Breeze</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Upscale coastal community</li>
                  <li>• Premium waterfront properties</li>
                  <li>• Resort-style amenities and golf courses</li>
                  <li>• High property values and luxury homes</li>
                  <li>• Bridge access to Pensacola Beach</li>
                </ul>
              </div>

              <div className="bg-teal-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Pace</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Growing suburban community</li>
                  <li>• Family-oriented neighborhoods</li>
                  <li>• Military family housing area</li>
                  <li>• New construction and developments</li>
                  <li>• Convenient access to Pensacola</li>
                </ul>
              </div>

              <div className="bg-teal-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Jay</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Rural northern community</li>
                  <li>• Agricultural and timber properties</li>
                  <li>• Small town atmosphere</li>
                  <li>• Close to Alabama border</li>
                  <li>• Mix of rural and residential properties</li>
                </ul>
              </div>

              <div className="bg-teal-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Bagdad</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Historic mill town community</li>
                  <li>• Blackwater River access</li>
                  <li>• Historic homes and properties</li>
                  <li>• Rural and recreational land</li>
                  <li>• Growing interest in historic preservation</li>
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
                Santa Rosa County Surplus Funds FAQ
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Common questions about surplus fund recovery in Santa Rosa County, Florida.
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
                Our Santa Rosa County Services
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Specialized surplus recovery services for all types of property sales in Santa Rosa County.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <DollarSign className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Tax Deed Surplus Recovery</h3>
                <p className="text-gray-600 mb-4">
                  Recover surplus funds from Santa Rosa County tax deed sales. We handle all paperwork and county procedures.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services/tax-deed-surplus">Learn More</Link>
                </Button>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Scale className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Foreclosure Surplus Recovery</h3>
                <p className="text-gray-600 mb-4">
                  Professional assistance with foreclosure surplus claims in Santa Rosa County courts and clerk offices.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services/foreclosure-surplus">Learn More</Link>
                </Button>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Users className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Full Recovery Service</h3>
                <p className="text-gray-600 mb-4">
                  Complete surplus fund recovery service covering all types of sales and procedures in Santa Rosa County.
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
                Don{"'"}t Let Santa Rosa County Keep Your Money
              </h2>
              <p className="text-blue-100 mb-8 text-lg">
                If you lost property to tax sale or foreclosure in Santa Rosa County, you may be entitled to surplus funds. 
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
                <p>✓ Santa Rosa County procedure experts</p>
                <p>✓ Free consultation and case evaluation</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}