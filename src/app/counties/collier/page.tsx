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
  title: "Recover Surplus Funds in Collier County, FL - Expert Recovery Services",
  description: "Professional surplus funds recovery in Collier County, Florida. Expert assistance with tax deed sales, foreclosure surplus, and county-specific procedures. Free consultation available.",
  path: "/counties/collier",
  keywords: [
    "Collier County surplus funds",
    "Naples surplus recovery",
    "Collier County tax deed surplus",
    "foreclosure surplus Collier",
    "surplus funds recovery Naples FL",
    "Collier County courthouse surplus"
  ]
})

const countyInfo = {
  name: "Collier County",
  seat: "Naples",
  population: "384,000",
  clerk: "Crystal K. Kinzel",
  courthouse: "3315 Tamiami Trail E, Naples, FL 34112",
  phone: "(239) 252-8800",
  website: "collierclerk.com",
  establishedYear: "1923",
  area: "2,025 sq miles",
  majorCities: ["Naples", "Marco Island", "Immokalee", "Everglades City"],
  neighboringCounties: ["Lee", "Hendry", "Broward", "Monroe", "Miami-Dade"]
}

const deadlines = {
  taxDeed: "3 years from date of tax deed sale",
  foreclosure: "Varies - typically 120 days to 2 years",
  sheriffSale: "Contact clerk within 10 days of discovery",
  generalRule: "Act immediately upon discovery"
}

const faqs = [
  {
    question: "How long do I have to claim surplus funds in Collier County?",
    answer: "For tax deed sales, you have 3 years from the date of the tax deed sale. For foreclosure surplus, deadlines vary but are typically between 120 days to 2 years. Sheriff's sales require immediate action - contact the clerk within 10 days of discovery. Time limits are strictly enforced, so don't delay."
  },
  {
    question: "Where is the Collier County Courthouse located?",
    answer: "The Collier County Courthouse is located at 3315 Tamiami Trail E, Naples, FL 34112. The Clerk's office handles surplus fund claims and can be reached at (239) 252-8800. Office hours are typically Monday-Friday, 8:00 AM to 5:00 PM."
  },
  {
    question: "What documents do I need to claim surplus funds in Collier County?",
    answer: "Required documents typically include: valid photo ID, proof of ownership or interest in the property, copies of relevant deeds or liens, and properly completed claim forms. Additional documentation may be required depending on your specific situation and the type of surplus."
  },
  {
    question: "How much are surplus funds typically worth in Collier County?",
    answer: "Surplus amounts vary widely based on property values and debt amounts. In Collier County, surplus funds can range from a few hundred dollars to tens of thousands. High-value properties in Naples and Marco Island often generate higher surplus amounts due to increased property values."
  },
  {
    question: "Can I claim surplus funds if I live outside Collier County?",
    answer: "Yes, you can claim surplus funds regardless of where you currently live. Many former property owners move away before discovering they have surplus funds available. We assist clients nationwide in recovering their Collier County surplus funds."
  },
  {
    question: "What's the difference between tax deed and foreclosure surplus in Collier County?",
    answer: "Tax deed surplus comes from county tax deed sales when the property sells for more than the taxes owed. Foreclosure surplus results from mortgage foreclosure sales where the sale price exceeds the total debt. Both have different procedures and deadlines in Collier County."
  }
]

const processSteps = [
  {
    step: 1,
    title: "Property Research",
    description: "We search Collier County records to identify surplus funds tied to your former property."
  },
  {
    step: 2,
    title: "Documentation Preparation",
    description: "We prepare all required forms and gather necessary supporting documents for your claim."
  },
  {
    step: 3,
    title: "Clerk Filing",
    description: "We file your claim with the Collier County Clerk's office and track the processing status."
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
      "name": "Surplus Funds Recovery in Collier County, FL",
      "description": "Professional surplus funds recovery services for Collier County, Florida including tax deed surplus and foreclosure surplus recovery.",
      "provider": {
        "@type": "Organization",
        "name": "Riverview Assets Recovery",
        "url": "https://riverviewassetsrecoverygroup.com",
        "telephone": "+1-813-444-4241"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Collier County, Florida"
      },
      "serviceType": "Surplus Funds Recovery",
      "url": "https://riverviewassetsrecoverygroup.com/counties/collier"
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

export default function CollierCountyPage() {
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
                Recover Surplus Funds in Collier County, FL
              </h1>
              <p className="mt-6 text-lg leading-8 text-blue-100">
                Expert surplus funds recovery services in Collier County, Florida. Specializing in tax deed surplus, 
                foreclosure surplus, and navigating Collier County{''}s specific procedures and deadlines.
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
                Collier County Quick Facts
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Essential information for surplus funds recovery in Collier County, Florida.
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

        {/* Collier County Specifics */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Why Collier County Expertise Matters
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Known for its affluent communities and coastal properties, Collier County has unique property dynamics and surplus fund opportunities.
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
                      <p className="text-gray-600">Luxury homes and coastal properties often result in significant surplus funds from tax deed and foreclosure sales.</p>
                    </div>
                  </div>

                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Investment Property Market</h4>
                      <p className="text-gray-600">Active real estate investment market means more opportunities for surplus fund recovery.</p>
                    </div>
                  </div>

                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Commercial Properties</h4>
                      <p className="text-gray-600">Naples and Marco Island commercial properties often have substantial surplus amounts when sold.</p>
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
                  Collier County Courthouse Information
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
                      <h4 className="font-semibold text-gray-900">Clerk{''}s Office</h4>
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
                  Major Cities in Collier County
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
                Collier County surplus fund deadlines are strictly enforced. Missing a deadline means 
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
                  <h3 className="font-semibold text-red-900 mb-2">Sheriff{''}s Sales</h3>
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

        {/* Naples Luxury Resort & Paradise Coast Market */}
        <section className="py-16 sm:py-24 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Paradise Coast Luxury Property Market Insights
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Understanding Southwest Florida{"'"}s paradise coast luxury market and how resort destinations, seasonal residents, and ultra-high property values create exceptional surplus fund opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Major Paradise Coast Destinations</h3>
                <div className="space-y-4">
                  <div className="bg-emerald-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Naples Downtown & Fifth Avenue</h4>
                    <p className="text-gray-600">Ultra-luxury downtown condos and high-end retail properties generate some of the highest surplus fund amounts in Southwest Florida.</p>
                  </div>
                  
                  <div className="bg-emerald-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Marco Island</h4>
                    <p className="text-gray-600">Exclusive island resort community with luxury beachfront condominiums and vacation rental properties offering substantial surplus potential.</p>
                  </div>

                  <div className="bg-emerald-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Bonita Springs</h4>
                    <p className="text-gray-600">Golf course communities and luxury developments create opportunities for significant surplus recoveries from high-value residential properties.</p>
                  </div>

                  <div className="bg-emerald-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Everglades & Immokalee</h4>
                    <p className="text-gray-600">Agricultural and undeveloped land with development potential, plus eco-tourism properties near Everglades National Park.</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">County-Specific Legal Requirements</h3>
                <div className="space-y-4">
                  <div className="border-l-4 border-emerald-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Florida Statute 197.582</h4>
                    <p className="text-gray-600">Collier County processes high-value surplus claims with enhanced procedures for luxury properties and seasonal resident ownership verification.</p>
                  </div>

                  <div className="border-l-4 border-emerald-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Naples Government Complex Procedures</h4>
                    <p className="text-gray-600">Specialized processing for resort properties, vacation homes, and luxury developments with complex ownership structures and seasonal occupancy.</p>
                  </div>

                  <div className="border-l-4 border-emerald-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Seasonal Resident Documentation</h4>
                    <p className="text-gray-600">Many properties owned by seasonal residents require additional address verification and communication procedures for surplus fund claims.</p>
                  </div>

                  <div className="border-l-4 border-emerald-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Resort Property Considerations</h4>
                    <p className="text-gray-600">Vacation rental and resort properties may have rental management companies involved, requiring specialized documentation and notification procedures.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Collier County Paradise Coast Statistics */}
        <section className="py-16 bg-gray-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Paradise Coast Luxury Market Statistics
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                How resort destination status, seasonal residents, and luxury real estate drive surplus fund values in Collier County.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-emerald-600 mb-2">$45K - $300K+</div>
                <p className="text-gray-600 font-medium">Typical Surplus Range</p>
                <p className="text-sm text-gray-500 mt-2">Luxury resort and beachfront properties</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-emerald-600 mb-2">384K</div>
                <p className="text-gray-600 font-medium">County Population</p>
                <p className="text-sm text-gray-500 mt-2">Paradise Coast community</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-emerald-600 mb-2">$1.2M</div>
                <p className="text-gray-600 font-medium">Median Home Value</p>
                <p className="text-sm text-gray-500 mt-2">Ultra-luxury property market</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-emerald-600 mb-2">2,025</div>
                <p className="text-gray-600 font-medium">Square Miles</p>
                <p className="text-sm text-gray-500 mt-2">Including Everglades region</p>
              </div>
            </div>
          </div>
        </section>

        {/* Paradise Coast Communities */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Paradise Coast Communities We Serve
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Each Collier County community offers distinct luxury market characteristics and surplus recovery opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              <div className="bg-emerald-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Naples Beach & Downtown</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Ultra-luxury beachfront condominiums</li>
                  <li>• Fifth Avenue upscale shopping and dining</li>
                  <li>• Historic downtown luxury developments</li>
                  <li>• World-class resort and spa properties</li>
                  <li>• Exclusive waterfront estates and mansions</li>
                </ul>
              </div>

              <div className="bg-emerald-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Marco Island</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Exclusive island resort community</li>
                  <li>• Luxury beachfront high-rise condos</li>
                  <li>• Vacation rental investment properties</li>
                  <li>• Marina and yacht club developments</li>
                  <li>• Seasonal resident luxury homes</li>
                </ul>
              </div>

              <div className="bg-emerald-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Bonita Springs</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Championship golf course communities</li>
                  <li>• Luxury master-planned developments</li>
                  <li>• Resort-style amenity communities</li>
                  <li>• High-end shopping and lifestyle centers</li>
                  <li>• Executive and retirement communities</li>
                </ul>
              </div>

              <div className="bg-emerald-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Immokalee</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Agricultural and farming operations</li>
                  <li>• Rural residential and mobile home parks</li>
                  <li>• Undeveloped land with growth potential</li>
                  <li>• Commercial and industrial properties</li>
                  <li>• Mixed-use development opportunities</li>
                </ul>
              </div>

              <div className="bg-emerald-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Everglades City & Chokoloskee</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Historic waterfront fishing village</li>
                  <li>• Eco-tourism and recreational properties</li>
                  <li>• Unique environmental and zoning considerations</li>
                  <li>• National Park adjacent properties</li>
                  <li>• Specialized fishing and boating industry</li>
                </ul>
              </div>

              <div className="bg-emerald-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">North Naples & Pelican Bay</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Ultra-exclusive gated communities</li>
                  <li>• Luxury beachfront and bay-front estates</li>
                  <li>• Private club and resort developments</li>
                  <li>• High-rise luxury condominiums</li>
                  <li>• International seasonal resident properties</li>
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
                Collier County Surplus Funds FAQ
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Common questions about surplus fund recovery in Collier County, Florida.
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
                Our Collier County Services
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Specialized surplus recovery services for all types of property sales in Collier County.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <DollarSign className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Tax Deed Surplus Recovery</h3>
                <p className="text-gray-600 mb-4">
                  Recover surplus funds from Collier County tax deed sales. We handle all paperwork and county procedures.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services/tax-deed-surplus">Learn More</Link>
                </Button>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Scale className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Foreclosure Surplus Recovery</h3>
                <p className="text-gray-600 mb-4">
                  Professional assistance with foreclosure surplus claims in Collier County courts and clerk offices.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services/foreclosure-surplus">Learn More</Link>
                </Button>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Users className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Full Recovery Service</h3>
                <p className="text-gray-600 mb-4">
                  Complete surplus fund recovery service covering all types of sales and procedures in Collier County.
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
                Don{''}t Let Collier County Keep Your Money
              </h2>
              <p className="text-blue-100 mb-8 text-lg">
                If you lost property to tax sale or foreclosure in Collier County, you may be entitled to surplus funds. 
                Our experts know the county{''}s procedures and can help you recover what{''}s rightfully yours.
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
                <p>✓ Collier County procedure experts</p>
                <p>✓ Free consultation and case evaluation</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}