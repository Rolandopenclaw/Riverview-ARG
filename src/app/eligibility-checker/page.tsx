import { Metadata } from "next"
import { generateSEO } from "@/lib/seo"
import { NativeEligibilityForm } from "@/components/forms/native-eligibility-form"
import { CheckCircle, Clock, Shield, DollarSign } from "lucide-react"

export const metadata: Metadata = generateSEO({
  title: "Free Eligibility Check - Surplus Funds Recovery",
  description: "Check if you're owed surplus funds from a tax deed sale or foreclosure in Florida. Free eligibility assessment takes just 2 minutes.",
  path: "/eligibility-checker",
  keywords: [
    "surplus funds eligibility",
    "tax deed surplus check",
    "foreclosure surplus eligibility",
    "florida surplus funds checker",
    "free surplus assessment"
  ]
})

const benefits = [
  {
    icon: CheckCircle,
    title: "100% Free Assessment",
    description: "No cost to check your eligibility - we only get paid when you get paid."
  },
  {
    icon: Clock,
    title: "Quick 2-Minute Check",
    description: "Simple form takes just minutes to complete and get immediate feedback."
  },
  {
    icon: Shield,
    title: "Secure & Confidential",
    description: "Your information is protected and will never be shared with third parties."
  },
  {
    icon: DollarSign,
    title: "No Hidden Fees",
    description: "Transparent contingency-based pricing - you pay nothing upfront."
  }
]

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Surplus Funds Eligibility Checker",
  "description": "Free eligibility assessment for surplus funds recovery from tax deed sales and foreclosures in Florida",
  "url": "https://riverviewassetsrecoverygroup.com/eligibility-checker/",
  "mainEntity": {
    "@type": "Service",
    "name": "Surplus Funds Eligibility Assessment",
    "provider": {
      "@type": "Organization",
      "name": "Riverview Assets Recovery"
    },
    "areaServed": {
      "@type": "State",
      "name": "Florida"
    },
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD",
      "description": "Free eligibility check for surplus funds recovery"
    }
  }
}

export default function EligibilityCheckerPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-900 to-blue-700 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Free Surplus Funds Eligibility Check
              </h1>
              <p className="mt-6 text-lg leading-8 text-blue-100">
                Find out if you&apos;re owed surplus funds from a tax deed sale or foreclosure in Florida. 
                Our free assessment takes just 2 minutes and could reveal thousands of dollars you&apos;re owed.
              </p>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Why Check Your Eligibility?
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Many Florida property owners don&apos;t realize they may be entitled to surplus funds after a tax sale or foreclosure.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                    <benefit.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-gray-900">{benefit.title}</h3>
                  <p className="mt-2 text-base text-gray-600">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Form Section */}
        <section className="py-16 bg-gray-50">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Check Your Eligibility Now
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Complete the form below to get your free eligibility assessment. We&apos;ll review your case and contact you with results.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-lg p-8">
              <NativeEligibilityForm />
            </div>
          </div>
        </section>

        {/* Trust Section */}
        <section className="py-16 bg-blue-900">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Your Information is Safe
              </h2>
              <p className="mt-6 text-lg leading-8 text-blue-100">
                We use bank-level security to protect your data. Your information will never be sold or shared with third parties.
              </p>
              <div className="mt-8 flex justify-center space-x-8">
                <div className="text-center">
                  <Shield className="mx-auto h-8 w-8 text-blue-300" />
                  <p className="mt-2 text-sm text-blue-200">SSL Encrypted</p>
                </div>
                <div className="text-center">
                  <CheckCircle className="mx-auto h-8 w-8 text-blue-300" />
                  <p className="mt-2 text-sm text-blue-200">TCPA Compliant</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}