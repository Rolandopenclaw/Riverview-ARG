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
  title: "Recover Surplus Funds in Flagler County, FL - Palm Coast Recovery Services", 
  description: "Professional surplus funds recovery in Flagler County, Florida. Expert assistance with tax deed sales, foreclosure surplus, and Palm Coast area procedures. Free consultation available.",
  path: "/counties/flagler",
  keywords: [
    "Flagler County surplus funds",
    "Palm Coast surplus recovery", 
    "Flagler Beach surplus funds",
    "Flagler County tax deed surplus",
    "foreclosure surplus Flagler",
    "surplus funds recovery Palm Coast FL",
    "Flagler County courthouse surplus"
  ]
})

const countyInfo = {
  name: "Flagler County",
  seat: "Bunnell",
  population: "115,000",
  clerk: "Tom Bexley",
  courthouse: "1769 E Moody Blvd, Bunnell, FL 32110",
  phone: "(386) 437-7414",
  website: "flaglerclerk.com",
  establishedYear: "1917",
  area: "571 sq miles", 
  majorCities: ["Palm Coast", "Flagler Beach", "Bunnell", "Beverly Beach"],
  neighboringCounties: ["St. Johns", "Putnam", "Volusia", "Atlantic Ocean"]
}

const deadlines = {
  taxDeed: "3 years from date of tax deed sale",
  foreclosure: "Varies - typically 120 days to 2 years",
  sheriffSale: "Contact clerk within 10 days of discovery",
  generalRule: "Act immediately upon discovery"
}

const faqs = [
  {
    question: "How long do I have to claim surplus funds in Flagler County?",
    answer: "For tax deed sales, you have 3 years from the date of the tax deed sale. For foreclosure surplus, deadlines vary but are typically between 120 days to 2 years. Sheriff's sales require immediate action - contact the clerk within 10 days of discovery. Flagler County deadlines are strictly enforced."
  },
  {
    question: "Where is the Flagler County Courthouse located?",
    answer: "The Flagler County Courthouse is located at 1769 E Moody Blvd, Bunnell, FL 32110. The Clerk's office handles surplus fund claims and can be reached at (386) 437-7414. Office hours are typically Monday-Friday, 8:00 AM to 5:00 PM."
  },
  {
    question: "What makes Flagler County surplus recovery unique?",
    answer: "Flagler County is one of Florida's fastest-growing counties, with rapid development in Palm Coast and along the coastline. This growth creates numerous surplus opportunities from both residential development and beachfront properties that have appreciated significantly in value."
  },
  {
    question: "Can I claim surplus funds from Palm Coast properties?",
    answer: "Yes, Palm Coast properties frequently generate surplus funds due to the area's rapid growth and property value appreciation. As one of Florida's planned communities, Palm Coast has seen substantial property value increases, often resulting in significant surplus amounts."
  },
  {
    question: "How much are surplus funds typically worth in Flagler County?",
    answer: "Surplus amounts vary widely based on location and property type. Palm Coast and Flagler Beach properties often generate higher surplus amounts due to coastal location and development growth. Amounts can range from hundreds to tens of thousands of dollars."
  },
  {
    question: "What's the process for claiming surplus from rapidly appreciating properties?",
    answer: "Rapidly appreciating properties in Flagler County's growth areas follow standard procedures but often have higher surplus amounts due to increased market values. We handle all aspects of these claims, including properties that have seen significant appreciation since original purchase."
  }
]

const processSteps = [
  {
    step: 1,
    title: "Growth Area Property Research",
    description: "We search Flagler County records to identify surplus funds from your former property, including specialized databases for rapidly developing areas."
  },
  {
    step: 2,
    title: "Documentation Preparation", 
    description: "We prepare all required forms and gather necessary supporting documents specific to Flagler County's streamlined procedures."
  },
  {
    step: 3,
    title: "Bunnell Courthouse Filing",
    description: "We file your claim with the Flagler County Clerk's office in Bunnell and track the processing status through completion."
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
      "name": "Surplus Funds Recovery in Flagler County, FL",
      "description": "Professional surplus funds recovery services for Flagler County, Florida including tax deed surplus and foreclosure surplus recovery in Palm Coast and coastal areas.",
      "provider": {
        "@type": "Organization",
        "name": "Riverview Assets Recovery",
        "url": "https://riverviewassetsrecoverygroup.com",
        "telephone": "+1-813-444-4241"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Flagler County, Florida"
      },
      "serviceType": "Surplus Funds Recovery",
      "url": "https://riverviewassetsrecoverygroup.com/counties/flagler"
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

export default function FlaglerCountyPage() {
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
                Recover Surplus Funds in Flagler County, FL
              </h1>
              <p className="mt-6 text-lg leading-8 text-blue-100">
                Expert surplus funds recovery services in Flagler County, Florida. Specializing in Palm Coast area 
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
                Flagler County Quick Facts
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Essential information for surplus funds recovery in Flagler County, one of Florida{"'"}s fastest-growing areas.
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

        {/* Flagler Growth Specifics */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Why Flagler County Growth Expertise Matters
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                As one of Florida{"'"}s fastest-growing counties, Flagler County presents unique surplus fund opportunities from rapid development.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Rapid Growth Opportunities
                </h3>
                <div className="space-y-4">
                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Palm Coast Development</h4>
                      <p className="text-gray-600">Master-planned community with rapidly appreciating property values creating substantial surplus opportunities.</p>
                    </div>
                  </div>
                  
                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Coastal Properties</h4>
                      <p className="text-gray-600">Flagler Beach and Beverly Beach properties with significant value appreciation due to coastal desirability.</p>
                    </div>
                  </div>

                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">New Construction Areas</h4>
                      <p className="text-gray-600">Active development throughout the county creates opportunities for surplus recovery from various property types.</p>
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
                Understanding Flagler County{"'"}s rapid growth economy and Palm Coast development market dynamics.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Key Economic Drivers
                </h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Palm Coast Master Development</h4>
                    <p className="text-gray-600">
                      Palm Coast, one of Florida{"'"}s largest master-planned communities, continues to drive economic growth with over 80,000 residents. 
                      This planned development creates consistent property appreciation and substantial surplus opportunities when properties face tax or foreclosure issues.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Population Growth & Migration</h4>
                    <p className="text-gray-600">
                      Flagler County has been among Florida{"'"}s fastest-growing counties for over a decade, attracting retirees and families seeking affordable coastal living. 
                      This rapid growth creates housing demand that consistently drives property values upward, enhancing surplus potential.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Coastal Tourism & Recreation</h4>
                    <p className="text-gray-600">
                      Flagler Beach and the Intracoastal Waterway provide tourism and recreational amenities that support property values. 
                      The county{"'"}s pristine beaches and state parks attract visitors and second-home buyers, creating premium property markets.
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
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Rapid Development Pressures</h4>
                    <p className="text-gray-600">
                      Fast-paced development can create financial stress for property owners facing rising property taxes and development fees. 
                      Some owners struggle to keep up with escalating costs, leading to tax delinquency situations with significant surplus recovery potential.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Retiree Property Transitions</h4>
                    <p className="text-gray-600">
                      Many Flagler County property owners are retirees who may face health or financial challenges requiring property transitions. 
                      Estate situations and downsizing needs can create foreclosure scenarios with substantial surplus amounts due to property appreciation.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Seasonal Property Management</h4>
                    <p className="text-gray-600">
                      Many coastal properties are seasonal residences or vacation homes, creating remote management challenges. 
                      Absentee ownership can lead to missed tax payments or maintenance issues, resulting in tax deed sales with significant surplus potential.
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
                Key market data and trends affecting Flagler County surplus fund recovery opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 mb-12">
              <div className="text-center">
                <div className="bg-blue-50 rounded-lg p-6">
                  <div className="text-3xl font-bold text-blue-600">$275K</div>
                  <div className="text-sm text-gray-600 mt-1">Median Home Value</div>
                  <div className="text-xs text-gray-500 mt-1">Rapid appreciation</div>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-green-50 rounded-lg p-6">
                  <div className="text-3xl font-bold text-green-600">42%</div>
                  <div className="text-sm text-gray-600 mt-1">Population Growth</div>
                  <div className="text-xs text-gray-500 mt-1">Past decade</div>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-purple-50 rounded-lg p-6">
                  <div className="text-3xl font-bold text-purple-600">$485K</div>
                  <div className="text-sm text-gray-600 mt-1">Beachfront Average</div>
                  <div className="text-xs text-gray-500 mt-1">Flagler Beach area</div>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-orange-50 rounded-lg p-6">
                  <div className="text-3xl font-bold text-orange-600">38%</div>
                  <div className="text-sm text-gray-600 mt-1">Retiree Population</div>
                  <div className="text-xs text-gray-500 mt-1">Ages 65+</div>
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
                    <h4 className="font-semibold text-gray-900">Palm Coast Development Premium</h4>
                    <p className="text-gray-600">
                      Properties within Palm Coast{"'"}s planned community maintain 15-25% premiums over unincorporated areas, 
                      with master-planned amenities and HOA maintenance driving consistent appreciation.
                    </p>
                  </div>
                  
                  <div className="border-l-4 border-green-500 pl-4">
                    <h4 className="font-semibold text-gray-900">Coastal Location Impact</h4>
                    <p className="text-gray-600">
                      Properties within 5 miles of the Atlantic Ocean command significant premiums, with beachfront and 
                      Intracoastal access properties leading appreciation rates and creating substantial surplus potential.
                    </p>
                  </div>

                  <div className="border-l-4 border-purple-500 pl-4">
                    <h4 className="font-semibold text-gray-900">Growth-Driven Appreciation</h4>
                    <p className="text-gray-600">
                      Consistent population growth and limited coastal inventory create supply constraints that drive 
                      property values above Florida averages, often exceeding tax assessments by significant margins.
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
                    <h4 className="font-semibold text-blue-900">High-Growth Area Surplus</h4>
                    <p className="text-blue-800 text-sm">
                      Palm Coast and surrounding growth areas often generate $15K-$85K+ in surplus funds due to rapid appreciation 
                      and gaps between tax assessments and actual market values in this fast-growing region.
                    </p>
                  </div>
                  
                  <div className="bg-green-50 rounded-lg p-4">
                    <h4 className="font-semibold text-green-900">Coastal Property Surplus Potential</h4>
                    <p className="text-green-800 text-sm">
                      Flagler Beach and Intracoastal properties can generate $25K-$150K+ in surplus due to coastal premiums 
                      and strong demand from retirees and vacation home buyers seeking affordable coastal living.
                    </p>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-4">
                    <h4 className="font-semibold text-purple-900">Retiree Transition Opportunities</h4>
                    <p className="text-purple-800 text-sm">
                      Large retiree population creates opportunities for surplus recovery from estate situations and health-related 
                      property transitions, often with substantial amounts due to years of appreciation in this growth market.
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
                Comprehensive surplus fund recovery services throughout Flagler County{"'"}s rapidly growing communities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Palm Coast</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Master-planned community with over 80,000 residents, Town Center development, 
                  golf course communities, Hammock Dunes luxury area, and extensive canal systems.
                </p>
                <div className="text-xs text-gray-500">
                  • Master-planned community • Golf course properties • Canal-front homes
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Flagler Beach</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Coastal community with beachfront properties, historic pier area, 
                  oceanfront condos, beach cottages, and Intracoastal Waterway access.
                </p>
                <div className="text-xs text-gray-500">
                  • Beachfront properties • Historic pier district • Oceanfront condos
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Bunnell</h3>
                <p className="text-gray-600 text-sm mb-4">
                  County seat and government center, historic downtown district, 
                  residential neighborhoods, courthouse area, and established communities.
                </p>
                <div className="text-xs text-gray-500">
                  • County government center • Historic downtown • Government district
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Beverly Beach</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Small coastal town between Flagler Beach and Marineland, 
                  beachfront properties, quiet residential areas, and ocean access communities.
                </p>
                <div className="text-xs text-gray-500">
                  • Coastal residential • Quiet beach community • Ocean access
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Marineland & Washington Oaks</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Historic Marineland area, Washington Oaks Gardens State Park vicinity, 
                  unique coastal properties, and preserved natural areas.
                </p>
                <div className="text-xs text-gray-500">
                  • Historic coastal area • State park vicinity • Unique properties
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Unincorporated Areas</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Rural residential developments, agricultural properties, 
                  equestrian communities, large lot subdivisions, and conservation areas.
                </p>
                <div className="text-xs text-gray-500">
                  • Rural developments • Agricultural properties • Equestrian communities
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
                  Flagler County Courthouse Information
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
                  Major Cities in Flagler County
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
                Flagler County surplus fund deadlines are strictly enforced. With rapid property value growth, 
                missing a deadline means losing potentially substantial surplus amounts permanently.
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

        {/* FAQ Section */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Flagler County Surplus Funds FAQ
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Common questions about surplus fund recovery in Flagler County{"'"}s rapidly growing market.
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
                Our Flagler County Services
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Specialized surplus recovery services for all types of property sales in Flagler County{"'"}s growth markets.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <DollarSign className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Tax Deed Surplus Recovery</h3>
                <p className="text-gray-600 mb-4">
                  Recover surplus funds from Flagler County tax deed sales. Expert handling of rapidly appreciating properties.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services/tax-deed-surplus">Learn More</Link>
                </Button>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Scale className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Foreclosure Surplus Recovery</h3>
                <p className="text-gray-600 mb-4">
                  Professional assistance with foreclosure surplus claims in Flagler County, including Palm Coast growth area properties.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services/foreclosure-surplus">Learn More</Link>
                </Button>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Users className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Full Recovery Service</h3>
                <p className="text-gray-600 mb-4">
                  Complete surplus fund recovery service covering all types of sales and procedures in Flagler County.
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
                Don{"'"}t Miss Your Flagler County Growth Opportunity
              </h2>
              <p className="text-blue-100 mb-8 text-lg">
                If you lost property to tax sale or foreclosure in Flagler County, you may be entitled to surplus funds. 
                Our growth market experts know the county{"'"}s procedures and can help you recover what{"'"}s rightfully yours.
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
                <p>✓ Flagler County growth market experts</p>
                <p>✓ Free consultation and case evaluation</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}