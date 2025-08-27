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
  title: "Recover Surplus Funds in Santa Rosa County, FL - Expert Recovery Services",
  description: "Professional surplus funds recovery in Santa Rosa County, Florida. Expert assistance with tax deed sales, foreclosure surplus, and county-specific procedures. Free consultation available.",
  path: "/counties/santa-rosa",
  keywords: [
    "Santa Rosa County surplus funds",
    "Milton surplus recovery",
    "Santa Rosa County tax deed surplus",
    "foreclosure surplus Santa Rosa",
    "surplus funds recovery Gulf Breeze FL",
    "Santa Rosa County courthouse surplus",
    "Navarre surplus funds",
    "Pace surplus recovery",
    "military surplus funds"
  ]
})

const countyInfo = {
  name: "Santa Rosa County",
  seat: "Milton",
  population: "188,000",
  clerk: "Donald C. Spencer",
  courthouse: "6495 Caroline St SE, Milton, FL 32570",
  phone: "(850) 981-5000",
  website: "santarosacounty.com",
  establishedYear: "1842",
  area: "1,174 sq miles",
  majorCities: ["Milton", "Gulf Breeze", "Navarre", "Pace", "Jay", "Bagdad", "Berrydale", "Harold"],
  neighboringCounties: ["Escambia", "Okaloosa", "Walton"]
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
    answer: "For tax deed sales, you have 3 years from the date of the tax deed sale. For foreclosure surplus, deadlines vary but are typically between 120 days to 2 years. Sheriff{"'"}s sales require immediate action - contact the clerk within 10 days of discovery. Santa Rosa County has organized procedures with strict deadline enforcement."
  },
  {
    question: "Where is the Santa Rosa County Courthouse located?",
    answer: "The Santa Rosa County Courthouse is located at 6495 Caroline St SE, Milton, FL 32570. The Clerk{"'"}s office handles surplus fund claims and can be reached at (850) 981-5000. Office hours are typically Monday-Friday, 8:00 AM to 5:00 PM."
  },
  {
    question: "What makes Santa Rosa County surplus recovery unique?",
    answer: "Santa Rosa County has a large military presence from nearby bases, beautiful Gulf Coast beaches, and growing residential communities. The county serves military families, retirees, and coastal property investors, creating diverse surplus recovery opportunities."
  },
  {
    question: "How much are surplus funds typically worth in Santa Rosa County?",
    answer: "Santa Rosa County surplus funds vary based on property location and type. Coastal properties near Gulf Breeze and Navarre beaches often have higher values, while inland properties and military housing may have smaller but still significant surplus amounts, typically ranging from hundreds to tens of thousands of dollars."
  },
  {
    question: "Can I claim surplus funds if I live outside Santa Rosa County or am military?",
    answer: "Yes, you can claim surplus funds regardless of where you currently live or if you{\"'\"}re active military stationed elsewhere. Many Santa Rosa County property owners are military families who have relocated. We assist clients nationwide, including active military, in recovering their Santa Rosa County surplus funds."
  },
  {
    question: "What about surplus from military families who have relocated?",
    answer: "Military families frequently purchase properties in Santa Rosa County due to nearby bases, then get reassigned elsewhere. When these properties face tax issues or foreclosure, they can generate surplus funds. We specialize in helping military families recover these funds regardless of their current duty station."
  }
]

const processSteps = [
  {
    step: 1,
    title: "Property Research",
    description: "We search Santa Rosa County records to identify surplus funds tied to your former property, including military and coastal properties."
  },
  {
    step: 2,
    title: "Documentation Preparation", 
    description: "We prepare all required forms and gather necessary supporting documents specific to Santa Rosa County's organized procedures, accommodating military documentation."
  },
  {
    step: 3,
    title: "Milton Courthouse Filing",
    description: "We file your claim with the Santa Rosa County Clerk{"'"}s office in Milton and track the processing status through completion."
  },
  {
    step: 4,
    title: "Fund Recovery",
    description: "Once approved, we ensure you receive your surplus funds promptly and securely, coordinating with military addresses if needed."
  }
]

// Schema markup for local SEO and FAQ
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "name": "Surplus Funds Recovery in Santa Rosa County, FL",
      "description": "Professional surplus funds recovery services for Santa Rosa County, Florida including tax deed surplus and foreclosure surplus recovery for military and coastal properties.",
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
                Expert surplus funds recovery services in Santa Rosa County, Florida{"'"}s military and coastal region. Specializing in 
                military family properties, Gulf Coast investments, and navigating Santa Rosa County{"'"}s organized procedures.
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
                Essential information for surplus funds recovery in Santa Rosa County, Florida{"'"}s Pensacola metro region.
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
                With significant military presence and beautiful Gulf Coast beaches, Santa Rosa County serves diverse populations with unique surplus opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Military & Coastal Dynamics
                </h3>
                <div className="space-y-4">
                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Military Family Properties</h4>
                      <p className="text-gray-600">Properties owned by military families who have been reassigned often face tax issues, creating surplus recovery opportunities.</p>
                    </div>
                  </div>
                  
                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Gulf Coast Properties</h4>
                      <p className="text-gray-600">Coastal properties near Gulf Breeze and Navarre beaches benefit from tourism and vacation rental potential, creating surplus value.</p>
                    </div>
                  </div>

                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Retirement Communities</h4>
                      <p className="text-gray-600">Military retirees and civilian retirees create estate-related surplus opportunities in established communities.</p>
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
                Understanding Santa Rosa County's military-influenced economy and emerging Gulf Coast development dynamics.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Key Economic Drivers
                </h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Military Base Proximity</h4>
                    <p className="text-gray-600">
                      Located adjacent to Naval Air Station Pensacola and within commuting distance of Eglin AFB, Santa Rosa County 
                      attracts significant military housing demand. Military families frequently purchase homes then face unexpected relocations, creating surplus opportunities.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Gulf Coast Tourism Growth</h4>
                    <p className="text-gray-600">
                      Gulf Breeze and Navarre Beach areas have experienced rapid tourism growth, attracting vacation rental investors 
                      and second-home buyers. This creates a secondary market prone to tax issues when investors face financial challenges.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Pensacola Metro Spillover</h4>
                    <p className="text-gray-600">
                      As Pensacola metro area expands, Santa Rosa County benefits from residential and commercial spillover development. 
                      This growth creates new construction and investment opportunities, along with potential surplus situations from overextended developers.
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
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Military Housing Transitions</h4>
                    <p className="text-gray-600">
                      Military families often struggle with property management after PCS moves, particularly with rental properties 
                      or homes they intended to sell. Remote ownership challenges can lead to tax delinquency and foreclosure situations with surplus potential.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Coastal Development Pressures</h4>
                    <p className="text-gray-600">
                      Rapid coastal development in Gulf Breeze and Navarre creates investment opportunities but also financial stress 
                      for overleveraged developers and investors. Market corrections can lead to foreclosures with significant surplus amounts.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Hurricane Risk Considerations</h4>
                    <p className="text-gray-600">
                      Gulf Coast exposure creates insurance challenges and potential property abandonment after storms. 
                      Some owners, particularly out-of-state investors, may abandon hurricane-damaged properties, creating tax deed opportunities.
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
                Key market data and trends affecting Santa Rosa County surplus fund recovery opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 mb-12">
              <div className="text-center">
                <div className="bg-blue-50 rounded-lg p-6">
                  <div className="text-3xl font-bold text-blue-600">$235K</div>
                  <div className="text-sm text-gray-600 mt-1">Median Home Value</div>
                  <div className="text-xs text-gray-500 mt-1">Growing market</div>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-green-50 rounded-lg p-6">
                  <div className="text-3xl font-bold text-green-600">18%</div>
                  <div className="text-sm text-gray-600 mt-1">Military Families</div>
                  <div className="text-xs text-gray-500 mt-1">Of total households</div>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-purple-50 rounded-lg p-6">
                  <div className="text-3xl font-bold text-purple-600">$385K</div>
                  <div className="text-sm text-gray-600 mt-1">Gulf Front Average</div>
                  <div className="text-xs text-gray-500 mt-1">Navarre/Gulf Breeze</div>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-orange-50 rounded-lg p-6">
                  <div className="text-3xl font-bold text-orange-600">25%</div>
                  <div className="text-sm text-gray-600 mt-1">Population Growth</div>
                  <div className="text-xs text-gray-500 mt-1">Past decade</div>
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
                    <h4 className="font-semibold text-gray-900">Military Base Proximity Premium</h4>
                    <p className="text-gray-600">
                      Properties within 10 miles of major military installations maintain 15-25% premiums due to consistent 
                      military housing demand, though PCS moves create regular market turnover.
                    </p>
                  </div>
                  
                  <div className="border-l-4 border-green-500 pl-4">
                    <h4 className="font-semibold text-gray-900">Gulf Coast Development Impact</h4>
                    <p className="text-gray-600">
                      Rapid development along the Gulf Coast has driven property values up 35-50% in Gulf Breeze and Navarre 
                      over the past five years, creating substantial surplus potential in foreclosure situations.
                    </p>
                  </div>

                  <div className="border-l-4 border-purple-500 pl-4">
                    <h4 className="font-semibold text-gray-900">Pensacola Metro Spillover</h4>
                    <p className="text-gray-600">
                      As Pensacola metro area housing becomes more expensive, Santa Rosa County benefits from spillover demand, 
                      driving consistent appreciation and maintaining strong surplus recovery potential.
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
                    <h4 className="font-semibold text-blue-900">Military Family Relocations</h4>
                    <p className="text-blue-800 text-sm">
                      PCS moves and deployment cycles create opportunities for surplus recovery from $10K-$50K+ 
                      as military families sometimes abandon properties due to relocation challenges and remote management difficulties.
                    </p>
                  </div>
                  
                  <div className="bg-green-50 rounded-lg p-4">
                    <h4 className="font-semibold text-green-900">Gulf Coast Property Surplus</h4>
                    <p className="text-green-800 text-sm">
                      Gulf Breeze and Navarre Beach properties often generate $20K-$100K+ in surplus funds due to rapid 
                      appreciation and the gap between tax assessments and actual market values in the growing coastal market.
                    </p>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-4">
                    <h4 className="font-semibold text-purple-900">Development Investment Opportunities</h4>
                    <p className="text-purple-800 text-sm">
                      Growing development activity creates opportunities for surplus recovery from overleveraged investors 
                      and contractors who face financial difficulties in the rapidly changing market conditions.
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
                Comprehensive surplus fund recovery services throughout Santa Rosa County's diverse military and coastal communities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Milton</h3>
                <p className="text-gray-600 text-sm mb-4">
                  County seat and government center, historic downtown district, 
                  Blackwater River access, residential neighborhoods, and growing commercial areas.
                </p>
                <div className="text-xs text-gray-500">
                  • County government center • Historic downtown • Blackwater River access
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Gulf Breeze</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Affluent coastal community, Gulf Breeze Zoo area, 
                  waterfront properties, upscale neighborhoods, and short bridge access to Pensacola Beach.
                </p>
                <div className="text-xs text-gray-500">
                  • Waterfront communities • Upscale neighborhoods • Tourism amenities
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Navarre</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Rapidly growing beach community, Navarre Beach access, 
                  military family housing, new developments, and vacation rental properties.
                </p>
                <div className="text-xs text-gray-500">
                  • Beach community • Military housing • Vacation rentals
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Pace</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Suburban community near Pensacola, residential developments, 
                  family neighborhoods, convenient base access, and growing retail areas.
                </p>
                <div className="text-xs text-gray-500">
                  • Suburban developments • Family communities • Base proximity
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Jay & Harold</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Rural communities in northern Santa Rosa County, 
                  agricultural areas, rural residential properties, and traditional small-town character.
                </p>
                <div className="text-xs text-gray-500">
                  • Rural communities • Agricultural areas • Traditional neighborhoods
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Bagdad & Berrydale</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Historic mill communities, Blackwater River access, 
                  established residential areas, rural properties, and outdoor recreation access.
                </p>
                <div className="text-xs text-gray-500">
                  • Historic communities • River access • Rural properties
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
                  Major Cities in Santa Rosa County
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
                Santa Rosa County surplus fund deadlines are strictly enforced. Missing a deadline means 
                permanent loss of your money to the county. Don{"'"}t lose your Gulf Coast surplus!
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
                Santa Rosa County Surplus Funds FAQ
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Common questions about recovering surplus funds in Santa Rosa County, Florida{"'"}s military and coastal region.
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
                Our Santa Rosa County Recovery Services
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Specialized surplus funds recovery services for military families and coastal properties.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <DollarSign className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Tax Deed Surplus Recovery</h3>
                <p className="text-gray-600 mb-4">
                  Recover surplus funds from Santa Rosa County tax deed sales. We handle all paperwork and county procedures including military properties.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services/tax-deed-surplus">Learn More</Link>
                </Button>
              </div>
              
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Scale className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Foreclosure Surplus Recovery</h3>
                <p className="text-gray-600 mb-4">
                  Navigate Santa Rosa County{"'"}s foreclosure surplus procedures. Specialized expertise in military family and coastal property recovery.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services/foreclosure-surplus">Learn More</Link>
                </Button>
              </div>
              
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <CheckCircle className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Full Recovery Service</h3>
                <p className="text-gray-600 mb-4">
                  Complete end-to-end surplus recovery for all Santa Rosa County property types. From research to check delivery.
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
                Don{"'"}t Let Santa Rosa County Keep Your Surplus
              </h2>
              <p className="text-blue-100 mb-8 text-lg">
                If you lost property to tax sale or foreclosure in Santa Rosa County, you may be entitled to surplus funds. 
                Our experts know the county{"'"}s procedures and specialize in military family and coastal property recovery.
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
                <p>✓ Military family and coastal property specialists</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}