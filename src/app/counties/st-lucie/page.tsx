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
  title: "Recover Surplus Funds in St. Lucie County, FL - Expert Recovery Services",
  description: "Professional surplus funds recovery in St. Lucie County, Florida. Expert assistance with tax deed sales, foreclosure surplus, and county-specific procedures. Free consultation available.",
  path: "/counties/st-lucie",
  keywords: [
    "St. Lucie County surplus funds",
    "Fort Pierce surplus recovery",
    "St. Lucie County tax deed surplus",
    "foreclosure surplus St. Lucie",
    "surplus funds recovery Fort Pierce FL",
    "St. Lucie County courthouse surplus"
  ]
})

const countyInfo = {
  name: "St. Lucie County",
  seat: "Fort Pierce",
  population: "329,000",
  clerk: "Michelle R. Miller",
  courthouse: "201 S Indian River Dr, Fort Pierce, FL 34950",
  phone: "(772) 462-6400",
  website: "stlucieclerk.com",
  establishedYear: "1905",
  area: "572 sq miles",
  majorCities: ["Fort Pierce", "Port St. Lucie", "St. Lucie Village"],
  neighboringCounties: ["Indian River", "Okeechobee", "Martin"]
}

const deadlines = {
  taxDeed: "3 years from date of tax deed sale",
  foreclosure: "Varies - typically 120 days to 2 years",
  sheriffSale: "Contact clerk within 10 days of discovery",
  generalRule: "Act immediately upon discovery"
}

const faqs = [
  {
    question: "How long do I have to claim surplus funds in St. Lucie County?",
    answer: "For tax deed sales, you have 3 years from the date of the tax deed sale. For foreclosure surplus, deadlines vary but are typically between 120 days to 2 years. Sheriff{"'"}s sales require immediate action - contact the clerk within 10 days of discovery. Time limits are strictly enforced, so don{"'"}t delay."
  },
  {
    question: "Where is the St. Lucie County Courthouse located?",
    answer: "The St. Lucie County Courthouse is located at 201 S Indian River Dr, Fort Pierce, FL 34950. The Clerk{"'"}s office handles surplus fund claims and can be reached at (772) 462-6400. Office hours are typically Monday-Friday, 8:00 AM to 5:00 PM."
  },
  {
    question: "What documents do I need to claim surplus funds in St. Lucie County?",
    answer: "Required documents typically include: valid photo ID, proof of ownership or interest in the property, copies of relevant deeds or liens, and properly completed claim forms. Additional documentation may be required depending on your specific situation and the type of surplus."
  },
  {
    question: "How much are surplus funds typically worth in St. Lucie County?",
    answer: "Surplus amounts vary widely based on property values and debt amounts. In St. Lucie County, surplus funds can range from a few hundred dollars to tens of thousands. Properties in Fort Pierce and Port St. Lucie often generate higher surplus amounts due to increased property values."
  },
  {
    question: "Can I claim surplus funds if I live outside St. Lucie County?",
    answer: "Yes, you can claim surplus funds regardless of where you currently live. Many former property owners move away before discovering they have surplus funds available. We assist clients nationwide in recovering their St. Lucie County surplus funds."
  },
  {
    question: "What's the difference between tax deed and foreclosure surplus in St. Lucie County?",
    answer: "Tax deed surplus comes from county tax deed sales when the property sells for more than the taxes owed. Foreclosure surplus results from mortgage foreclosure sales where the sale price exceeds the total debt. Both have different procedures and deadlines in St. Lucie County."
  }
]

const processSteps = [
  {
    step: 1,
    title: "Property Research",
    description: "We search St. Lucie County records to identify surplus funds tied to your former property."
  },
  {
    step: 2,
    title: "Documentation Preparation",
    description: "We prepare all required forms and gather necessary supporting documents for your claim."
  },
  {
    step: 3,
    title: "Clerk Filing",
    description: "We file your claim with the St. Lucie County Clerk{"'"}s office and track the processing status."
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
      "name": "Surplus Funds Recovery in St. Lucie County, FL",
      "description": "Professional surplus funds recovery services for St. Lucie County, Florida including tax deed surplus and foreclosure surplus recovery.",
      "provider": {
        "@type": "Organization",
        "name": "Riverview Assets Recovery",
        "url": "https://riverviewassetsrecoverygroup.com",
        "telephone": "+1-813-444-4241"
      },
      "areaServed": {
        "@type": "Place",
        "name": "St. Lucie County, Florida"
      },
      "serviceType": "Surplus Funds Recovery",
      "url": "https://riverviewassetsrecoverygroup.com/counties/st-lucie"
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

export default function StLucieCountyPage() {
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
                Recover Surplus Funds in St. Lucie County, FL
              </h1>
              <p className="mt-6 text-lg leading-8 text-blue-100">
                Expert surplus funds recovery services in St. Lucie County, Florida. Specializing in tax deed surplus,
                foreclosure surplus, and navigating St. Lucie County{''}s specific procedures and deadlines.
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
                St. Lucie County Quick Facts
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Essential information for surplus funds recovery in St. Lucie County, Florida.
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

        {/* St. Lucie County Specifics */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Why St. Lucie County Expertise Matters
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                As a rapidly growing coastal county, St. Lucie County has unique property dynamics and surplus fund opportunities, particularly in residential and commercial developments.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Coastal Growth Dynamics
                </h3>
                <div className="space-y-4">
                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Residential Developments</h4>
                      <p className="text-gray-600">New and expanding residential areas in Port St. Lucie often lead to surplus funds from property sales.</p>
                    </div>
                  </div>

                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Commercial & Industrial Growth</h4>
                      <p className="text-gray-600">Increased commercial and industrial activity contributes to a dynamic real estate market and potential surplus.</p>
                    </div>
                  </div>

                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Tourism & Recreation Properties</h4>
                      <p className="text-gray-600">Properties related to tourism and recreation along the coast can also generate significant surplus amounts.</p>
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

        {/* Economic Factors & Market Insights */}
        <section className="py-16 sm:py-24 bg-gray-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Economic Factors & Market Insights
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Understanding St. Lucie County's diverse economy and Treasure Coast growth market dynamics.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Key Economic Drivers
                </h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Port St. Lucie Growth</h4>
                    <p className="text-gray-600">
                      Port St. Lucie has become one of Florida's fastest-growing cities, with a population exceeding 200,000. 
                      This rapid residential expansion creates substantial housing demand and property appreciation, leading to frequent surplus opportunities from tax deed and foreclosure sales.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Agricultural & Citrus Industry</h4>
                    <p className="text-gray-600">
                      St. Lucie County maintains significant agricultural operations, including citrus groves and cattle ranching. 
                      Agricultural properties often have substantial market values that exceed tax assessments, creating opportunities for surplus recovery when these properties face tax issues.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Tourism & Recreation Economy</h4>
                    <p className="text-gray-600">
                      The county{"'"}s Atlantic coastline and Indian River Lagoon support tourism and recreational boating industries. 
                      Fort Pierce's historic downtown and marina district attract visitors and property investors, driving coastal property values and surplus potential.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Market Challenges & Opportunities
                </h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Urban Development Pressures</h4>
                    <p className="text-gray-600">
                      Rapid urban development in Port St. Lucie and surrounding areas can create financial stress for long-time property owners 
                      facing increased property taxes and development assessments. This can lead to tax delinquency with significant surplus recovery potential.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Agricultural Land Transitions</h4>
                    <p className="text-gray-600">
                      Converting agricultural land to residential development creates opportunities for substantial surplus recovery. 
                      Properties transitioning from agricultural use often see dramatic value increases, but owners may struggle with development costs and changing tax classifications.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Coastal Property Investment Cycles</h4>
                    <p className="text-gray-600">
                      Fort Pierce and coastal areas experience cyclical real estate investment activity. Market downturns can leave investors 
                      overleveraged on coastal properties, creating foreclosure situations with substantial surplus amounts due to underlying property values.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Market Statistics & Trends */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Market Statistics & Trends
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Key market data and trends affecting St. Lucie County surplus fund recovery opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 mb-12">
              <div className="text-center">
                <div className="bg-blue-50 rounded-lg p-6">
                  <div className="text-3xl font-bold text-blue-600">$265K</div>
                  <div className="text-sm text-gray-600 mt-1">Median Home Value</div>
                  <div className="text-xs text-gray-500 mt-1">Growing market</div>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-green-50 rounded-lg p-6">
                  <div className="text-3xl font-bold text-green-600">28%</div>
                  <div className="text-sm text-gray-600 mt-1">Population Growth</div>
                  <div className="text-xs text-gray-500 mt-1">Past decade</div>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-purple-50 rounded-lg p-6">
                  <div className="text-3xl font-bold text-purple-600">$425K</div>
                  <div className="text-sm text-gray-600 mt-1">Waterfront Average</div>
                  <div className="text-xs text-gray-500 mt-1">Indian River/Ocean</div>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-orange-50 rounded-lg p-6">
                  <div className="text-3xl font-bold text-orange-600">22%</div>
                  <div className="text-sm text-gray-600 mt-1">Agricultural Land</div>
                  <div className="text-xs text-gray-500 mt-1">County land use</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Property Value Trends
                </h3>
                <div className="space-y-4">
                  <div className="border-l-4 border-blue-500 pl-4">
                    <h4 className="font-semibold text-gray-900">Port St. Lucie Development Premium</h4>
                    <p className="text-gray-600">
                      New residential developments in Port St. Lucie maintain 10-20% premiums over established areas, 
                      with master-planned communities and new construction driving consistent appreciation and surplus potential.
                    </p>
                  </div>
                  
                  <div className="border-l-4 border-green-500 pl-4">
                    <h4 className="font-semibold text-gray-900">Waterfront Property Values</h4>
                    <p className="text-gray-600">
                      Properties on the Indian River Lagoon and Atlantic Ocean command 60-120% premiums over inland properties, 
                      with Fort Pierce marina areas and oceanfront locations leading market appreciation.
                    </p>
                  </div>

                  <div className="border-l-4 border-purple-500 pl-4">
                    <h4 className="font-semibold text-gray-900">Agricultural Land Development Value</h4>
                    <p className="text-gray-600">
                      Agricultural properties zoned for potential residential development often trade at significant premiums 
                      to agricultural use value, creating substantial surplus opportunities when these properties face tax issues.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Surplus Recovery Potential
                </h3>
                <div className="space-y-4">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-blue-900">Growth Area Development Surplus</h4>
                    <p className="text-blue-800 text-sm">
                      Port St. Lucie and surrounding growth areas often generate $12K-$75K+ in surplus funds due to rapid development 
                      and appreciation rates that exceed tax assessment increases, creating gaps beneficial for surplus recovery.
                    </p>
                  </div>
                  
                  <div className="bg-green-50 rounded-lg p-4">
                    <h4 className="font-semibold text-green-900">Waterfront Property Surplus</h4>
                    <p className="text-green-800 text-sm">
                      Indian River Lagoon and oceanfront properties can generate $20K-$125K+ in surplus due to waterfront premiums 
                      and strong demand from boaters and coastal lifestyle seekers driving values above tax assessments.
                    </p>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-4">
                    <h4 className="font-semibold text-purple-900">Agricultural Transition Opportunities</h4>
                    <p className="text-purple-800 text-sm">
                      Agricultural properties facing development pressure or use transitions can generate substantial surplus amounts 
                      as market values for development potential often significantly exceed agricultural tax assessments.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Communities We Serve */}
        <section className="py-16 sm:py-24 bg-gray-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Communities We Serve
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Comprehensive surplus fund recovery services throughout St. Lucie County's diverse urban and rural communities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Port St. Lucie</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Fastest-growing city in Florida with over 200,000 residents, 
                  master-planned communities, PGA Village golf resort, Tradition town center, and extensive residential developments.
                </p>
                <div className="text-xs text-gray-500">
                  • Master-planned communities • Golf resort areas • New developments
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Fort Pierce</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Historic county seat and port city, downtown marina district, 
                  Sunrise Theatre area, beachfront properties, and established residential neighborhoods.
                </p>
                <div className="text-xs text-gray-500">
                  • Historic downtown • Marina district • Beachfront properties
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">St. Lucie West</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Upscale planned community, PGA Village vicinity, 
                  golf course properties, gated communities, and luxury residential developments.
                </p>
                <div className="text-xs text-gray-500">
                  • Planned community • Golf course properties • Gated developments
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Fort Pierce South & Lakewood Park</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Established residential communities, mobile home parks, 
                  affordable housing areas, Indian River access, and growing neighborhoods.
                </p>
                <div className="text-xs text-gray-500">
                  • Established neighborhoods • Affordable housing • River access
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Agricultural Areas</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Citrus groves throughout western county, cattle ranches, 
                  agricultural operations, rural residential properties, and farmland developments.
                </p>
                <div className="text-xs text-gray-500">
                  • Citrus groves • Cattle ranches • Rural properties
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Treasure Coast Communities</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Indian River Lagoon waterfront, coastal access communities, 
                  Hutchinson Island vicinity, marine industry areas, and recreational properties.
                </p>
                <div className="text-xs text-gray-500">
                  • Waterfront communities • Lagoon access • Marine industry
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
                  St. Lucie County Courthouse Information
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
                  Major Cities in St. Lucie County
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
                St. Lucie County surplus fund deadlines are strictly enforced. Missing a deadline means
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

        {/* FAQ Section */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                St. Lucie County Surplus Funds FAQ
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Common questions about surplus fund recovery in St. Lucie County, Florida.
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
                Our St. Lucie County Services
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Specialized surplus recovery services for all types of property sales in St. Lucie County.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <DollarSign className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Tax Deed Surplus Recovery</h3>
                <p className="text-gray-600 mb-4">
                  Recover surplus funds from St. Lucie County tax deed sales. We handle all paperwork and county procedures.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services/tax-deed-surplus">Learn More</Link>
                </Button>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Scale className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Foreclosure Surplus Recovery</h3>
                <p className="text-gray-600 mb-4">
                  Professional assistance with foreclosure surplus claims in St. Lucie County courts and clerk offices.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services/foreclosure-surplus">Learn More</Link>
                </Button>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Users className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Full Recovery Service</h3>
                <p className="text-gray-600 mb-4">
                  Complete surplus fund recovery service covering all types of sales and procedures in St. Lucie County.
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
                Don{''}t Let St. Lucie County Keep Your Money
              </h2>
              <p className="text-blue-100 mb-8 text-lg">
                If you lost property to tax sale or foreclosure in St. Lucie County, you may be entitled to surplus funds.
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
                <p>✓ St. Lucie County procedure experts</p>
                <p>✓ Free consultation and case evaluation</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}