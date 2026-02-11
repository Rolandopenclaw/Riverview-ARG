import { Metadata } from "next"
import { generateSEO } from "@/lib/seo"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
import TwoColumnLayout from "@/components/layout/TwoColumnLayout"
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
  Calendar,
  BookOpen,
  Link as LinkIcon,
  FileText,
  Gavel
} from "lucide-react"

export const metadata: Metadata = generateSEO({
  title: "Recover Surplus Funds in Alachua County, FL - Expert Recovery Services",
  description: "Professional surplus funds recovery in Alachua County, Florida. Expert assistance with tax deed sales, foreclosure surplus, and county-specific procedures. Free consultation available.",
  path: "/counties/alachua",
  keywords: [
    "Alachua County surplus funds",
    "Gainesville surplus recovery",
    "Alachua County tax deed surplus",
    "foreclosure surplus Alachua",
    "surplus funds recovery Gainesville FL",
    "Alachua County courthouse surplus"
  ]
})

const countyInfo = {
  name: "Alachua County",
  seat: "Gainesville",
  population: "279,000",
  clerk: "J.K. 'Jess' Irby",
  courthouse: "201 E University Ave, Gainesville, FL 32601",
  phone: "(352) 374-3636",
  website: "alachuaclerk.org",
  establishedYear: "1824",
  area: "969 sq miles",
  majorCities: ["Gainesville", "High Springs", "Newberry", "Archer", "Hawthorne"],
  neighboringCounties: ["Bradford", "Clay", "Putnam", "Marion", "Levy", "Gilchrist"]
}

const deadlines = {
  taxDeed: "3 years from date of tax deed sale",
  foreclosure: "Varies - typically 120 days to 2 years",
  sheriffSale: "Contact clerk within 10 days of discovery",
  generalRule: "Act immediately upon discovery"
}

const faqs = [
  {
    question: "How long do I have to claim surplus funds in Alachua County?",
    answer: "For tax deed sales, you have 3 years from the date of the tax deed sale. For foreclosure surplus, deadlines vary but are typically between 120 days to 2 years. Sheriff's sales require immediate action - contact the clerk within 10 days of discovery. Time limits are strictly enforced, so don't delay."
  },
  {
    question: "Where is the Alachua County Courthouse located?",
    answer: "The Alachua County Courthouse is located at 201 E University Ave, Gainesville, FL 32601. The Clerk's office handles surplus fund claims and can be reached at (352) 374-3636. Office hours are typically Monday-Friday, 8:00 AM to 5:00 PM."
  },
  {
    question: "What documents do I need to claim surplus funds in Alachua County?",
    answer: "Required documents typically include: valid photo ID, proof of ownership or interest in the property, copies of relevant deeds or liens, and properly completed claim forms. Additional documentation may be required depending on your specific situation and the type of surplus."
  },
  {
    question: "How much are surplus funds typically worth in Alachua County?",
    answer: "Surplus amounts vary widely based on property values and debt amounts. In Alachua County, surplus funds can range from a few hundred dollars to tens of thousands. University town properties and commercial properties often generate higher surplus amounts due to increased property values."
  },
  {
    question: "Can I claim surplus funds if I live outside Alachua County?",
    answer: "Yes, you can claim surplus funds regardless of where you currently live. Many former property owners move away before discovering they have surplus funds available. We assist clients nationwide in recovering their Alachua County surplus funds."
  },
  {
    question: "What's the difference between tax deed and foreclosure surplus in Alachua County?",
    answer: "Tax deed surplus comes from county tax deed sales when the property sells for more than the taxes owed. Foreclosure surplus results from mortgage foreclosure sales where the sale price exceeds the total debt. Both have different procedures and deadlines in Alachua County."
  }
]

const processSteps = [
  {
    step: 1,
    title: "Property Research",
    description: "We search Alachua County records to identify surplus funds tied to your former property."
  },
  {
    step: 2,
    title: "Documentation Preparation", 
    description: "We prepare all required forms and gather necessary supporting documents for your claim."
  },
  {
    step: 3,
    title: "Clerk Filing",
    description: "We file your claim with the Alachua County Clerk's office and track the processing status."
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
      "name": "Surplus Funds Recovery in Alachua County, FL",
      "description": "Professional surplus funds recovery services for Alachua County, Florida including tax deed surplus and foreclosure surplus recovery.",
      "provider": {
        "@type": "Organization",
        "name": "Riverview Assets Recovery",
        "url": "https://riverviewassetsrecoverygroup.com",
        "telephone": "+1-813-444-4241"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Alachua County, Florida"
      },
      "serviceType": "Surplus Funds Recovery",
      "url": "https://riverviewassetsrecoverygroup.com/counties/alachua"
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

export default function AlachuaCountyPage() {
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
                Recover Surplus Funds in Alachua County, FL
              </h1>
              <p className="mt-6 text-lg leading-8 text-blue-100">
                Expert surplus funds recovery services in Alachua County, Florida. Specializing in tax deed surplus, 
                foreclosure surplus, and navigating Alachua County{"'"}s specific procedures and deadlines.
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
                Alachua County Quick Facts
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Essential information for surplus funds recovery in Alachua County, Florida.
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

        {/* Alachua County Specifics */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Why Alachua County Expertise Matters
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Home to the University of Florida, Alachua County has unique property dynamics and surplus fund opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  University Town Dynamics
                </h3>
                <div className="space-y-4">
                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Student Housing Properties</h4>
                      <p className="text-gray-600">High turnover rental properties near UF campus often generate surplus funds from tax deed sales.</p>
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
                      <p className="text-gray-600">Gainesville{"'"}s commercial district properties often have significant surplus amounts when sold.</p>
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
                  Alachua County Courthouse Information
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
                  Major Cities in Alachua County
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
                Alachua County surplus fund deadlines are strictly enforced. Missing a deadline means 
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

        {/* University of Florida & Economic Factors */}
        <section className="py-16 sm:py-24 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Alachua County Property Market Insights
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Understanding the University of Florida{"'"}s impact and local factors affecting property values and surplus fund opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Major Landmarks & University Areas</h3>
                <div className="space-y-4">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">University of Florida Campus</h4>
                    <p className="text-gray-600">One of the largest universities in the US drives the local rental market and creates numerous investment property opportunities with surplus potential.</p>
                  </div>
                  
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Ben Hill Griffin Stadium</h4>
                    <p className="text-gray-600">The Swamp attracts visitors year-round, supporting nearby commercial properties and hospitality investments that may generate surplus funds.</p>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Shands Hospital & Medical District</h4>
                    <p className="text-gray-600">Major medical center creates stable employment and drives property values in surrounding neighborhoods, leading to larger surplus amounts.</p>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Innovation Square</h4>
                    <p className="text-gray-600">Research and technology hub attracts high-income professionals, supporting property values and commercial real estate investments.</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">County-Specific Legal Requirements</h3>
                <div className="space-y-4">
                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Florida Statute 197.582</h4>
                    <p className="text-gray-600">Alachua County must return surplus funds to rightful owners. University town dynamics create unique surplus opportunities from student housing properties.</p>
                  </div>

                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Gainesville Filing Procedures</h4>
                    <p className="text-gray-600">The county seat has specific procedures for surplus claims involving university-area properties and student housing investments.</p>
                  </div>

                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Investment Property Documentation</h4>
                    <p className="text-gray-600">Alachua County requires enhanced documentation for properties with rental history or student housing designations.</p>
                  </div>

                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Academic Calendar Considerations</h4>
                    <p className="text-gray-600">Property sales and surplus processing may be affected by UF academic schedules and student population cycles.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Alachua County Statistics & Trends */}
        <section className="py-16 bg-gray-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                University Town Property Market Trends
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                How the University of Florida influences property sales and surplus fund availability.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-orange-600 mb-2">$20K - $85K</div>
                <p className="text-gray-600 font-medium">Typical Surplus Range</p>
                <p className="text-sm text-gray-500 mt-2">Student housing and commercial properties near UF campus</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-orange-600 mb-2">52,000</div>
                <p className="text-gray-600 font-medium">UF Student Population</p>
                <p className="text-sm text-gray-500 mt-2">Drives demand for rental properties</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-orange-600 mb-2">279K+</div>
                <p className="text-gray-600 font-medium">County Population</p>
                <p className="text-sm text-gray-500 mt-2">Growing university community</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-orange-600 mb-2">1824</div>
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
                Alachua County Communities We Serve
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Each area in Alachua County has unique characteristics affecting surplus fund recovery potential.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Gainesville University Area</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• High-density student housing properties</li>
                  <li>• Active rental and investment market</li>
                  <li>• Properties near UF campus premium values</li>
                  <li>• Midtown and downtown commercial districts</li>
                  <li>• Hospital and medical district properties</li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">High Springs</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Historic downtown charm attracts tourists</li>
                  <li>• Natural springs and outdoor recreation</li>
                  <li>• Mix of residential and commercial properties</li>
                  <li>• Growing arts and cultural district</li>
                  <li>• Railroad heritage and antique districts</li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Newberry</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Small town with growing residential areas</li>
                  <li>• Rural properties with development potential</li>
                  <li>• Family-oriented suburban neighborhoods</li>
                  <li>• Agricultural and equestrian properties</li>
                  <li>• Expanding commercial along main corridors</li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Archer</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Rural community with historic character</li>
                  <li>• Agricultural and farm properties</li>
                  <li>• Growing residential developments</li>
                  <li>• Proximity to both Gainesville and Ocala</li>
                  <li>• Mixed rural and suburban property types</li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Hawthorne</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Small rural community atmosphere</li>
                  <li>• Lake properties with recreational potential</li>
                  <li>• Mobile home and manufactured housing</li>
                  <li>• Agricultural and undeveloped land</li>
                  <li>• Growing retirement community presence</li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Micanopy</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Historic district with preserved architecture</li>
                  <li>• Antique shops and tourism properties</li>
                  <li>• Rural residential and farm properties</li>
                  <li>• Paynes Prairie State Park proximity</li>
                  <li>• Unique historic property considerations</li>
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
                Alachua County Surplus Funds FAQ
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Common questions about surplus fund recovery in Alachua County, Florida.
              </p>
            </div>

            {/* Two-Column Layout: Main Content (65%) + Sidebar (35%) */}
            <TwoColumnLayout>
              {/* Main Content: FAQ Accordion */}
              <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
                <Accordion type="multiple" className="w-full">
                  {faqs.map((faq, index) => (
                    <AccordionItem key={index} value={`item-${index}`}>
                      <AccordionTrigger className="px-6 text-lg font-semibold text-gray-900 hover:text-blue-700">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="px-6 text-gray-600 leading-relaxed">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>

              {/* Sidebar: Legal References & Related Resources */}
              <div className="space-y-6">
                {/* Legal Reference Card */}
                <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
                  <div className="bg-gradient-to-r from-blue-900 to-blue-700 px-4 py-3 rounded-t-lg">
                    <h3 className="text-lg font-semibold text-white flex items-center">
                      <Gavel className="h-5 w-5 mr-2" />
                      Legal Reference
                    </h3>
                  </div>
                  <div className="p-4 space-y-4">
                    <div className="border-l-4 border-orange-500 pl-3">
                      <h4 className="font-semibold text-gray-900 text-sm mb-1">Florida Statute 197.582</h4>
                      <p className="text-gray-600 text-xs leading-relaxed">
                        Alachua County must return surplus funds from tax deed sales to entitled parties.
                      </p>
                    </div>
                    <div className="border-l-4 border-orange-500 pl-3">
                      <h4 className="font-semibold text-gray-900 text-sm mb-1">Florida Statute 45.031</h4>
                      <p className="text-gray-600 text-xs leading-relaxed">
                        Foreclosure surplus funds must be held by the clerk and distributed to proper parties.
                      </p>
                    </div>
                    <div className="border-l-4 border-orange-500 pl-3">
                      <h4 className="font-semibold text-gray-900 text-sm mb-1">Florida Rules of Civil Procedure 1.540</h4>
                      <p className="text-gray-600 text-xs leading-relaxed">
                        Time limits for claiming surplus funds are strictly enforced (3 years for tax deeds).
                      </p>
                    </div>
                  </div>
                </div>

                {/* Related Resources Card */}
                <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
                  <div className="bg-gradient-to-r from-blue-900 to-blue-700 px-4 py-3 rounded-t-lg">
                    <h3 className="text-lg font-semibold text-white flex items-center">
                      <BookOpen className="h-5 w-5 mr-2" />
                      Related Resources
                    </h3>
                  </div>
                  <div className="p-4 space-y-3">
                    <a
                      href="https://alachuaclerk.org"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start text-sm text-gray-700 hover:text-blue-700 transition-colors"
                    >
                      <LinkIcon className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                      <span>Alachua County Clerk of Courts</span>
                    </a>
                    <a
                      href="https://www.floridaconservation.org/cleinstructions"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start text-sm text-gray-700 hover:text-blue-700 transition-colors"
                    >
                      <LinkIcon className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                      <span>Florida Courts - Surplus Funds Guide</span>
                    </a>
                    <a
                      href="/eligibility-checker"
                      className="flex items-start text-sm text-gray-700 hover:text-blue-700 transition-colors"
                    >
                      <FileText className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                      <span>Check Your Eligibility</span>
                    </a>
                    <a
                      href="/services/surplus-recovery"
                      className="flex items-start text-sm text-gray-700 hover:text-blue-700 transition-colors"
                    >
                      <FileText className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                      <span>Surplus Recovery Services</span>
                    </a>
                    <a
                      href="/contact"
                      className="flex items-start text-sm text-gray-700 hover:text-blue-700 transition-colors"
                    >
                      <FileText className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                      <span>Contact Our Experts</span>
                    </a>
                  </div>
                </div>
              </div>
            </TwoColumnLayout>
          </div>
        </section>

        {/* Services Links */}
        <section className="py-16 bg-blue-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Our Alachua County Services
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Specialized surplus recovery services for all types of property sales in Alachua County.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <DollarSign className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Tax Deed Surplus Recovery</h3>
                <p className="text-gray-600 mb-4">
                  Recover surplus funds from Alachua County tax deed sales. We handle all paperwork and county procedures.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services/tax-deed-surplus">Learn More</Link>
                </Button>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Scale className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Foreclosure Surplus Recovery</h3>
                <p className="text-gray-600 mb-4">
                  Professional assistance with foreclosure surplus claims in Alachua County courts and clerk offices.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services/foreclosure-surplus">Learn More</Link>
                </Button>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Users className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Full Recovery Service</h3>
                <p className="text-gray-600 mb-4">
                  Complete surplus fund recovery service covering all types of sales and procedures in Alachua County.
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
                Don{"'"}t Let Alachua County Keep Your Money
              </h2>
              <p className="text-blue-100 mb-8 text-lg">
                If you lost property to tax sale or foreclosure in Alachua County, you may be entitled to surplus funds. 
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
                <p>✓ Alachua County procedure experts</p>
                <p>✓ Free consultation and case evaluation</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}