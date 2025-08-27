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
  title: "Recover Surplus Funds in Broward County, FL - Expert Recovery Services",
  description: "Professional surplus funds recovery in Broward County, Florida. Expert assistance with tax deed sales, foreclosure surplus, and county-specific procedures. Free consultation available.",
  path: "/counties/broward",
  keywords: [
    "Broward County surplus funds",
    "Fort Lauderdale surplus recovery",
    "Broward County tax deed surplus",
    "foreclosure surplus Broward",
    "surplus funds recovery Fort Lauderdale FL",
    "Broward County courthouse surplus"
  ]
})

const countyInfo = {
  name: "Broward County",
  seat: "Fort Lauderdale",
  population: "1,944,000",
  clerk: "Joe Scott",
  courthouse: "201 SE 6th St, Fort Lauderdale, FL 33301",
  phone: "(954) 831-6565",
  website: "browardclerk.org",
  establishedYear: "1915",
  area: "1,320 sq miles",
  majorCities: ["Fort Lauderdale", "Hollywood", "Pembroke Pines", "Coral Springs", "Pompano Beach"],
  neighboringCounties: ["Palm Beach", "Miami-Dade", "Hendry", "Collier"]
}

const deadlines = {
  taxDeed: "3 years from date of tax deed sale",
  foreclosure: "Varies - typically 120 days to 2 years",
  sheriffSale: "Contact clerk within 10 days of discovery",
  generalRule: "Act immediately upon discovery"
}

const faqs = [
  {
    question: "How long do I have to claim surplus funds in Broward County?",
    answer: "For tax deed sales, you have 3 years from the date of the tax deed sale. For foreclosure surplus, deadlines vary but are typically between 120 days to 2 years. Sheriff's sales require immediate action - contact the clerk within 10 days of discovery. Time limits are strictly enforced, so don't delay."
  },
  {
    question: "Where is the Broward County Courthouse located?",
    answer: "The Broward County Courthouse is located at 201 SE 6th St, Fort Lauderdale, FL 33301. The Clerk's office handles surplus fund claims and can be reached at (954) 831-6565. Office hours are typically Monday-Friday, 8:00 AM to 5:00 PM."
  },
  {
    question: "What documents do I need to claim surplus funds in Broward County?",
    answer: "Required documents typically include: valid photo ID, proof of ownership or interest in the property, copies of relevant deeds or liens, and properly completed claim forms. Additional documentation may be required depending on your specific situation and the type of surplus."
  },
  {
    question: "How much are surplus funds typically worth in Broward County?",
    answer: "Surplus amounts vary widely based on property values and debt amounts. In Broward County, surplus funds can range from a few hundred dollars to tens of thousands. Coastal properties and luxury developments often generate higher surplus amounts due to increased property values."
  },
  {
    question: "Can I claim surplus funds if I live outside Broward County?",
    answer: "Yes, you can claim surplus funds regardless of where you currently live. Many former property owners move away before discovering they have surplus funds available. We assist clients nationwide in recovering their Broward County surplus funds."
  },
  {
    question: "What's the difference between tax deed and foreclosure surplus in Broward County?",
    answer: "Tax deed surplus comes from county tax deed sales when the property sells for more than the taxes owed. Foreclosure surplus results from mortgage foreclosure sales where the sale price exceeds the total debt. Both have different procedures and deadlines in Broward County."
  }
]

const processSteps = [
  {
    step: 1,
    title: "Property Research",
    description: "We search Broward County records to identify surplus funds tied to your former property."
  },
  {
    step: 2,
    title: "Documentation Preparation", 
    description: "We prepare all required forms and gather necessary supporting documents for your claim."
  },
  {
    step: 3,
    title: "Clerk Filing",
    description: "We file your claim with the Broward County Clerk's office and track the processing status."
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
      "name": "Surplus Funds Recovery in Broward County, FL",
      "description": "Professional surplus funds recovery services for Broward County, Florida including tax deed surplus and foreclosure surplus recovery.",
      "provider": {
        "@type": "Organization",
        "name": "Riverview Assets Recovery",
        "url": "https://riverviewassetsrecoverygroup.com",
        "telephone": "+1-813-444-4241"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Broward County, Florida"
      },
      "serviceType": "Surplus Funds Recovery",
      "url": "https://riverviewassetsrecoverygroup.com/counties/broward"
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

export default function BrowardCountyPage() {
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
                Recover Surplus Funds in Broward County, FL
              </h1>
              <p className="mt-6 text-lg leading-8 text-blue-100">
                Expert surplus funds recovery services in Broward County, Florida. Specializing in tax deed surplus, 
                foreclosure surplus, and navigating Broward County{"'"}s specific procedures and deadlines.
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
                Broward County Quick Facts
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Essential information for surplus funds recovery in Broward County, Florida.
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

        {/* Broward County Specifics */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Why Broward County Expertise Matters
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Home to Fort Lauderdale and major coastal developments, Broward County has unique property dynamics and significant surplus fund opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Coastal Real Estate Dynamics
                </h3>
                <div className="space-y-4">
                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Waterfront Properties</h4>
                      <p className="text-gray-600">High-value coastal properties along the Intracoastal and Atlantic often generate substantial surplus funds.</p>
                    </div>
                  </div>
                  
                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Luxury Developments</h4>
                      <p className="text-gray-600">Fort Lauderdale{"'"}s luxury condo market and developments create significant opportunities for surplus fund recovery.</p>
                    </div>
                  </div>

                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Commercial Marine Properties</h4>
                      <p className="text-gray-600">Marina and port-related commercial properties often have complex ownership structures with higher surplus amounts.</p>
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
                  Broward County Courthouse Information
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
                  Major Cities in Broward County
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
                Broward County surplus fund deadlines are strictly enforced. Missing a deadline means 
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

        {/* South Florida Luxury Market & Economic Factors */}
        <section className="py-16 sm:py-24 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Broward County Luxury Property Market Insights
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Understanding South Florida{"'"}s luxury real estate market and how coastal location, international investment, and high property values create substantial surplus fund opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Major Luxury Areas & Landmarks</h3>
                <div className="space-y-4">
                  <div className="bg-purple-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Fort Lauderdale Beach & Las Olas</h4>
                    <p className="text-gray-600">Oceanfront luxury condos and high-end commercial properties generate some of the highest surplus fund amounts in Florida due to premium coastal values.</p>
                  </div>
                  
                  <div className="bg-purple-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Hollywood Beach & Boardwalk</h4>
                    <p className="text-gray-600">Beachfront properties and resort developments create significant surplus opportunities from both residential and commercial foreclosures and tax sales.</p>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Port Everglades</h4>
                    <p className="text-gray-600">Major cruise port drives commercial real estate values in surrounding areas, with industrial and hospitality properties offering substantial surplus potential.</p>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Coral Springs & Parkland</h4>
                    <p className="text-gray-600">Affluent inland communities with high-value residential properties create opportunities for significant surplus recoveries from luxury homes and estates.</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">County-Specific Legal Requirements</h3>
                <div className="space-y-4">
                  <div className="border-l-4 border-purple-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Florida Statute 197.582</h4>
                    <p className="text-gray-600">Broward County handles high-volume surplus cases due to extensive luxury real estate and international property ownership requiring specialized procedures.</p>
                  </div>

                  <div className="border-l-4 border-purple-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Fort Lauderdale Courthouse Procedures</h4>
                    <p className="text-gray-600">High-volume processing center with specific protocols for luxury properties, international ownership, and complex commercial real estate surplus claims.</p>
                  </div>

                  <div className="border-l-4 border-purple-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">International Property Documentation</h4>
                    <p className="text-gray-600">Many properties have international owners requiring additional documentation, translation services, and specialized legal procedures for surplus recovery.</p>
                  </div>

                  <div className="border-l-4 border-purple-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">High-Value Property Verification</h4>
                    <p className="text-gray-600">Luxury properties require enhanced identity verification and ownership documentation due to higher surplus amounts and potential fraud concerns.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Broward County Market Statistics */}
        <section className="py-16 bg-gray-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                South Florida Luxury Market Statistics
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                How luxury real estate, international investment, and coastal location drive surplus fund values in Broward County.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-purple-600 mb-2">$35K - $200K+</div>
                <p className="text-gray-600 font-medium">Typical Surplus Range</p>
                <p className="text-sm text-gray-500 mt-2">Luxury coastal and commercial properties</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-purple-600 mb-2">1.94M</div>
                <p className="text-gray-600 font-medium">County Population</p>
                <p className="text-sm text-gray-500 mt-2">Second-largest county in Florida</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-purple-600 mb-2">24 Miles</div>
                <p className="text-gray-600 font-medium">Atlantic Coastline</p>
                <p className="text-sm text-gray-500 mt-2">Premium beachfront real estate</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-purple-600 mb-2">$650K</div>
                <p className="text-gray-600 font-medium">Median Home Value</p>
                <p className="text-sm text-gray-500 mt-2">High-value property market</p>
              </div>
            </div>
          </div>
        </section>

        {/* Broward County Communities */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Broward County Communities We Serve
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Each Broward County community offers unique surplus recovery opportunities based on property types and market values.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              <div className="bg-purple-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Fort Lauderdale</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Las Olas luxury waterfront condominiums</li>
                  <li>• Downtown high-rise commercial properties</li>
                  <li>• Yacht and marina industry real estate</li>
                  <li>• International business district properties</li>
                  <li>• Beach and Intracoastal luxury homes</li>
                </ul>
              </div>

              <div className="bg-purple-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Hollywood</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Hollywood Beach luxury resort properties</li>
                  <li>• Boardwalk commercial and hospitality</li>
                  <li>• High-rise beachfront condominiums</li>
                  <li>• International investment properties</li>
                  <li>• Young Circle arts and entertainment district</li>
                </ul>
              </div>

              <div className="bg-purple-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Pembroke Pines & Miramar</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Large planned communities and subdivisions</li>
                  <li>• Single-family luxury home developments</li>
                  <li>• Corporate headquarters and office parks</li>
                  <li>• Shopping centers and retail developments</li>
                  <li>• Family-oriented suburban neighborhoods</li>
                </ul>
              </div>

              <div className="bg-purple-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Coral Springs & Parkland</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Affluent master-planned communities</li>
                  <li>• High-value single-family estates</li>
                  <li>• Golf course and country club properties</li>
                  <li>• Top-rated school district areas</li>
                  <li>• Executive and professional housing markets</li>
                </ul>
              </div>

              <div className="bg-purple-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Pompano Beach</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Beachfront high-rise developments</li>
                  <li>• Isle of Capri waterfront properties</li>
                  <li>• Commercial fishing and marina properties</li>
                  <li>• Mixed residential and commercial districts</li>
                  <li>• Redevelopment areas with growth potential</li>
                </ul>
              </div>

              <div className="bg-purple-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Weston & Southwest Broward</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Luxury gated communities and estates</li>
                  <li>• High-end shopping and lifestyle centers</li>
                  <li>• Corporate campuses and business parks</li>
                  <li>• Country clubs and resort-style amenities</li>
                  <li>• International resident communities</li>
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
                Broward County Surplus Funds FAQ
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Common questions about surplus fund recovery in Broward County, Florida.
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
                Our Broward County Services
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Specialized surplus recovery services for all types of property sales in Broward County.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <DollarSign className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Tax Deed Surplus Recovery</h3>
                <p className="text-gray-600 mb-4">
                  Recover surplus funds from Broward County tax deed sales. We handle all paperwork and county procedures.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services/tax-deed-surplus">Learn More</Link>
                </Button>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Scale className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Foreclosure Surplus Recovery</h3>
                <p className="text-gray-600 mb-4">
                  Professional assistance with foreclosure surplus claims in Broward County courts and clerk offices.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services/foreclosure-surplus">Learn More</Link>
                </Button>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Users className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Full Recovery Service</h3>
                <p className="text-gray-600 mb-4">
                  Complete surplus fund recovery service covering all types of sales and procedures in Broward County.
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
                Don{"'"}t Let Broward County Keep Your Money
              </h2>
              <p className="text-blue-100 mb-8 text-lg">
                If you lost property to tax sale or foreclosure in Broward County, you may be entitled to surplus funds. 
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
                <p>✓ Broward County procedure experts</p>
                <p>✓ Free consultation and case evaluation</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}