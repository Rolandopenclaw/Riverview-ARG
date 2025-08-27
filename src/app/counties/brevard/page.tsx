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
  title: "Recover Surplus Funds in Brevard County, FL - Space Coast Recovery Services",
  description: "Professional surplus funds recovery in Brevard County, Florida. Expert assistance with tax deed sales, foreclosure surplus, and Space Coast county procedures. Free consultation available.",
  path: "/counties/brevard",
  keywords: [
    "Brevard County surplus funds",
    "Melbourne surplus recovery",
    "Cocoa Beach surplus funds",
    "Brevard County tax deed surplus",
    "foreclosure surplus Brevard",
    "surplus funds recovery Space Coast FL",
    "Brevard County courthouse surplus"
  ]
})

const countyInfo = {
  name: "Brevard County",
  seat: "Viera",
  population: "606,000",
  clerk: "Rachel M. Sadoff",
  courthouse: "400 S Street, Viera, FL 32940",
  phone: "(321) 637-5413",
  website: "brevardclerk.us",
  establishedYear: "1844",
  area: "1,557 sq miles",
  majorCities: ["Melbourne", "Palm Bay", "Titusville", "Cocoa Beach", "Rockledge", "Satellite Beach"],
  neighboringCounties: ["Volusia", "Orange", "Osceola", "Indian River", "Atlantic Ocean"]
}

const deadlines = {
  taxDeed: "3 years from date of tax deed sale",
  foreclosure: "Varies - typically 120 days to 2 years",
  sheriffSale: "Contact clerk within 10 days of discovery", 
  generalRule: "Act immediately upon discovery"
}

const faqs = [
  {
    question: "How long do I have to claim surplus funds in Brevard County?",
    answer: "For tax deed sales, you have 3 years from the date of the tax deed sale. For foreclosure surplus, deadlines vary but are typically between 120 days to 2 years. Sheriff's sales require immediate action - contact the clerk within 10 days of discovery. Brevard County strictly enforces these deadlines."
  },
  {
    question: "Where is the Brevard County Courthouse located?",
    answer: "The Brevard County Government Center is located at 400 S Street, Viera, FL 32940. The Clerk's office handles surplus fund claims and can be reached at (321) 637-5413. Office hours are typically Monday-Friday, 8:00 AM to 5:00 PM."
  },
  {
    question: "What makes Brevard County surplus recovery unique?",
    answer: "Brevard County, known as the Space Coast, has a unique mix of aerospace industry properties, beachfront real estate, and retirement communities. This creates diverse surplus opportunities, especially from high-value coastal properties and commercial space industry facilities."
  },
  {
    question: "Can I claim surplus funds from Kennedy Space Center area properties?",
    answer: "Yes, properties near Kennedy Space Center and Canaveral often generate surplus funds when sold for taxes or foreclosure. The proximity to NASA and aerospace contractors can significantly increase property values, leading to substantial surplus amounts."
  },
  {
    question: "How much are surplus funds typically worth in Brevard County?",
    answer: "Surplus amounts vary widely. Brevard County's beachfront properties and aerospace industry real estate often generate higher surplus amounts, ranging from hundreds to tens of thousands of dollars. Coastal properties particularly tend to have significant surplus due to high market values."
  },
  {
    question: "What's the process for claiming surplus from beach properties in Brevard County?",
    answer: "Beach and coastal properties follow the same procedures as inland properties, but often require additional documentation due to higher values and potential environmental considerations. We handle all aspects of coastal property surplus recovery in Brevard County."
  }
]

const processSteps = [
  {
    step: 1,
    title: "Space Coast Property Research",
    description: "We search Brevard County records to identify surplus funds from your former property, including specialized aerospace and coastal property databases."
  },
  {
    step: 2,
    title: "Documentation Preparation", 
    description: "We prepare all required forms and gather necessary supporting documents specific to Brevard County's procedures."
  },
  {
    step: 3,
    title: "Viera Courthouse Filing",
    description: "We file your claim with the Brevard County Clerk's office in Viera and track the processing status through completion."
  },
  {
    step: 4,
    title: "Fund Recovery",
    description: "Once approved, we ensure you receive your surplus funds promptly and securely, regardless of your current location."
  }
]

// Schema markup for local SEO and FAQ
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "name": "Surplus Funds Recovery in Brevard County, FL",
      "description": "Professional surplus funds recovery services for Brevard County, Florida including tax deed surplus and foreclosure surplus recovery on the Space Coast.",
      "provider": {
        "@type": "Organization",
        "name": "Riverview Assets Recovery",
        "url": "https://riverviewassetsrecoverygroup.com",
        "telephone": "+1-813-444-4241"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Brevard County, Florida"
      },
      "serviceType": "Surplus Funds Recovery",
      "url": "https://riverviewassetsrecoverygroup.com/counties/brevard"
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

export default function BrevardCountyPage() {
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
                Recover Surplus Funds in Brevard County, FL
              </h1>
              <p className="mt-6 text-lg leading-8 text-blue-100">
                Expert surplus funds recovery services in Brevard County, Florida{"'"}s Space Coast. Specializing in 
                tax deed surplus, foreclosure surplus, and coastal property recovery with local expertise.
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
                Brevard County Quick Facts
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Essential information for surplus funds recovery in Brevard County, Florida{"'"}s Space Coast.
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

        {/* Space Coast Specifics */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Why Space Coast Expertise Matters
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Home to Kennedy Space Center and world-famous beaches, Brevard County has unique property markets and surplus opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Space Coast Property Markets
                </h3>
                <div className="space-y-4">
                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Beachfront Properties</h4>
                      <p className="text-gray-600">Cocoa Beach, Melbourne Beach, and Satellite Beach properties often have substantial surplus due to high coastal values.</p>
                    </div>
                  </div>
                  
                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Aerospace Industry Properties</h4>
                      <p className="text-gray-600">Commercial and residential properties near Kennedy Space Center and aerospace contractors.</p>
                    </div>
                  </div>

                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Retirement Communities</h4>
                      <p className="text-gray-600">Active adult communities throughout Brevard County create unique surplus recovery opportunities.</p>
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
                  Brevard County Government Center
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
                  Major Cities in Brevard County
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
                    <h4 className="font-semibold text-gray-900 mb-3">Neighboring Counties & Areas</h4>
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
                Brevard County surplus fund deadlines are strictly enforced. Missing a deadline means 
                permanent loss of your money to the county. Don{"'"}t lose your Space Coast property surplus!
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

        {/* Space Coast & Aerospace Economic Factors */}
        <section className="py-16 sm:py-24 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Space Coast Property Market Insights
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Understanding how NASA, aerospace industry, and coastal location affect property values and surplus fund opportunities in Brevard County.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Major Space Coast Landmarks</h3>
                <div className="space-y-4">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Kennedy Space Center</h4>
                    <p className="text-gray-600">Properties near KSC benefit from aerospace industry employment and tourism, creating premium values and surplus opportunities when sold.</p>
                  </div>
                  
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Cape Canaveral & Cocoa Beach</h4>
                    <p className="text-gray-600">Beachfront and near-beach properties often generate substantial surplus funds due to high coastal real estate values and tourism demand.</p>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Patrick Space Force Base</h4>
                    <p className="text-gray-600">Military presence supports local economy and property values, with nearby residential and commercial properties offering surplus potential.</p>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Melbourne Technology Corridor</h4>
                    <p className="text-gray-600">High-tech industry hub with defense contractors drives commercial real estate values, creating opportunities for significant surplus recoveries.</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">County-Specific Legal Requirements</h3>
                <div className="space-y-4">
                  <div className="border-l-4 border-cyan-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Florida Statute 197.582</h4>
                    <p className="text-gray-600">Brevard County must return surplus funds to rightful owners. Space Coast properties often have complex ownership due to aerospace industry relocations.</p>
                  </div>

                  <div className="border-l-4 border-cyan-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Viera Government Center Procedures</h4>
                    <p className="text-gray-600">Centralized county operations in Viera require specific filing procedures that differ from traditional courthouse-based systems.</p>
                  </div>

                  <div className="border-l-4 border-cyan-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Coastal Property Documentation</h4>
                    <p className="text-gray-600">Beachfront and waterfront properties require additional environmental and zoning documentation for surplus fund claims.</p>
                  </div>

                  <div className="border-l-4 border-cyan-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Aerospace Industry Considerations</h4>
                    <p className="text-gray-600">Properties with aerospace industry connections may require specialized documentation and federal contracting compliance verification.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Brevard County Statistics & Market Trends */}
        <section className="py-16 bg-gray-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Space Coast Property Market Statistics
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                How aerospace industry, tourism, and coastal location influence surplus fund availability.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-cyan-600 mb-2">$25K - $125K</div>
                <p className="text-gray-600 font-medium">Typical Surplus Range</p>
                <p className="text-sm text-gray-500 mt-2">Coastal and aerospace industry properties</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-cyan-600 mb-2">606K+</div>
                <p className="text-gray-600 font-medium">County Population</p>
                <p className="text-sm text-gray-500 mt-2">Growing Space Coast community</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-cyan-600 mb-2">72 Miles</div>
                <p className="text-gray-600 font-medium">Atlantic Coastline</p>
                <p className="text-sm text-gray-500 mt-2">Extensive beachfront properties</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-cyan-600 mb-2">1844</div>
                <p className="text-gray-600 font-medium">County Established</p>
                <p className="text-sm text-gray-500 mt-2">Historic coastal community</p>
              </div>
            </div>
          </div>
        </section>

        {/* Space Coast Communities Information */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Space Coast Communities We Serve
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Each Brevard County community has unique characteristics affecting surplus fund recovery potential.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              <div className="bg-cyan-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Melbourne & Palm Bay</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Largest cities with diverse property types</li>
                  <li>• Technology corridor with high-value commercial</li>
                  <li>• Established residential neighborhoods</li>
                  <li>• Defense contractor and aerospace employment</li>
                  <li>• Growing retail and service sectors</li>
                </ul>
              </div>

              <div className="bg-cyan-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Cocoa Beach & Cape Canaveral</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Premium beachfront and oceanfront properties</li>
                  <li>• Tourism and hospitality investments</li>
                  <li>• Condominiums and vacation rentals</li>
                  <li>• Port Canaveral cruise industry properties</li>
                  <li>• High-value coastal real estate market</li>
                </ul>
              </div>

              <div className="bg-cyan-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Titusville</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Historic downtown with revitalization</li>
                  <li>• Proximity to Kennedy Space Center</li>
                  <li>• Indian River waterfront properties</li>
                  <li>• Mix of residential and commercial development</li>
                  <li>• Space industry worker housing market</li>
                </ul>
              </div>

              <div className="bg-cyan-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Rockledge & Satellite Beach</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Established suburban communities</li>
                  <li>• Higher-end residential neighborhoods</li>
                  <li>• Proximity to beaches and space center</li>
                  <li>• Professional and executive housing</li>
                  <li>• Stable property values with growth potential</li>
                </ul>
              </div>

              <div className="bg-cyan-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Merritt Island</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Unique island location with water access</li>
                  <li>• Kennedy Space Center workforce housing</li>
                  <li>• Wildlife refuge adjacent properties</li>
                  <li>• Waterfront and canal-front homes</li>
                  <li>• Mixed residential and agricultural areas</li>
                </ul>
              </div>

              <div className="bg-cyan-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Indialantic & Indian Harbour Beach</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Exclusive beachfront communities</li>
                  <li>• High-value oceanfront condominiums</li>
                  <li>• Upscale residential developments</li>
                  <li>• Premium coastal real estate market</li>
                  <li>• Retirement and second home properties</li>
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
                Brevard County Surplus Funds FAQ
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Common questions about surplus fund recovery in Brevard County, Florida{"'"}s Space Coast.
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
                Our Brevard County Services
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Specialized surplus recovery services for all types of property sales in Brevard County{"'"}s unique markets.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <DollarSign className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Tax Deed Surplus Recovery</h3>
                <p className="text-gray-600 mb-4">
                  Recover surplus funds from Brevard County tax deed sales. Expert handling of coastal and aerospace properties.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services/tax-deed-surplus">Learn More</Link>
                </Button>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Scale className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Foreclosure Surplus Recovery</h3>
                <p className="text-gray-600 mb-4">
                  Professional assistance with foreclosure surplus claims in Brevard County, including high-value beachfront properties.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services/foreclosure-surplus">Learn More</Link>
                </Button>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Users className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Full Recovery Service</h3>
                <p className="text-gray-600 mb-4">
                  Complete surplus fund recovery service covering all types of sales and procedures in Brevard County.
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
                Don{"'"}t Let Brevard County Keep Your Space Coast Surplus
              </h2>
              <p className="text-blue-100 mb-8 text-lg">
                If you lost property to tax sale or foreclosure in Brevard County, you may be entitled to surplus funds. 
                Our Space Coast experts know the county{"'"}s procedures and can help you recover what{"'"}s rightfully yours.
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
                <p>✓ Brevard County Space Coast experts</p>
                <p>✓ Free consultation and case evaluation</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}