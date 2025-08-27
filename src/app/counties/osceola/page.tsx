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
  title: "Recover Surplus Funds in Osceola County, FL - Expert Recovery Services",
  description: "Professional surplus funds recovery in Osceola County, Florida. Expert assistance with tax deed sales, foreclosure surplus, and county-specific procedures. Free consultation available.",
  path: "/counties/osceola",
  keywords: [
    "Osceola County surplus funds",
    "Kissimmee surplus recovery",
    "Osceola County tax deed surplus",
    "foreclosure surplus Osceola",
    "surplus funds recovery St. Cloud FL",
    "Osceola County courthouse surplus",
    "Disney area surplus funds",
    "Poinciana surplus recovery",
    "Celebration surplus funds"
  ]
})

const countyInfo = {
  name: "Osceola County",
  seat: "Kissimmee",
  population: "375,000",
  clerk: "Kelvin Soto",
  courthouse: "2 Courthouse Square, Kissimmee, FL 34741",
  phone: "(407) 742-2000",
  website: "osceolaclerk.com",
  establishedYear: "1887",
  area: "1,506 sq miles",
  majorCities: ["Kissimmee", "St. Cloud", "Poinciana", "Celebration", "Intercession City", "Narcoossee", "Kenansville", "Yeehaw Junction"],
  neighboringCounties: ["Orange", "Polk", "Indian River", "Brevard"]
}

const deadlines = {
  taxDeed: "3 years from date of tax deed sale",
  foreclosure: "Varies - typically 120 days to 2 years", 
  sheriffSale: "Contact clerk within 10 days of discovery",
  generalRule: "Act immediately upon discovery"
}

const faqs = [
  {
    question: "How long do I have to claim surplus funds in Osceola County?",
    answer: "For tax deed sales, you have 3 years from the date of the tax deed sale. For foreclosure surplus, deadlines vary but are typically between 120 days to 2 years. Sheriff{"'"}s sales require immediate action - contact the clerk within 10 days of discovery. Osceola County has streamlined procedures with strict deadline enforcement."
  },
  {
    question: "Where is the Osceola County Courthouse located?",
    answer: "The Osceola County Courthouse is located at 2 Courthouse Square, Kissimmee, FL 34741. The Clerk{"'"}s office handles surplus fund claims and can be reached at (407) 742-2000. Office hours are typically Monday-Friday, 8:00 AM to 5:00 PM."
  },
  {
    question: "What makes Osceola County surplus recovery unique?",
    answer: "Osceola County is the gateway to Disney World and has experienced rapid growth with diverse property types including vacation rentals, investment properties, agricultural land conversion, and planned communities like Celebration. This creates diverse surplus opportunities."
  },
  {
    question: "How much are surplus funds typically worth in Osceola County?",
    answer: "Osceola County surplus funds vary widely based on property location and type. Properties near Disney attractions and in planned communities often have higher values, while agricultural and rural properties may have smaller but still significant surplus amounts, typically ranging from hundreds to tens of thousands of dollars."
  },
  {
    question: "Can I claim surplus funds if I live outside Osceola County?",
    answer: "Yes, you can claim surplus funds regardless of where you currently live. Many Osceola County property owners are vacation property investors, former residents, or out-of-state owners. We assist clients nationwide in recovering their Osceola County surplus funds."
  },
  {
    question: "What about surplus from vacation rental properties near Disney?",
    answer: "Vacation rental properties and investment properties near Disney World and other attractions often have higher property values due to tourism demand. When these properties are sold at tax deed sales or foreclosure, they frequently generate surplus funds due to the premium location values."
  }
]

const processSteps = [
  {
    step: 1,
    title: "Property Research",
    description: "We search Osceola County records to identify surplus funds tied to your former property, including vacation rentals and agricultural conversions."
  },
  {
    step: 2,
    title: "Documentation Preparation", 
    description: "We prepare all required forms and gather necessary supporting documents specific to Osceola County's streamlined procedures."
  },
  {
    step: 3,
    title: "Kissimmee Courthouse Filing",
    description: "We file your claim with the Osceola County Clerk{"'"}s office in Kissimmee and track the processing status through completion."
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
      "name": "Surplus Funds Recovery in Osceola County, FL",
      "description": "Professional surplus funds recovery services for Osceola County, Florida including tax deed surplus and foreclosure surplus recovery for vacation rentals and investment properties near Disney World.",
      "provider": {
        "@type": "Organization",
        "name": "Riverview Assets Recovery",
        "url": "https://riverviewassetsrecoverygroup.com",
        "telephone": "+1-813-444-4241"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Osceola County, Florida"
      },
      "serviceType": "Surplus Funds Recovery",
      "url": "https://riverviewassetsrecoverygroup.com/counties/osceola"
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

export default function OsceolaCountyPage() {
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
                Recover Surplus Funds in Osceola County, FL
              </h1>
              <p className="mt-6 text-lg leading-8 text-blue-100">
                Expert surplus funds recovery services in Osceola County, Florida{"'"}s Disney gateway region. Specializing in 
                vacation rental properties, tourism investments, and navigating Osceola County{"'"}s efficient procedures.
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
                Osceola County Quick Facts
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Essential information for surplus funds recovery in Osceola County, Florida{"'"}s tourism hub.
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

        {/* Osceola County Specifics */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Why Osceola County Expertise Matters
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                As Disney{"'"}s gateway county with diverse property types and rapid growth, Osceola County offers unique tourism-driven surplus opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Tourism Market Dynamics
                </h3>
                <div className="space-y-4">
                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Disney Proximity Properties</h4>
                      <p className="text-gray-600">Properties near Disney World and Universal Studios benefit from premium tourism location values, creating surplus opportunities.</p>
                    </div>
                  </div>
                  
                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Vacation Rental Market</h4>
                      <p className="text-gray-600">High concentration of vacation rental properties and short-term rentals creates frequent surplus recovery opportunities.</p>
                    </div>
                  </div>

                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Planned Communities</h4>
                      <p className="text-gray-600">Master-planned communities like Celebration and newer developments often have significant surplus amounts when sold.</p>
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
                  Osceola County Courthouse Information
                </h3>
                <div className="bg-white rounded-lg p-6 shadow-sm space-y-4">
                  <div className="flex items-start">
                    <MapPin className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div className="ml-3">
                      <p className="font-semibold text-gray-900">Address</p>
                      <p className="text-gray-600">{countyInfo.courthouse}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <Phone className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div className="ml-3">
                      <p className="font-semibold text-gray-900">Phone</p>
                      <p className="text-gray-600">{countyInfo.phone}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <Users className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div className="ml-3">
                      <p className="font-semibold text-gray-900">County Clerk</p>
                      <p className="text-gray-600">{countyInfo.clerk}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <Clock className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div className="ml-3">
                      <p className="font-semibold text-gray-900">Office Hours</p>
                      <p className="text-gray-600">Monday - Friday: 8:00 AM - 5:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Major Cities in Osceola County
                </h3>
                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {countyInfo.majorCities.map((city, index) => (
                      <div key={index} className="text-gray-700">
                        • {city}
                      </div>
                    ))}
                  </div>
                  
                  <div className="border-t pt-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Neighboring Counties</h4>
                    <div className="text-gray-600 text-sm">
                      {countyInfo.neighboringCounties.join(", ")}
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
                Osceola County surplus fund deadlines are strictly enforced. Missing a deadline means 
                permanent loss of your money to the county. Don{"'"}t lose your Disney area surplus!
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
                Osceola County Property Market Insights
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Understanding Disney World adjacent market and tourism hub dynamics affecting property values and surplus fund opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Major Landmarks & Economic Drivers</h3>
                <div className="space-y-4">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Walt Disney World Resort Proximity</h4>
                    <p className="text-gray-600">Adjacent to the world's most visited theme park complex, driving massive tourism demand for vacation rentals, hospitality properties, and investment properties with substantial surplus potential.</p>
                  </div>
                  
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Kissimmee Tourism Corridor</h4>
                    <p className="text-gray-600">Major tourist gateway with hotels, vacation rentals, themed attractions, and dining establishments supporting diverse commercial and residential property markets throughout the region.</p>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Celebration Master-Planned Community</h4>
                    <p className="text-gray-600">Disney-designed town with premium residential properties, commercial districts, and unique community amenities creating high-value properties with significant surplus recovery opportunities.</p>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Tourism Industry Employment Hub</h4>
                    <p className="text-gray-600">Central Florida's tourism employment center supporting workforce housing, service industry properties, and residential developments serving Disney and Universal Studios workers.</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">County-Specific Legal Requirements</h3>
                <div className="space-y-4">
                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Florida Statute 197.582</h4>
                    <p className="text-gray-600">Osceola County must return surplus funds to rightful owners. Disney area tourism markets create unique surplus opportunities from vacation rentals and investment properties.</p>
                  </div>

                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Kissimmee Filing Procedures</h4>
                    <p className="text-gray-600">The county seat processes surplus claims with specialized procedures for vacation rental properties, tourism accommodations, and Disney-area investment properties requiring tourism licensing.</p>
                  </div>

                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Vacation Rental Property Documentation</h4>
                    <p className="text-gray-600">Disney-area vacation rentals and tourism properties may require enhanced documentation for short-term rental permits, tourism taxes, and hospitality licensing affecting surplus recovery.</p>
                  </div>

                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Tourism Investment Considerations</h4>
                    <p className="text-gray-600">Many properties serve as vacation rentals or tourist accommodations, requiring specialized attention to occupancy regulations, tourism development requirements, and seasonal market factors.</p>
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
                Disney Area Tourism Property Market Trends
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                How Disney World proximity and Kissimmee tourism hub dynamics influence property sales and surplus fund availability.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-orange-600 mb-2">$40K - $95K</div>
                <p className="text-gray-600 font-medium">Typical Surplus Range</p>
                <p className="text-sm text-gray-500 mt-2">Disney area and vacation rental properties</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-orange-600 mb-2">75M+</div>
                <p className="text-gray-600 font-medium">Annual Disney Visitors</p>
                <p className="text-sm text-gray-500 mt-2">Driving vacation rental demand</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-orange-600 mb-2">388K+</div>
                <p className="text-gray-600 font-medium">County Population</p>
                <p className="text-sm text-gray-500 mt-2">Growing tourism community</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-orange-600 mb-2">1887</div>
                <p className="text-gray-600 font-medium">County Established</p>
                <p className="text-sm text-gray-500 mt-2">Historic Central Florida region</p>
              </div>
            </div>
          </div>
        </section>

        {/* Neighborhood-Specific Information */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Osceola County Communities We Serve
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Each area in Osceola County has unique characteristics affecting surplus fund recovery potential.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Kissimmee & Disney Area</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Prime Disney World adjacent location</li>
                  <li>• High-density vacation rental properties</li>
                  <li>• Tourist accommodation and hotel districts</li>
                  <li>• Theme park employee housing areas</li>
                  <li>• Investment property and tourism development</li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Celebration</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Disney-designed master-planned community</li>
                  <li>• Premium residential properties and amenities</li>
                  <li>• Unique architectural and community standards</li>
                  <li>• High-value homes and commercial districts</li>
                  <li>• Resort-style community amenities</li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">St. Cloud</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Historic railroad community</li>
                  <li>• Mix of residential and commercial properties</li>
                  <li>• Growing suburban development</li>
                  <li>• Tourism support services and workforce housing</li>
                  <li>• Proximity to Disney and nature areas</li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Poinciana</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Large planned community development</li>
                  <li>• Affordable housing and family neighborhoods</li>
                  <li>• Mix of residential and commercial areas</li>
                  <li>• Growing suburban community</li>
                  <li>• Diverse housing options and price points</li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Four Corners & ChampionsGate</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Upscale golf and resort communities</li>
                  <li>• Luxury residential developments</li>
                  <li>• Golf course and country club properties</li>
                  <li>• Resort-style amenities and services</li>
                  <li>• High-end vacation and permanent residences</li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">West Side Communities</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Rural and agricultural properties</li>
                  <li>• Ranch and farm communities</li>
                  <li>• Mix of residential and agricultural uses</li>
                  <li>• Growing suburban expansion areas</li>
                  <li>• Diverse property types and values</li>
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
                Osceola County Surplus Funds FAQ
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Common questions about recovering surplus funds in Osceola County, Florida{"'"}s Disney gateway region.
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
                Our Osceola County Recovery Services
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Specialized surplus funds recovery services for Disney area properties and tourism investments.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <DollarSign className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Tax Deed Surplus Recovery</h3>
                <p className="text-gray-600 mb-4">
                  Recover surplus funds from Osceola County tax deed sales. We handle all paperwork and county procedures including Disney area properties.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services/tax-deed-surplus">Learn More</Link>
                </Button>
              </div>
              
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Scale className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Foreclosure Surplus Recovery</h3>
                <p className="text-gray-600 mb-4">
                  Navigate Osceola County{"'"}s foreclosure surplus procedures. Specialized expertise in vacation rental and tourism property recovery.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services/foreclosure-surplus">Learn More</Link>
                </Button>
              </div>
              
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <CheckCircle className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Full Recovery Service</h3>
                <p className="text-gray-600 mb-4">
                  Complete end-to-end surplus recovery for all Osceola County property types. From research to check delivery.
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
                Don{"'"}t Let Osceola County Keep Your Tourism Surplus
              </h2>
              <p className="text-blue-100 mb-8 text-lg">
                If you lost property to tax sale or foreclosure in Osceola County, you may be entitled to substantial surplus funds. 
                Our experts know the county{"'"}s procedures and specialize in vacation rental property recovery.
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
                <p>✓ Osceola County procedure experts</p>
                <p>✓ Vacation rental and tourism property specialists</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}