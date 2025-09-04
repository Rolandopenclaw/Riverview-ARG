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
  title: "Recover Surplus Funds in Orange County, FL - Expert Recovery Services",
  description: "Professional surplus funds recovery in Orange County, Florida. Expert assistance with tax deed sales, foreclosure surplus, and county-specific procedures. Free consultation available.",
  path: "/counties/orange",
  keywords: [
    "Orange County surplus funds",
    "Orlando surplus recovery",
    "Orange County tax deed surplus",
    "foreclosure surplus Orange",
    "surplus funds recovery Orlando FL",
    "Orange County courthouse surplus"
  ]
})

const countyInfo = {
  name: "Orange County",
  seat: "Orlando",
  population: "1.4M",
  clerk: "Tiffany Moore Russell",
  courthouse: "425 N Orange Ave, Orlando, FL 32801",
  phone: "(407) 836-2000",
  website: "myorangeclerk.com",
  establishedYear: "1845",
  area: "1,003 sq miles",
  majorCities: ["Orlando", "Winter Park", "Apopka", "Ocoee", "Winter Garden", "Maitland"],
  neighboringCounties: ["Seminole", "Volusia", "Brevard", "Osceola", "Polk", "Lake"]
}

const deadlines = {
  taxDeed: "3 years from date of tax deed sale",
  foreclosure: "Varies - typically 120 days to 2 years",
  sheriffSale: "Contact clerk within 10 days of discovery",
  generalRule: "Act immediately upon discovery"
}

const faqs = [
  {
    question: "How long do I have to claim surplus funds in Orange County?",
    answer: "For tax deed sales, you have 3 years from the date of the tax deed sale. For foreclosure surplus, deadlines vary but are typically between 120 days to 2 years. Sheriff's sales require immediate action - contact the clerk within 10 days of discovery. Time limits are strictly enforced, so don't delay."
  },
  {
    question: "Where is the Orange County Courthouse located?",
    answer: "The Orange County Courthouse is located at 425 N Orange Ave, Orlando, FL 32801. The Clerk's office handles surplus fund claims and can be reached at (407) 836-2000. Office hours are typically Monday-Friday, 8:00 AM to 5:00 PM."
  },
  {
    question: "What documents do I need to claim surplus funds in Orange County?",
    answer: "Required documents typically include: valid photo ID, proof of ownership or interest in the property, copies of relevant deeds or liens, and properly completed claim forms. Additional documentation may be required depending on your specific situation and the type of surplus."
  },
  {
    question: "How much are surplus funds typically worth in Orange County?",
    answer: "Surplus amounts vary widely based on property values and debt amounts. In Orange County, surplus funds can range from a few thousand dollars to tens of thousands. Orlando area properties and commercial properties often generate higher surplus amounts due to increased property values from tourism and business activity."
  },
  {
    question: "Can I claim surplus funds if I live outside Orange County?",
    answer: "Yes, you can claim surplus funds regardless of where you currently live. Many former property owners move away before discovering they have surplus funds available. We assist clients nationwide in recovering their Orange County surplus funds."
  },
  {
    question: "What's the difference between tax deed and foreclosure surplus in Orange County?",
    answer: "Tax deed surplus comes from county tax deed sales when the property sells for more than the taxes owed. Foreclosure surplus results from mortgage foreclosure sales where the sale price exceeds the total debt. Both have different procedures and deadlines in Orange County."
  }
]

const processSteps = [
  {
    step: 1,
    title: "Property Research",
    description: "We search Orange County records to identify surplus funds tied to your former property."
  },
  {
    step: 2,
    title: "Documentation Preparation", 
    description: "We prepare all required forms and gather necessary supporting documents for your claim."
  },
  {
    step: 3,
    title: "Clerk Filing",
    description: "We file your claim with the Orange County Clerk's office and track the processing status."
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
      "name": "Surplus Funds Recovery in Orange County, FL",
      "description": "Professional surplus funds recovery services for Orange County, Florida including tax deed surplus and foreclosure surplus recovery.",
      "provider": {
        "@type": "Organization",
        "name": "Riverview Assets Recovery",
        "url": "https://riverviewassetsrecoverygroup.com",
        "telephone": "+1-813-444-4241"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Orange County, Florida"
      },
      "serviceType": "Surplus Funds Recovery",
      "url": "https://riverviewassetsrecoverygroup.com/counties/orange"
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

export default function OrangeCountyPage() {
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
                Recover Surplus Funds in Orange County, FL
              </h1>
              <p className="mt-6 text-lg leading-8 text-blue-100">
                Expert surplus funds recovery services in Orange County, Florida. Specializing in tax deed surplus, 
                foreclosure surplus, and navigating Orange County{"'"}s specific procedures and deadlines.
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
                Orange County Quick Facts
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Essential information for surplus funds recovery in Orange County, Florida.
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

        {/* Orange County Specifics */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Why Orange County Expertise Matters
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Home to Orlando and major theme parks, Orange County has unique property dynamics and surplus fund opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Tourism & Business Hub
                </h3>
                <div className="space-y-4">
                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Theme Park Tourism Properties</h4>
                      <p className="text-gray-600">High-value investment properties near Disney World and Universal Studios often generate significant surplus funds.</p>
                    </div>
                  </div>
                  
                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Commercial Real Estate</h4>
                      <p className="text-gray-600">Orlando{"'"}s growing business district and International Drive properties create substantial surplus recovery opportunities.</p>
                    </div>
                  </div>

                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Vacation Rental Market</h4>
                      <p className="text-gray-600">Short-term rental properties and vacation homes frequently have surplus funds available after tax deed sales.</p>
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
                  Orange County Courthouse Information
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
                  Major Cities in Orange County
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
                Orange County surplus fund deadlines are strictly enforced. Missing a deadline means 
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

        {/* Theme Parks & Economic Factors */}
        <section className="py-16 sm:py-24 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Orange County Property Market Insights
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Understanding Orlando{"'"}s theme park economy and tourism impact on property values and surplus fund opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Major Tourist Attractions & Business Areas</h3>
                <div className="space-y-4">
                  <div className="bg-orange-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Walt Disney World Resort</h4>
                    <p className="text-gray-600">The world{"'"}s most visited vacation resort drives massive tourism and creates premium property values in surrounding areas with significant surplus potential.</p>
                  </div>
                  
                  <div className="bg-orange-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Universal Orlando Resort</h4>
                    <p className="text-gray-600">Major theme park destination supports nearby hospitality investments and vacation rental properties that frequently generate surplus funds.</p>
                  </div>

                  <div className="bg-orange-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">International Drive</h4>
                    <p className="text-gray-600">Tourist corridor with hotels, restaurants, and entertainment venues creates commercial properties with high surplus recovery potential.</p>
                  </div>

                  <div className="bg-orange-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Orlando International Airport</h4>
                    <p className="text-gray-600">One of the busiest airports globally supports commercial real estate and hospitality properties with substantial surplus opportunities.</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">County-Specific Legal Requirements</h3>
                <div className="space-y-4">
                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Florida Statute 197.582</h4>
                    <p className="text-gray-600">Orange County must return surplus funds to rightful owners. Tourism properties and vacation rentals create unique surplus opportunities throughout the county.</p>
                  </div>

                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Orlando Filing Procedures</h4>
                    <p className="text-gray-600">The county seat has specific procedures for surplus claims involving tourism-related properties and short-term rental investments.</p>
                  </div>

                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Commercial Property Documentation</h4>
                    <p className="text-gray-600">Orange County requires enhanced documentation for properties with tourism, hospitality, or commercial designations due to higher property values.</p>
                  </div>

                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Seasonal Market Considerations</h4>
                    <p className="text-gray-600">Property sales and surplus processing may be affected by tourism seasons and vacation rental market cycles throughout the year.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Orange County Statistics & Trends */}
        <section className="py-16 bg-gray-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Tourism Capital Property Market Trends
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                How Orlando{"'"}s tourism economy influences property sales and surplus fund availability.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-orange-600 mb-2">$25K - $150K</div>
                <p className="text-gray-600 font-medium">Typical Surplus Range</p>
                <p className="text-sm text-gray-500 mt-2">Tourism properties and commercial real estate</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-orange-600 mb-2">75M+</div>
                <p className="text-gray-600 font-medium">Annual Visitors</p>
                <p className="text-sm text-gray-500 mt-2">Drives demand for investment properties</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-orange-600 mb-2">1.4M+</div>
                <p className="text-gray-600 font-medium">County Population</p>
                <p className="text-sm text-gray-500 mt-2">Fastest growing metro area</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-orange-600 mb-2">1845</div>
                <p className="text-gray-600 font-medium">County Established</p>
                <p className="text-sm text-gray-500 mt-2">Historic community with diverse properties</p>
              </div>
            </div>
          </div>
        </section>

        {/* Neighborhood-Specific Information */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Orange County Communities We Serve
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Each area in Orange County has unique characteristics affecting surplus fund recovery potential.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Orlando Metro Area</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Downtown Orlando business district</li>
                  <li>• Theme park corridor properties</li>
                  <li>• International Drive tourism zone</li>
                  <li>• Convention Center area hotels</li>
                  <li>• Airport vicinity commercial properties</li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Winter Park</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Upscale residential neighborhoods</li>
                  <li>• Cultural district and museums</li>
                  <li>• Rollins College area properties</li>
                  <li>• Chain of Lakes luxury homes</li>
                  <li>• Historic downtown commercial district</li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Apopka</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Northwest Orange County suburbs</li>
                  <li>• Growing residential developments</li>
                  <li>• Agricultural and nursery properties</li>
                  <li>• Lake Apopka waterfront homes</li>
                  <li>• Mixed residential and commercial areas</li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Winter Garden</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Historic downtown revitalization</li>
                  <li>• West Orange Trail communities</li>
                  <li>• Family-oriented suburban neighborhoods</li>
                  <li>• Growing commercial developments</li>
                  <li>• Mix of new and established properties</li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Ocoee</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Suburban residential communities</li>
                  <li>• West Orange Trail access</li>
                  <li>• Growing retail and commercial areas</li>
                  <li>• Family neighborhoods and schools</li>
                  <li>• Mix of established and new developments</li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Maitland</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Established residential neighborhoods</li>
                  <li>• Art center and cultural district</li>
                  <li>• Professional office complexes</li>
                  <li>• Chain of Lakes waterfront properties</li>
                  <li>• Historic downtown area</li>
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
                Orange County Surplus Funds FAQ
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Common questions about surplus fund recovery in Orange County, Florida.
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
                Our Orange County Services
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Specialized surplus recovery services for all types of property sales in Orange County.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <DollarSign className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Tax Deed Surplus Recovery</h3>
                <p className="text-gray-600 mb-4">
                  Recover surplus funds from Orange County tax deed sales. We handle all paperwork and county procedures.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services/tax-deed-surplus">Learn More</Link>
                </Button>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Scale className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Foreclosure Surplus Recovery</h3>
                <p className="text-gray-600 mb-4">
                  Professional assistance with foreclosure surplus claims in Orange County courts and clerk offices.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services/foreclosure-surplus">Learn More</Link>
                </Button>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Users className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Full Recovery Service</h3>
                <p className="text-gray-600 mb-4">
                  Complete surplus fund recovery service covering all types of sales and procedures in Orange County.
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
                Don{"'"}t Let Orange County Keep Your Money
              </h2>
              <p className="text-blue-100 mb-8 text-lg">
                If you lost property to tax sale or foreclosure in Orange County, you may be entitled to surplus funds. 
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
                <p>✓ Orange County procedure experts</p>
                <p>✓ Free consultation and case evaluation</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}