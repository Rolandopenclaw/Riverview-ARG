import { Metadata } from "next"
import { generateSEO } from "@/lib/seo"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { 
  Search,
  FileText,
  Send,
  DollarSign,
  Clock,
  Shield,
  CheckCircle,
  ArrowRight,
  Phone,
  AlertCircle
} from "lucide-react"

export const metadata: Metadata = generateSEO({
  title: "How Surplus Funds Recovery Works - Step by Step Process",
  description: "Learn our proven 4-step process for recovering surplus funds from Florida tax deed sales and foreclosures. Free eligibility check, document retrieval, claim filing, and funds recovery.",
  path: "/how-it-works",
  keywords: [
    "surplus funds recovery process",
    "how to recover surplus funds Florida",
    "tax deed surplus recovery steps",
    "foreclosure surplus recovery process",
    "surplus funds claim process"
  ]
})

const processSteps = [
  {
    step: "01",
    icon: Search,
    title: "Free Eligibility Check",
    duration: "Same Day",
    description: "We review your property details and determine if you're owed surplus funds from a tax sale or foreclosure.",
    details: [
      "Property address and county verification",
      "Sale date and type confirmation (tax deed vs foreclosure)",
      "Initial surplus amount estimation",
      "Ownership verification process",
      "Immediate eligibility determination"
    ],
    outcome: "You'll know within hours if you have a valid claim and estimated surplus amount."
  },
  {
    step: "02",
    icon: FileText,
    title: "Document Retrieval",
    duration: "3-7 Days",
    description: "We obtain all necessary court documents and sale records from the county clerk's office.",
    details: [
      "Official sale documentation from county records",
      "Property deed and ownership history",
      "Tax lien and judgment documents", 
      "Auction sale certificates and receipts",
      "Legal description and parcel information"
    ],
    outcome: "Complete documentation package assembled for your surplus claim filing."
  },
  {
    step: "03", 
    icon: Send,
    title: "Claim Filing",
    duration: "1-2 Weeks",
    description: "We prepare and file your complete claim package with proper documentation and legal requirements.",
    details: [
      "Professional claim preparation with all required forms",
      "Notarized documentation and legal affidavits",
      "Submission to appropriate county office",
      "Tracking number and filing confirmation",
      "Follow-up with county clerk for processing status"
    ],
    outcome: "Your claim is officially filed and in the county's review queue."
  },
  {
    step: "04",
    icon: DollarSign,
    title: "Funds Recovery",
    duration: "30-60 Days",
    description: "Upon approval, surplus funds are disbursed directly to you according to county procedures.",
    details: [
      "County review and approval process",
      "Final verification and legal clearance",
      "Direct disbursement to property owner",
      "Our contingency fee collected from recovery",
      "Case closure and documentation provided"
    ],
    outcome: "You receive your surplus funds minus our agreed contingency fee."
  }
]

const requirements = [
  {
    icon: CheckCircle,
    title: "Property Ownership",
    description: "You must have been the legal owner of the property at the time of sale."
  },
  {
    icon: Clock,
    title: "Timing Deadlines",
    description: "Claims must be filed within statutory deadlines (varies by county, typically 2-4 years)."
  },
  {
    icon: FileText,
    title: "Documentation",
    description: "Basic property information and identification documents are required."
  },
  {
    icon: Shield,
    title: "Clear Title",
    description: "No outstanding legal disputes or conflicting ownership claims on the property."
  }
]

const faqs = [
  {
    question: "How long does the entire process take?",
    answer: "Most cases are completed within 60-90 days from initial eligibility check to funds disbursement. Complex cases with multiple claimants or legal issues may take longer."
  },
  {
    question: "What documents do I need to provide?",
    answer: "You'll need basic property information (address, approximate sale date), valid identification, and any property documents you may have. We handle obtaining most required documentation."
  },
  {
    question: "Can I file the claim myself?",
    answer: "Yes, property owners can file surplus claims independently. However, the process involves complex legal requirements, strict deadlines, and detailed county procedures that most people find challenging to navigate alone."
  },
  {
    question: "What if my claim is denied?",
    answer: "We review all denials and, if appropriate, file appeals or work with you to address any issues. Our experience helps minimize denials through proper initial filing procedures."
  }
]

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "How to Recover Surplus Funds from Florida Property Sales",
  "description": "Step-by-step process for recovering surplus funds from tax deed sales and foreclosures in Florida",
  "totalTime": "P60D",
  "supply": [
    {
      "@type": "HowToSupply",
      "name": "Property information and identification documents"
    }
  ],
  "tool": [
    {
      "@type": "HowToTool", 
      "name": "Professional surplus recovery service"
    }
  ],
  "step": processSteps.map((step, index) => ({
    "@type": "HowToStep",
    "position": index + 1,
    "name": step.title,
    "text": step.description,
    "url": `https://riverviewassetsrecoverygroup.com/how-it-works/#step-${step.step}`
  }))
}

export default function HowItWorksPage() {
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
                How Surplus Funds Recovery Works
              </h1>
              <p className="mt-6 text-lg leading-8 text-blue-100">
                Our proven 4-step process makes recovering your surplus funds simple and stress-free. 
                We handle the complex legal requirements while keeping you informed every step of the way.
              </p>
            </div>
          </div>
        </section>

        {/* Process Steps Section */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Our Step-by-Step Process
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                From initial eligibility check to funds in your account - here&apos;s exactly how we help you recover your surplus funds.
              </p>
            </div>

            <div className="space-y-16">
              {processSteps.map((step, index) => (
                <div key={step.step} id={`step-${step.step}`} className="relative">
                  {/* Connector Line */}
                  {index < processSteps.length - 1 && (
                    <div className="absolute left-6 top-16 h-full w-px bg-gray-200 lg:left-1/2 lg:top-20" />
                  )}
                  
                  <div className={`grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                    <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                      <div className="flex items-center mb-6">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white font-bold text-lg mr-4">
                          {step.step}
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-gray-900">{step.title}</h3>
                          <p className="text-sm text-blue-600 font-medium">Timeline: {step.duration}</p>
                        </div>
                      </div>
                      
                      <p className="text-lg text-gray-600 mb-6">{step.description}</p>
                      
                      <div className="mb-6">
                        <h4 className="text-lg font-semibold text-gray-900 mb-3">What We Do:</h4>
                        <ul className="space-y-2">
                          {step.details.map((detail) => (
                            <li key={detail} className="flex items-start">
                              <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                              <span className="text-gray-600">{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-blue-900 mb-2">Expected Outcome:</h4>
                        <p className="text-blue-800">{step.outcome}</p>
                      </div>
                    </div>

                    <div className={`${index % 2 === 1 ? 'lg:order-1' : ''} flex items-center justify-center`}>
                      <div className="flex h-32 w-32 items-center justify-center rounded-full bg-blue-100">
                        <step.icon className="h-16 w-16 text-blue-600" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Requirements Section */}
        <section className="py-16 sm:py-24 bg-gray-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Eligibility Requirements
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                To qualify for surplus funds recovery, you must meet these basic requirements:
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {requirements.map((requirement) => (
                <div key={requirement.title} className="bg-white p-6 rounded-lg shadow-sm">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 mb-4">
                    <requirement.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{requirement.title}</h3>
                  <p className="text-gray-600">{requirement.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Process Questions & Answers
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Common questions about our surplus funds recovery process.
              </p>
            </div>

            <div className="mx-auto max-w-4xl">
              <div className="space-y-8">
                {faqs.map((faq) => (
                  <div key={faq.question} className="bg-gray-50 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.question}</h3>
                    <p className="text-gray-600">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Warning Section */}
        <section className="py-16 bg-yellow-50 border-t border-yellow-200">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex items-start">
              <AlertCircle className="h-8 w-8 text-yellow-600 mr-4 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-yellow-900 mb-2">Important Time Limits</h3>
                <p className="text-yellow-800">
                  Surplus funds claims have strict deadlines that vary by county (typically 2-4 years from the sale date). 
                  If you think you may be owed surplus funds, don&apos;t wait - deadlines are firm and missing them means 
                  losing your right to recover the funds permanently.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 sm:py-24 bg-blue-900">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Ready to Start Your Recovery?
              </h2>
              <p className="mt-6 text-lg leading-8 text-blue-100 mb-8">
                Our free eligibility check takes just 2 minutes and could reveal thousands of dollars you&apos;re owed. 
                Don&apos;t let deadlines pass - start your recovery today.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button size="lg" asChild className="bg-white text-blue-900 hover:bg-gray-100">
                  <Link href="/eligibility-checker">
                    Start Free Eligibility Check
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild className="border-white text-white hover:bg-white hover:text-blue-900">
                  <Link href="tel:+1-813-444-4241">
                    <Phone className="mr-2 h-4 w-4" />
                    Call (813) 444-4241
                  </Link>
                </Button>
              </div>

              <p className="mt-6 text-sm text-blue-200">
                Questions about the process? <Link href="/contact" className="text-blue-100 underline hover:text-white">Contact us</Link> for a free consultation.
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}