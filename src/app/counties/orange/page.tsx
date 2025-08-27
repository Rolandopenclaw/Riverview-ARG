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
  population: "1,429,000",
  clerk: "Tiffany Moore Russell",
  courthouse: "425 N Orange Ave, Orlando, FL 32801",
  phone: "(407) 836-2065",
  website: "myorangeclerk.com",
  establishedYear: "1845",
  area: "1,003 sq miles",
  majorCities: ["Orlando", "Winter Park", "Apopka", "Ocoee", "Winter Garden"],
  neighboringCounties: ["Seminole", "Brevard", "Osceola", "Polk", "Lake", "Volusia"]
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
    answer: "For tax deed sales, you have 3 years from the date of the tax deed sale. For foreclosure surplus, deadlines vary but are typically between 120 days to 2 years. Sheriff{"'"}s sales require immediate action - contact the clerk within 10 days of discovery. Time limits are strictly enforced, so don{"'"}t delay."
  },
  {
    question: "Where is the Orange County Courthouse located?",
    answer: "The Orange County Courthouse is located at 425 N Orange Ave, Orlando, FL 32801. The Clerk{"'"}s office handles surplus fund claims and can be reached at (407) 836-2065. Office hours are typically Monday-Friday, 8:00 AM to 5:00 PM."
  },
  {
    question: "What documents do I need to claim surplus funds in Orange County?",
    answer: "Required documents typically include: valid photo ID, proof of ownership or interest in the property, copies of relevant deeds or liens, and properly completed claim forms. Additional documentation may be required depending on your specific situation and the type of surplus."
  },
  {
    question: "How much are surplus funds typically worth in Orange County?",
    answer: "Surplus amounts vary widely based on property values and debt amounts. In Orange County, surplus funds can range from a few hundred dollars to tens of thousands. Orlando's tourism industry and commercial properties often generate higher surplus amounts due to increased property values."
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
    description: "We file your claim with the Orange County Clerk{"'"}s office and track the processing status."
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
        <section className="py-16 bg-orange-50">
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

        {/* Theme Park Capital Market Overview */}
        <section className="py-16 bg-gradient-to-r from-orange-50 to-amber-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Theme Park Capital of the World Market
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Orange County's unique position as the global tourism hub creates exceptional property investment opportunities and substantial surplus fund potential.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 mb-12">
              <div className="bg-white rounded-lg p-6 shadow-sm border border-orange-100">
                <div className="text-center">
                  <div className="bg-orange-100 rounded-full p-3 w-12 h-12 mx-auto mb-4 flex items-center justify-center">
                    <Users className="h-6 w-6 text-orange-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Metro Population</h3>
                  <p className="text-2xl font-bold text-orange-600 mb-1">2.6M+</p>
                  <p className="text-sm text-gray-600">Greater Orlando area</p>
                  <p className="text-sm text-gray-500 mt-2">75M+ annual visitors</p>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm border border-orange-100">
                <div className="text-center">
                  <div className="bg-orange-100 rounded-full p-3 w-12 h-12 mx-auto mb-4 flex items-center justify-center">
                    <DollarSign className="h-6 w-6 text-orange-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Median Home Value</h3>
                  <p className="text-2xl font-bold text-orange-600 mb-1">$395K</p>
                  <p className="text-sm text-gray-600">Above FL average</p>
                  <p className="text-sm text-gray-500 mt-2">Tourism zone: $500K+</p>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm border border-orange-100">
                <div className="text-center">
                  <div className="bg-orange-100 rounded-full p-3 w-12 h-12 mx-auto mb-4 flex items-center justify-center">
                    <Building2 className="h-6 w-6 text-orange-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Tourism Revenue</h3>
                  <p className="text-2xl font-bold text-orange-600 mb-1">$75B+</p>
                  <p className="text-sm text-gray-600">Annual economic impact</p>
                  <p className="text-sm text-gray-500 mt-2">Drives property values</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Major Orlando Tourism & Economic Centers */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Global Tourism & Economic Powerhouses
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                World-famous attractions and major business centers that drive property investment and create surplus fund opportunities throughout Orange County.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-lg p-6 border border-orange-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Walt Disney World Resort</h3>
                <p className="text-gray-600 mb-4">World's most visited theme park complex spanning 25,000+ acres. Properties within the Disney tourism corridor command premium values and frequently generate substantial surplus funds from tax sales.</p>
                <div className="text-sm text-orange-700">
                  <p>• 4 theme parks, 25+ resort hotels</p>
                  <p>• $75K+ jobs, $18.2B economic impact</p>
                  <p>• Premium property investment zone</p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-lg p-6 border border-amber-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Universal Orlando Resort</h3>
                <p className="text-gray-600 mb-4">Major theme park destination with rapidly expanding footprint. Investment properties near Universal benefit from tourism growth and create regular surplus fund opportunities.</p>
                <div className="text-sm text-amber-700">
                  <p>• 2 theme parks, CityWalk entertainment</p>
                  <p>• Massive expansion projects underway</p>
                  <p>• High vacation rental property demand</p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-lg p-6 border border-emerald-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Orlando International Airport (MCO)</h3>
                <p className="text-gray-600 mb-4">10th busiest airport in the world handling 50+ million passengers annually. Airport proximity drives commercial and residential property values creating significant surplus potential.</p>
                <div className="text-sm text-emerald-700">
                  <p>• 50M+ annual passengers</p>
                  <p>• 160K+ jobs, $31B economic impact</p>
                  <p>• Major logistics and business hub</p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-6 border border-blue-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">International Drive Tourism Corridor</h3>
                <p className="text-gray-600 mb-4">14-mile entertainment and shopping destination with hotels, attractions, and restaurants. Commercial properties and hospitality investments frequently appear in surplus recovery situations.</p>
                <div className="text-sm text-blue-700">
                  <p>• 100+ hotels, 500+ restaurants</p>
                  <p>• Major attractions and shopping</p>
                  <p>• High investment property turnover</p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-6 border border-purple-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Orlando Health & Medical City</h3>
                <p className="text-gray-600 mb-4">Major medical complex employing 15,000+ healthcare professionals. Medical district properties and nearby residential areas create steady surplus fund opportunities from property sales.</p>
                <div className="text-sm text-purple-700">
                  <p>• 15K+ healthcare jobs</p>
                  <p>• Level 1 trauma center</p>
                  <p>• Stable residential property market</p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-lg p-6 border border-indigo-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Lake Nona Medical City</h3>
                <p className="text-gray-600 mb-4">Master-planned community combining healthcare, technology, and education. New developments and high-value properties create unique surplus scenarios from construction financing and sales.</p>
                <div className="text-sm text-indigo-700">
                  <p>• UCI Medical Campus</p>
                  <p>• High-tech master-planned community</p>
                  <p>• Premium new construction</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Orange County Legal Requirements */}
        <section className="py-16 bg-orange-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Orange County Legal Requirements
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Specific legal procedures and documentation requirements for surplus fund recovery in Orange County under Florida Statute 197.582.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              <div className="bg-white rounded-lg p-8 shadow-sm border border-orange-100">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Orlando Division Requirements</h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <Scale className="h-5 w-5 text-orange-600 mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900">Verified Ownership Claim</h4>
                      <p className="text-gray-600 text-sm">Sworn affidavit establishing property ownership history, legal interest in surplus funds, and current contact information verified by notary public.</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Scale className="h-5 w-5 text-orange-600 mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900">Property Title Documentation</h4>
                      <p className="text-gray-600 text-sm">Complete chain of title from Orange County property records, including warranty deeds, mortgage documents, lien releases, and transfer certificates.</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Scale className="h-5 w-5 text-orange-600 mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900">Current Identification Package</h4>
                      <p className="text-gray-600 text-sm">Valid government-issued photo identification matching claim signature, plus Social Security card and proof of current residence within past 30 days.</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Scale className="h-5 w-5 text-orange-600 mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900">Federal Tax Compliance</h4>
                      <p className="text-gray-600 text-sm">IRS Form W-9 with valid taxpayer identification number required for all surplus distributions. Form 1099 issued for amounts exceeding $600.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-8 shadow-sm border border-orange-100">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Tourism Property Considerations</h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900">Vacation Rental Documentation</h4>
                      <p className="text-gray-600 text-sm">Short-term rental properties require additional documentation including business licenses, rental agreements, and management company contracts if applicable.</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900">Investment Entity Claims</h4>
                      <p className="text-gray-600 text-sm">Properties owned through LLCs, trusts, or corporations require additional entity documentation, operating agreements, and authorized representative verification.</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900">Professional Service Authorization</h4>
                      <p className="text-gray-600 text-sm">Florida Statute 197.582 permits professional representation with proper power of attorney, particularly beneficial for complex tourism property claims.</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900">Electronic Filing Accepted</h4>
                      <p className="text-gray-600 text-sm">Orange County accepts electronic filing for expedited processing, typically reducing processing time to 10-15 business days versus 30+ days for paper filing.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Orlando Tourism Market Statistics */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Orlando Tourism Market Data & Surplus Potential
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Current market conditions in the world's premier tourism destination affecting surplus fund opportunities in Orange County properties.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
              <div className="bg-gradient-to-b from-orange-50 to-orange-100 rounded-lg p-6 text-center border border-orange-200">
                <DollarSign className="h-8 w-8 text-orange-600 mx-auto mb-3" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Average Surplus Range</h3>
                <p className="text-2xl font-bold text-orange-600 mb-1">$18K - $95K</p>
                <p className="text-sm text-gray-600">Tourism corridor premium</p>
                <p className="text-xs text-gray-500 mt-2">Theme park zone: $35K - $200K+</p>
              </div>

              <div className="bg-gradient-to-b from-amber-50 to-amber-100 rounded-lg p-6 text-center border border-amber-200">
                <Building2 className="h-8 w-8 text-amber-600 mx-auto mb-3" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Annual Property Sales</h3>
                <p className="text-2xl font-bold text-amber-600 mb-1">42,000+</p>
                <p className="text-sm text-gray-600">Property transactions</p>
                <p className="text-xs text-gray-500 mt-2">Est. 12-18% generate surplus</p>
              </div>

              <div className="bg-gradient-to-b from-yellow-50 to-yellow-100 rounded-lg p-6 text-center border border-yellow-200">
                <Users className="h-8 w-8 text-yellow-600 mx-auto mb-3" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Tourism Impact</h3>
                <p className="text-2xl font-bold text-yellow-600 mb-1">75M+</p>
                <p className="text-sm text-gray-600">Annual visitors</p>
                <p className="text-xs text-gray-500 mt-2">Drives investment property market</p>
              </div>

              <div className="bg-gradient-to-b from-red-50 to-red-100 rounded-lg p-6 text-center border border-red-200">
                <Calendar className="h-8 w-8 text-red-600 mx-auto mb-3" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Market Growth</h3>
                <p className="text-2xl font-bold text-red-600 mb-1">+9.2%</p>
                <p className="text-sm text-gray-600">YoY property value growth</p>
                <p className="text-xs text-gray-500 mt-2">Tourism sector strength</p>
              </div>
            </div>

            <div className="mt-12 bg-gradient-to-r from-orange-50 to-amber-50 rounded-lg p-8 border border-orange-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">Orange County Tourism Market Advantages</h3>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                <div className="text-center">
                  <div className="bg-white rounded-full p-3 w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                    <DollarSign className="h-6 w-6 text-orange-600" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Global Tourism Hub</h4>
                  <p className="text-sm text-gray-600">World's #1 theme park destination drives consistent property investment and premium values creating substantial surplus potential</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-full p-3 w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                    <Building2 className="h-6 w-6 text-orange-600" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Diverse Property Portfolio</h4>
                  <p className="text-sm text-gray-600">Mix of vacation rentals, investment properties, commercial real estate, and hospitality creates varied surplus opportunities</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-full p-3 w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                    <Users className="h-6 w-6 text-orange-600" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">High Investment Activity</h4>
                  <p className="text-sm text-gray-600">Strong vacation rental market and tourism-driven investment creates higher property turnover and surplus opportunities</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Orange County Communities */}
        <section className="py-16 bg-gradient-to-b from-orange-50 to-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Major Orange County Communities & Investment Zones
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Key residential and commercial areas where surplus funds frequently become available from tourism-driven property investments and sales.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              <div className="bg-white rounded-lg p-6 shadow-sm border border-orange-100">
                <h3 className="text-lg font-semibold text-orange-600 mb-4">Disney World Tourism Corridor</h3>
                <p className="text-gray-600 mb-4">Properties within 10 miles of Disney World including Kissimmee area. Vacation rental investments and resort properties frequently generate substantial surplus funds due to premium tourism location values.</p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Median Home Value:</span>
                    <p className="text-gray-600">$385K - $750K</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Typical Surplus:</span>
                    <p className="text-gray-600">$22K - $85K</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Property Types:</span>
                    <p className="text-gray-600">Vacation rentals, resort condos</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Special Notes:</span>
                    <p className="text-gray-600">High investment property ratio</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm border border-orange-100">
                <h3 className="text-lg font-semibold text-orange-600 mb-4">Universal Studios Area</h3>
                <p className="text-gray-600 mb-4">Properties near Universal Orlando including International Drive corridor. Entertainment district investments and hotel properties create regular surplus opportunities as tourism market continues expansion.</p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Median Home Value:</span>
                    <p className="text-gray-600">$365K - $685K</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Typical Surplus:</span>
                    <p className="text-gray-600">$19K - $75K</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Property Types:</span>
                    <p className="text-gray-600">Tourist rentals, entertainment</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Special Notes:</span>
                    <p className="text-gray-600">Commercial property concentration</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm border border-orange-100">
                <h3 className="text-lg font-semibold text-orange-600 mb-4">Downtown Orlando Business District</h3>
                <p className="text-gray-600 mb-4">Central business district with high-rise condos, office buildings, and mixed-use developments. Urban redevelopment and business growth create diverse surplus recovery opportunities from various property types.</p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Median Home Value:</span>
                    <p className="text-gray-600">$425K - $1.2M</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Typical Surplus:</span>
                    <p className="text-gray-600">$25K - $125K</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Property Types:</span>
                    <p className="text-gray-600">High-rise condos, commercial</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Special Notes:</span>
                    <p className="text-gray-600">Urban renewal area</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm border border-orange-100">
                <h3 className="text-lg font-semibold text-orange-600 mb-4">Winter Park (Luxury Enclave)</h3>
                <p className="text-gray-600 mb-4">Upscale city known for museums, cultural attractions, and luxury homes. Historic properties and lakefront estates frequently generate substantial surplus amounts when they enter tax deed sales.</p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Median Home Value:</span>
                    <p className="text-gray-600">$625K - $2.8M</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Typical Surplus:</span>
                    <p className="text-gray-600">$35K - $185K</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Property Types:</span>
                    <p className="text-gray-600">Luxury homes, lakefront estates</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Special Notes:</span>
                    <p className="text-gray-600">Historic district premium</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm border border-orange-100">
                <h3 className="text-lg font-semibold text-orange-600 mb-4">Lake Nona Medical City</h3>
                <p className="text-gray-600 mb-4">Master-planned community combining healthcare, technology, and education. New construction and high-tech employment create unique surplus situations from development financing and professional relocations.</p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Median Home Value:</span>
                    <p className="text-gray-600">$485K - $1.1M</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Typical Surplus:</span>
                    <p className="text-gray-600">$28K - $95K</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Property Types:</span>
                    <p className="text-gray-600">New construction, master-planned</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Special Notes:</span>
                    <p className="text-gray-600">Medical/tech professionals</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm border border-orange-100">
                <h3 className="text-lg font-semibold text-orange-600 mb-4">Windermere/Dr. Phillips (Affluent Suburbs)</h3>
                <p className="text-gray-600 mb-4">Wealthy suburban communities with luxury homes and golf course properties. High-value residential areas where estate situations and luxury property investments create substantial surplus opportunities.</p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Median Home Value:</span>
                    <p className="text-gray-600">$545K - $3.5M</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Typical Surplus:</span>
                    <p className="text-gray-600">$32K - $225K</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Property Types:</span>
                    <p className="text-gray-600">Luxury homes, golf course estates</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Special Notes:</span>
                    <p className="text-gray-600">High-income professional area</p>
                  </div>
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
                As the global theme park capital, Orange County's unique tourism-driven property market requires specialized knowledge and experience.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Tourism Capital Advantages
                </h3>
                <div className="space-y-4">
                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Global Tourism Destination</h4>
                      <p className="text-gray-600">Home to Disney World and Universal Studios, creating the world's premier tourism market with consistent property investment and premium values driving substantial surplus potential.</p>
                    </div>
                  </div>
                  
                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Diverse Investment Property Market</h4>
                      <p className="text-gray-600">Vacation rentals, theme park corridor properties, hospitality investments, and commercial real estate create varied surplus recovery opportunities requiring specialized expertise.</p>
                    </div>
                  </div>

                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Complex Ownership Structures</h4>
                      <p className="text-gray-600">Tourism properties often involve LLCs, investment groups, and management companies requiring specialized knowledge to navigate successfully and recover maximum surplus funds.</p>
                    </div>
                  </div>
                  
                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">High-Value Property Concentration</h4>
                      <p className="text-gray-600">Tourism premium drives property values above state averages, particularly near theme parks and entertainment districts, creating larger surplus amounts.</p>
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

        {/* Orlando Tourism & Entertainment Market Economic Factors */}
        <section className="py-16 sm:py-24 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Orange County Tourism Market Insights
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Understanding Orlando&apos;s world-renowned tourism economy and entertainment industry factors affecting property values and surplus fund opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Major Tourism & Entertainment Economic Drivers</h3>
                <div className="space-y-4">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Walt Disney World Resort</h4>
                    <p className="text-gray-600">World&apos;s most visited theme park complex with 58M+ annual visitors, driving massive hospitality and vacation rental property investments with substantial surplus potential.</p>
                  </div>
                  
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Universal Studios Orlando</h4>
                    <p className="text-gray-600">Major theme park destination with expanding Universal Epic Universe, creating premium hotel and vacation rental markets with high-value surplus opportunities.</p>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Orlando International Airport</h4>
                    <p className="text-gray-600">7th busiest airport in US with 50M+ passengers annually, supporting extensive hospitality sector and commercial real estate with frequent property turnover.</p>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Orange County Convention Center</h4>
                    <p className="text-gray-600">Second-largest convention center in US hosting 1.5M+ attendees annually, driving business hotel and commercial property investments throughout I-Drive corridor.</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Tourism Market Legal Requirements</h3>
                <div className="space-y-4">
                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Florida Statute 197.582</h4>
                    <p className="text-gray-600">Orange County must return surplus funds to rightful owners. Tourism economy creates unique surplus opportunities from vacation rentals, hotels, and entertainment properties.</p>
                  </div>

                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Orlando Filing Procedures</h4>
                    <p className="text-gray-600">The county seat has specialized procedures for tourism-related properties including vacation rentals, timeshares, and hospitality investments.</p>
                  </div>

                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Tourism Property Documentation</h4>
                    <p className="text-gray-600">Orange County requires enhanced documentation for short-term rentals, hospitality properties, and tourism-related commercial investments.</p>
                  </div>

                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Entertainment District Considerations</h4>
                    <p className="text-gray-600">Properties near theme parks and entertainment districts have unique zoning, licensing, and operational requirements affecting surplus claim procedures.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Orange County Tourism Market Statistics & Trends */}
        <section className="py-16 bg-gray-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Orlando Tourism Economy Market Trends
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                How Orange County&apos;s world-class tourism industry influences property sales and surplus fund availability.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-orange-600 mb-2">$18K - $95K</div>
                <p className="text-gray-600 font-medium">Typical Surplus Range</p>
                <p className="text-sm text-gray-500 mt-2">Tourism & hospitality properties with premium values</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-orange-600 mb-2">75M+</div>
                <p className="text-gray-600 font-medium">Annual Visitors</p>
                <p className="text-sm text-gray-500 mt-2">World&apos;s top tourism destination driving property demand</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-orange-600 mb-2">$465K</div>
                <p className="text-gray-600 font-medium">Median Home Value</p>
                <p className="text-sm text-gray-500 mt-2">Tourism premium: $200K-$2M+, luxury resorts $3M+</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-orange-600 mb-2">480K+</div>
                <p className="text-gray-600 font-medium">Tourism Jobs</p>
                <p className="text-sm text-gray-500 mt-2">Largest employment sector driving housing demand</p>
              </div>
            </div>
          </div>
        </section>

        {/* Orange County Communities We Serve */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Orange County Communities We Serve
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Each Orlando area community has unique tourism and development characteristics affecting surplus fund recovery potential.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">International Drive (I-Drive)</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• World-famous tourism corridor with major attractions</li>
                  <li>• Hotel, resort, and vacation rental concentration</li>
                  <li>• Commercial and entertainment properties ($1.2M - $8M+)</li>
                  <li>• Typical surplus range: $45K - $285K</li>
                  <li>• High-value hospitality and entertainment investments</li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Disney World Area (Kissimmee)</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Vacation rental capital with 25K+ short-term rentals</li>
                  <li>• Resort homes and vacation villas ($385K - $1.2M)</li>
                  <li>• Investment property turnover frequent</li>
                  <li>• Typical surplus range: $25K - $125K</li>
                  <li>• Pool homes and themed vacation properties</li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Downtown Orlando</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Urban core with business district and entertainment</li>
                  <li>• High-rise condos and commercial properties ($425K - $1.8M)</li>
                  <li>• Mixed-use developments and office buildings</li>
                  <li>• Typical surplus range: $28K - $95K</li>
                  <li>• Professional services and finance district</li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Winter Park</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Historic upscale community with cultural attractions</li>
                  <li>• Luxury homes and estate properties ($685K - $3.5M)</li>
                  <li>• Chain of Lakes premium waterfront</li>
                  <li>• Typical surplus range: $35K - $185K</li>
                  <li>• Museums, galleries, and boutique commercial</li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Dr. Phillips/Sand Lake</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Upscale residential area near Universal and I-Drive</li>
                  <li>• Executive homes and gated communities ($525K - $1.5M)</li>
                  <li>• Restaurant Row and entertainment proximity</li>
                  <li>• Typical surplus range: $28K - $85K</li>
                  <li>• High-income professionals and executives</li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Lake Nona/Medical City</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Master-planned community with medical and tech hub</li>
                  <li>• New construction and luxury amenities ($485K - $1.2M)</li>
                  <li>• UCF Health, USTA National Campus proximity</li>
                  <li>• Typical surplus range: $25K - $75K</li>
                  <li>• Innovation district with rapid growth</li>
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