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
  title: "Recover Surplus Funds in Sarasota County, FL - Expert Recovery Services",
  description: "Professional surplus funds recovery in Sarasota County, Florida. Expert assistance with tax deed sales, foreclosure surplus, and county-specific procedures. Free consultation available.",
  path: "/counties/sarasota",
  keywords: [
    "Sarasota County surplus funds",
    "Sarasota surplus recovery",
    "Sarasota County tax deed surplus",
    "foreclosure surplus Sarasota",
    "surplus funds recovery Venice FL",
    "Sarasota County courthouse surplus",
    "Siesta Key surplus funds",
    "Bradenton surplus recovery",
    "North Port surplus funds"
  ]
})

const countyInfo = {
  name: "Sarasota County",
  seat: "Sarasota",
  population: "434,000",
  clerk: "Karen E. Rushing",
  courthouse: "2000 Main St, Sarasota, FL 34237",
  phone: "(941) 861-7400",
  website: "sarasotaclerk.com",
  establishedYear: "1921",
  area: "725 sq miles",
  majorCities: ["Sarasota", "Venice", "North Port", "Longboat Key", "Siesta Key", "Osprey", "Nokomis", "Laurel"],
  neighboringCounties: ["Manatee", "DeSoto", "Charlotte"]
}

const deadlines = {
  taxDeed: "3 years from date of tax deed sale",
  foreclosure: "Varies - typically 120 days to 2 years", 
  sheriffSale: "Contact clerk within 10 days of discovery",
  generalRule: "Act immediately upon discovery"
}

const faqs = [
  {
    question: "How long do I have to claim surplus funds in Sarasota County?",
    answer: "For tax deed sales, you have 3 years from the date of the tax deed sale. For foreclosure surplus, deadlines vary but are typically between 120 days to 2 years. Sheriff's sales require immediate action - contact the clerk within 10 days of discovery. Sarasota County has organized procedures with strict deadline enforcement."
  },
  {
    question: "Where is the Sarasota County Courthouse located?",
    answer: "The Sarasota County Courthouse is located at 2000 Main St, Sarasota, FL 34237. The Clerk's office handles surplus fund claims and can be reached at (941) 861-7400. Office hours are typically Monday-Friday, 8:00 AM to 5:00 PM."
  },
  {
    question: "What makes Sarasota County surplus recovery unique?",
    answer: "Sarasota County is known for luxury coastal properties, cultural attractions, and high-end real estate markets. The county has significant seasonal property ownership and luxury developments that often generate substantial surplus funds due to premium property values."
  },
  {
    question: "How much are surplus funds typically worth in Sarasota County?",
    answer: "Sarasota County typically has higher surplus amounts due to luxury property values. Coastal properties, especially on Siesta Key and Longboat Key, can generate substantial surplus funds, often ranging from thousands to hundreds of thousands of dollars for high-value properties."
  },
  {
    question: "Can I claim surplus funds if I live outside Sarasota County?",
    answer: "Yes, you can claim surplus funds regardless of where you currently live. Many Sarasota County property owners are seasonal residents, retirees, or investors from other states. We assist clients nationwide in recovering their Sarasota County surplus funds."
  },
  {
    question: "What about surplus from luxury beachfront properties in Sarasota County?",
    answer: "Luxury beachfront properties on Siesta Key, Longboat Key, and other coastal areas often have very high market values. When these properties are sold at tax deed sales or foreclosure, they frequently generate substantial surplus amounts due to the premium coastal real estate market."
  }
]

const processSteps = [
  {
    step: 1,
    title: "Property Research",
    description: "We search Sarasota County records to identify surplus funds tied to your former property, including luxury coastal and seasonal properties."
  },
  {
    step: 2,
    title: "Documentation Preparation", 
    description: "We prepare all required forms and gather necessary supporting documents specific to Sarasota County's organized procedures."
  },
  {
    step: 3,
    title: "Sarasota Courthouse Filing",
    description: "We file your claim with the Sarasota County Clerk's office and track the processing status through their efficient system."
  },
  {
    step: 4,
    title: "Fund Recovery",
    description: "Once approved, we ensure you receive your surplus funds promptly and securely, handling high-value recoveries with expertise."
  }
]

// Schema markup for local SEO and FAQ
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "name": "Surplus Funds Recovery in Sarasota County, FL",
      "description": "Professional surplus funds recovery services for Sarasota County, Florida including tax deed surplus and foreclosure surplus recovery for luxury coastal and seasonal properties.",
      "provider": {
        "@type": "Organization",
        "name": "Riverview Assets Recovery",
        "url": "https://riverviewassetsrecoverygroup.com",
        "telephone": "+1-813-444-4241"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Sarasota County, Florida"
      },
      "serviceType": "Surplus Funds Recovery",
      "url": "https://riverviewassetsrecoverygroup.com/counties/sarasota"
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

export default function SarasotaCountyPage() {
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
                Recover Surplus Funds in Sarasota County, FL
              </h1>
              <p className="mt-6 text-lg leading-8 text-blue-100">
                Expert surplus funds recovery services in Sarasota County, Florida{"'"}s luxury coastal market. Specializing in 
                high-value beachfront properties, seasonal residences, and navigating Sarasota County{"'"}s organized procedures.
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
                Sarasota County Quick Facts
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Essential information for surplus funds recovery in Sarasota County, Florida{"'"}s cultural coast.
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

        {/* Sarasota County Specifics */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Why Sarasota County Expertise Matters
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Known for world-class beaches and luxury real estate, Sarasota County has unique high-value property dynamics and substantial surplus opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Luxury Market Dynamics
                </h3>
                <div className="space-y-4">
                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Premium Beach Properties</h4>
                      <p className="text-gray-600">Siesta Key, Longboat Key, and coastal properties often generate substantial surplus due to luxury beachfront values.</p>
                    </div>
                  </div>
                  
                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Seasonal Residences</h4>
                      <p className="text-gray-600">High concentration of seasonal and vacation properties creates unique surplus recovery opportunities for out-of-state owners.</p>
                    </div>
                  </div>

                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Cultural District Properties</h4>
                      <p className="text-gray-600">Downtown Sarasota{"'"}s cultural and arts district properties often have significant surplus amounts when sold.</p>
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
                  Sarasota County Courthouse Information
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
                  Major Cities in Sarasota County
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
                Sarasota County surplus fund deadlines are strictly enforced. Missing a deadline means 
                permanent loss of your money to the county. Don{"'"}t lose your luxury coastal surplus!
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

        {/* Sarasota County Cultural Arts & Gulf Coast Market & Economic Factors */}
        <section className="py-16 sm:py-24 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Sarasota County Cultural Market Insights
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Understanding Southwest Florida&apos;s cultural arts hub and luxury Gulf Coast market dynamics affecting premium property values and surplus fund opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Major Economic Drivers & Cultural Landmarks</h3>
                <div className="space-y-4">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Sarasota Cultural Arts District</h4>
                    <p className="text-gray-600">World-renowned performing arts venues including Sarasota Opera, Ballet, Orchestra, and theaters drive cultural tourism and support luxury downtown properties with premium surplus potential.</p>
                  </div>
                  
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Ringling Museum Complex</h4>
                    <p className="text-gray-600">World-class art museum, circus museum, and historic Ca&apos; d&apos;Zan mansion create cultural destination appeal, supporting luxury real estate values and premium property developments.</p>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Siesta Key & Longboat Key Beaches</h4>
                    <p className="text-gray-600">Award-winning white sand beaches and luxury barrier island communities create exceptional beachfront property values and vacation rental markets with substantial surplus opportunities.</p>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Sarasota-Bradenton Airport</h4>
                    <p className="text-gray-600">International airport serving luxury travelers and seasonal residents supports high-end property values and resort developments throughout the region.</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Cultural Arts Market Legal Requirements</h3>
                <div className="space-y-4">
                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Florida Statute 197.582</h4>
                    <p className="text-gray-600">Sarasota County must return surplus funds to rightful owners. Cultural district properties and beachfront developments create exceptional surplus opportunities from luxury markets.</p>
                  </div>

                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Sarasota Filing Procedures</h4>
                    <p className="text-gray-600">The county seat handles surplus claims involving luxury properties, seasonal residences, and barrier island developments requiring specialized attention and procedures.</p>
                  </div>

                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Seasonal Residence Considerations</h4>
                    <p className="text-gray-600">Many properties are seasonal residences or investment properties requiring additional communication and documentation for successful surplus fund recovery.</p>
                  </div>

                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Barrier Island Property Regulations</h4>
                    <p className="text-gray-600">Siesta Key and Longboat Key properties may have beach access rights, coastal construction restrictions, and environmental regulations affecting values and surplus timing.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sarasota County Market Statistics & Trends */}
        <section className="py-16 bg-gray-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Sarasota County Market Statistics & Trends
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Current market data and trends affecting surplus fund recovery potential in Southwest Florida&apos;s cultural and coastal luxury markets.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div className="bg-white rounded-lg p-6 text-center shadow-sm">
                <div className="text-3xl font-bold text-blue-600 mb-2">$475K</div>
                <div className="text-sm font-medium text-gray-900 mb-1">Median Home Value</div>
                <div className="text-xs text-gray-600">19% annual increase</div>
              </div>

              <div className="bg-white rounded-lg p-6 text-center shadow-sm">
                <div className="text-3xl font-bold text-green-600 mb-2">42%</div>
                <div className="text-sm font-medium text-gray-900 mb-1">Seasonal Residents</div>
                <div className="text-xs text-gray-600">High seasonal market</div>
              </div>

              <div className="bg-white rounded-lg p-6 text-center shadow-sm">
                <div className="text-3xl font-bold text-purple-600 mb-2">#1</div>
                <div className="text-sm font-medium text-gray-900 mb-1">Beach in America</div>
                <div className="text-xs text-gray-600">Siesta Key Beach</div>
              </div>

              <div className="bg-white rounded-lg p-6 text-center shadow-sm">
                <div className="text-3xl font-bold text-orange-600 mb-2">$165K</div>
                <div className="text-sm font-medium text-gray-900 mb-1">Average Surplus Range</div>
                <div className="text-xs text-gray-600">Cultural district premium</div>
              </div>
            </div>
          </div>
        </section>

        {/* Sarasota County Communities We Serve */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Sarasota County Communities We Serve
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Each cultural and coastal community in Sarasota County has unique luxury and arts-focused characteristics affecting surplus fund recovery potential.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-6 shadow-sm">
                <div className="flex items-center mb-4">
                  <div className="bg-blue-100 rounded-lg p-2 mr-3">
                    <Building2 className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">Sarasota</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Cultural arts capital with world-class performing venues, luxury downtown condos, and bayfront properties. Premium urban living with cultural amenities.
                </p>
                <div className="bg-white rounded p-3 text-sm">
                  <div className="font-semibold text-gray-900 mb-1">Property Value Range</div>
                  <div className="text-blue-600 font-medium">$385K - $2.8M</div>
                  <div className="text-gray-600 mt-1">Surplus Potential: $42K - $225K</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg p-6 shadow-sm">
                <div className="flex items-center mb-4">
                  <div className="bg-emerald-100 rounded-lg p-2 mr-3">
                    <MapPin className="h-6 w-6 text-emerald-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">Siesta Key</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Award-winning barrier island with world&apos;s finest white sand beaches, luxury beachfront properties, and vacation rentals. Premium coastal destination.
                </p>
                <div className="bg-white rounded p-3 text-sm">
                  <div className="font-semibold text-gray-900 mb-1">Property Value Range</div>
                  <div className="text-emerald-600 font-medium">$485K - $4.2M+</div>
                  <div className="text-gray-600 mt-1">Surplus Potential: $55K - $385K</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-6 shadow-sm">
                <div className="flex items-center mb-4">
                  <div className="bg-purple-100 rounded-lg p-2 mr-3">
                    <Users className="h-6 w-6 text-purple-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">Venice</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Historic downtown with cultural venues, shark tooth beaches, and established luxury neighborhoods. Mix of cultural attractions and coastal living.
                </p>
                <div className="bg-white rounded p-3 text-sm">
                  <div className="font-semibold text-gray-900 mb-1">Property Value Range</div>
                  <div className="text-purple-600 font-medium">$325K - $1.4M</div>
                  <div className="text-gray-600 mt-1">Surplus Potential: $35K - $125K</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-lg p-6 shadow-sm">
                <div className="flex items-center mb-4">
                  <div className="bg-orange-100 rounded-lg p-2 mr-3">
                    <DollarSign className="h-6 w-6 text-orange-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">Longboat Key</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Exclusive barrier island community with luxury beachfront condominiums, golf courses, and resort properties. Ultra-premium coastal living destination.
                </p>
                <div className="bg-white rounded p-3 text-sm">
                  <div className="font-semibold text-gray-900 mb-1">Property Value Range</div>
                  <div className="text-orange-600 font-medium">$565K - $3.5M+</div>
                  <div className="text-gray-600 mt-1">Surplus Potential: $65K - $285K</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-lg p-6 shadow-sm">
                <div className="flex items-center mb-4">
                  <div className="bg-cyan-100 rounded-lg p-2 mr-3">
                    <Scale className="h-6 w-6 text-cyan-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">North Port</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Growing residential community with family neighborhoods, proximity to beaches and cultural attractions. Mix of established and new developments.
                </p>
                <div className="bg-white rounded p-3 text-sm">
                  <div className="font-semibold text-gray-900 mb-1">Property Value Range</div>
                  <div className="text-cyan-600 font-medium">$245K - $485K</div>
                  <div className="text-gray-600 mt-1">Surplus Potential: $25K - $65K</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg p-6 shadow-sm">
                <div className="flex items-center mb-4">
                  <div className="bg-indigo-100 rounded-lg p-2 mr-3">
                    <CheckCircle className="h-6 w-6 text-indigo-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">Osprey</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Upscale community with luxury homes, proximity to beaches and cultural attractions. Quiet residential area popular with affluent retirees and executives.
                </p>
                <div className="bg-white rounded p-3 text-sm">
                  <div className="font-semibold text-gray-900 mb-1">Property Value Range</div>
                  <div className="text-indigo-600 font-medium">$425K - $1.8M</div>
                  <div className="text-gray-600 mt-1">Surplus Potential: $48K - $155K</div>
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
                Sarasota County Surplus Funds FAQ
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Common questions about recovering surplus funds in Sarasota County, Florida{"'"}s luxury coastal market.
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
                Our Sarasota County Recovery Services
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Specialized surplus funds recovery services for luxury coastal properties and seasonal residences.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <DollarSign className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Tax Deed Surplus Recovery</h3>
                <p className="text-gray-600 mb-4">
                  Recover surplus funds from Sarasota County tax deed sales. We handle all paperwork and county procedures including luxury beachfront properties.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services/tax-deed-surplus">Learn More</Link>
                </Button>
              </div>
              
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Scale className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Foreclosure Surplus Recovery</h3>
                <p className="text-gray-600 mb-4">
                  Navigate Sarasota County{"'"}s foreclosure surplus procedures. Specialized expertise in high-value and seasonal property recovery.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services/foreclosure-surplus">Learn More</Link>
                </Button>
              </div>
              
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <CheckCircle className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Full Recovery Service</h3>
                <p className="text-gray-600 mb-4">
                  Complete end-to-end surplus recovery for all Sarasota County property types. From research to check delivery.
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
                Don{"'"}t Let Sarasota County Keep Your Luxury Surplus
              </h2>
              <p className="text-blue-100 mb-8 text-lg">
                If you lost property to tax sale or foreclosure in Sarasota County, you may be entitled to substantial surplus funds. 
                Our experts know the county{"'"}s procedures and specialize in high-value property recovery.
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
                <p>✓ Sarasota County procedure experts</p>
                <p>✓ Luxury property and seasonal residence specialists</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}