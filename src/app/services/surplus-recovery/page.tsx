import { Metadata } from "next"
import { generateSEO } from "@/lib/seo"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { 
  Clock,
  FileText,
  CheckCircle,
  ArrowRight,
  Phone,
  AlertTriangle,
  Users,
  Building
} from "lucide-react"

export const metadata: Metadata = generateSEO({
  title: "Surplus Recovery Services - Professional Surplus Funds Recovery in Florida",
  description: "Comprehensive surplus funds recovery services for all Florida property types. We recover surplus funds from tax deed sales and foreclosures with no upfront fees.",
  path: "/services/surplus-recovery",
  keywords: [
    "surplus recovery services",
    "florida surplus funds recovery",
    "property surplus recovery",
    "surplus funds claim services",
    "professional surplus recovery"
  ]
})

const serviceFeatures = [
  {
    icon: Building,
    title: "All Property Types",
    description: "Residential homes, commercial properties, vacant land, and investment properties"
  },
  {
    icon: FileText,
    title: "Complete Documentation",
    description: "Full research, preparation, and filing of all required claim documents"
  },
  {
    icon: Users,
    title: "County Coordination",
    description: "Direct liaison with county clerks and officials throughout the process"
  },
  {
    icon: Clock,
    title: "Deadline Management",
    description: "Strict adherence to statutory filing deadlines to preserve your rights"
  }
]

const eligibilityCriteria = [
  "You were the legal owner of the property at the time of sale",
  "Property was sold at tax deed sale or foreclosure auction",
  "Sale price exceeded amount owed (taxes, liens, mortgage, fees)",
  "Claim is filed within statutory deadline (varies by county)",
  "No conflicting ownership or legal disputes on the property"
]

const recoveryAmounts = [
  {
    range: "$1,000 - $5,000",
    description: "Common for residential properties in smaller counties",
    percentage: "35%"
  },
  {
    range: "$5,000 - $25,000", 
    description: "Typical for suburban homes and small commercial properties",
    percentage: "45%"
  },
  {
    range: "$25,000 - $100,000+",
    description: "Larger properties, commercial real estate, prime locations",
    percentage: "20%"
  }
]

const processTimeline = [
  {
    phase: "Eligibility Check",
    duration: "Same Day",
    description: "Quick assessment of your property and surplus potential"
  },
  {
    phase: "Document Research",
    duration: "3-7 Days",
    description: "Comprehensive research of county records and sale documentation"
  },
  {
    phase: "Claim Preparation", 
    duration: "5-10 Days",
    description: "Professional preparation of complete claim package"
  },
  {
    phase: "Filing & Follow-up",
    duration: "2-4 Weeks",
    description: "Official filing with county and ongoing status monitoring"
  },
  {
    phase: "Funds Recovery",
    duration: "30-60 Days",
    description: "County processing, approval, and disbursement of surplus funds"
  }
]

const commonScenarios = [
  {
    title: "Tax Deed Sale Surplus",
    description: "Property sold for $75,000 but only owed $45,000 in back taxes and fees",
    surplus: "$30,000 potential surplus",
    note: "Most common scenario in growing Florida markets"
  },
  {
    title: "Foreclosure Auction Surplus",
    description: "Home foreclosed with $180,000 sale price vs $120,000 mortgage balance",
    surplus: "$60,000 potential surplus",
    note: "After legal fees and costs are deducted"
  },
  {
    title: "Commercial Property Surplus",
    description: "Commercial building sold at tax deed sale for significantly more than owed",
    surplus: "$100,000+ potential surplus",
    note: "Higher amounts typical for commercial properties"
  }
]

const faqs = [
  {
    question: "How much does surplus recovery service cost?",
    answer: "We work on a contingency basis with no upfront fees. You only pay when we successfully recover your surplus funds. Our fee is deducted from the recovered amount."
  },
  {
    question: "How long does the surplus recovery process take?",
    answer: "The complete recovery process typically takes 60-90 days from start to finish, including eligibility check, research, claim preparation, filing, and fund disbursement."
  },
  {
    question: "What types of properties are eligible for surplus recovery?",
    answer: "All property types are eligible including residential homes, commercial properties, vacant land, and investment properties that were sold at tax deed or foreclosure sales."
  },
  {
    question: "Do I need to live in Florida to claim surplus funds?",
    answer: "No, your current location doesn't matter. Property ownership at the time of sale determines eligibility, not where you currently live."
  },
  {
    question: "What if I don't have the original property documents?",
    answer: "We handle all document research and can obtain necessary paperwork from county records. You don't need to have the original documents to start the recovery process."
  }
]

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "name": "Surplus Recovery Services",
      "description": "Professional surplus funds recovery services for all Florida property types including residential, commercial, and vacant land",
      "provider": {
        "@type": "Organization",
        "name": "Riverview Assets Recovery"
      },
      "areaServed": {
        "@type": "State", 
        "name": "Florida"
      },
      "serviceOutput": "Recovery of surplus funds from property sales",
      "offers": {
        "@type": "Offer",
        "priceSpecification": {
          "@type": "PriceSpecification",
          "priceCurrency": "USD",
          "price": "0",
          "description": "No upfront fees - contingency based pricing"
        }
      }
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

export default function SurplusRecoveryPage() {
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
            <div className="mx-auto max-w-2xl text-center">
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Professional Surplus Recovery Services
              </h1>
              <p className="mt-6 text-lg leading-8 text-blue-100">
                Comprehensive surplus funds recovery for all Florida property types. We handle everything 
                from initial research to final recovery with no upfront fees.
              </p>
            </div>
          </div>
        </section>

        {/* Service Overview */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24 items-center">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-6">
                  Complete Surplus Recovery Solution
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                  Our surplus recovery service is designed to handle any type of property surplus situation 
                  across all 67 Florida counties. Whether your property was sold at a tax deed sale or 
                  foreclosure auction, we have the expertise to recover your rightful surplus funds.
                </p>
                <p className="text-lg text-gray-600 mb-8">
                  We work on a contingency basis, meaning you pay nothing upfront and only pay our fee 
                  when we successfully recover your surplus funds. Our experienced team handles all aspects 
                  of the recovery process while keeping you informed every step of the way.
                </p>

                <Button asChild size="lg" variant="cta">
                  <Link href="/eligibility-checker">
                    Check Your Eligibility
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>

              <div className="grid grid-cols-1 gap-6">
                {serviceFeatures.map((feature) => (
                  <div key={feature.title} className="flex items-start">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 mr-4">
                      <feature.icon className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{feature.title}</h3>
                      <p className="text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Recovery Scenarios */}
        <section className="py-16 sm:py-24 bg-gray-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Common Recovery Scenarios
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Examples of surplus situations we regularly help Florida property owners recover.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              {commonScenarios.map((scenario) => (
                <div key={scenario.title} className="bg-white p-6 rounded-lg shadow-sm">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{scenario.title}</h3>
                  <p className="text-gray-600 mb-4">{scenario.description}</p>
                  <div className="bg-green-50 p-3 rounded-lg mb-3">
                    <p className="font-semibold text-green-800">{scenario.surplus}</p>
                  </div>
                  <p className="text-sm text-gray-500">{scenario.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Recovery Amounts */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Typical Recovery Amounts
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Surplus amounts vary based on property type, location, and market conditions.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              {recoveryAmounts.map((amount) => (
                <div key={amount.range} className="text-center border border-gray-200 rounded-lg p-6">
                  <div className="text-2xl font-bold text-blue-600 mb-2">{amount.range}</div>
                  <p className="text-gray-600 mb-4">{amount.description}</p>
                  <div className="text-sm text-gray-500">
                    <span className="font-semibold">{amount.percentage}</span> of our recoveries
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <div className="bg-blue-50 p-6 rounded-lg max-w-2xl mx-auto">
                <h3 className="text-lg font-semibold text-blue-900 mb-2">Average Recovery</h3>
                <p className="text-blue-800">
                  Our clients typically recover between $5,000 and $50,000, with some recoveries 
                  exceeding $100,000 for high-value properties or commercial real estate.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Process Timeline */}
        <section className="py-16 sm:py-24 bg-gray-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Recovery Timeline
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Our streamlined process typically completes within 60-90 days from start to finish.
              </p>
            </div>

            <div className="space-y-8">
              {processTimeline.map((phase, index) => (
                <div key={phase.phase} className="flex items-start">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white text-sm font-semibold mr-6 mt-1">
                    {index + 1}
                  </div>
                  <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-4">
                    <div>
                      <h3 className="font-semibold text-gray-900">{phase.phase}</h3>
                      <p className="text-sm text-blue-600">{phase.duration}</p>
                    </div>
                    <div className="lg:col-span-2">
                      <p className="text-gray-600">{phase.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Eligibility */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24 items-center">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-6">
                  Am I Eligible for Surplus Recovery?
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  To qualify for surplus funds recovery, you must meet certain basic requirements. 
                  Our free eligibility check will quickly determine if you have a valid claim.
                </p>

                <div className="flex items-center mb-8">
                  <AlertTriangle className="h-6 w-6 text-yellow-500 mr-3" />
                  <p className="text-sm text-gray-600">
                    <strong>Time Sensitive:</strong> Surplus claims have strict deadlines that vary by county. 
                    Don&apos;t wait - contact us today to preserve your rights.
                  </p>
                </div>

                <div className="flex space-x-4">
                  <Button asChild variant="cta">
                    <Link href="/eligibility-checker">Free Eligibility Check</Link>
                  </Button>
                  <Button variant="phone" asChild>
                    <Link href="tel:+1-813-444-4241">
                      <Phone className="mr-2 h-4 w-4" />
                      Call Now
                    </Link>
                  </Button>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-6">Eligibility Requirements</h3>
                <div className="space-y-4">
                  {eligibilityCriteria.map((criterion) => (
                    <div key={criterion} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-600">{criterion}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 sm:py-24 bg-gray-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Frequently Asked Questions
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Common questions about our surplus recovery services and process.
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

              <div className="mt-12 text-center">
                <p className="text-gray-600 mb-6">Have more questions about surplus recovery?</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild variant="outline">
                    <Link href="/faq">View Complete FAQ</Link>
                  </Button>
                  <Button asChild variant="phone">
                    <Link href="tel:+1-813-444-4241">
                      <Phone className="mr-2 h-4 w-4" />
                      Speak with Expert
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 sm:py-24 bg-blue-900">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Ready to Recover Your Surplus Funds?
              </h2>
              <p className="mt-6 text-lg leading-8 text-blue-100 mb-8">
                Don&apos;t let your surplus funds sit unclaimed. Our comprehensive recovery service 
                handles everything with no upfront costs to you.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="cta" asChild>
                  <Link href="/eligibility-checker">
                    Start Your Recovery
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="phone" asChild>
                  <Link href="/contact">
                    Get Expert Consultation
                  </Link>
                </Button>
              </div>

              <p className="mt-6 text-sm text-blue-200">
                No upfront fees • Contingency-based pricing • Licensed in all 67 Florida counties
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}