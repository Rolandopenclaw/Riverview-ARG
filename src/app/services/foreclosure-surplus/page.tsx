import { Metadata } from "next"
import { generateSEO } from "@/lib/seo"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Home, Clock, FileText, DollarSign } from "lucide-react"

export const metadata: Metadata = generateSEO({
  title: "Foreclosure Surplus Recovery - Florida Foreclosure Overage Funds",
  description: "Professional foreclosure surplus recovery services in Florida. Recover excess proceeds when foreclosure auction sale price exceeds mortgage balance and fees.",
  path: "/services/foreclosure-surplus",
  keywords: [
    "foreclosure surplus recovery",
    "florida foreclosure surplus",
    "foreclosure overage funds",
    "excess proceeds recovery"
  ]
})

export default function ForeclosureSurplusPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Home className="mx-auto h-16 w-16 text-blue-200 mb-6" />
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Foreclosure Surplus Recovery
            </h1>
            <p className="mt-6 text-lg leading-8 text-blue-100">
              Recover excess proceeds from foreclosure auctions in Florida. When your home sells for more than the mortgage balance, you may be owed surplus funds.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Understanding Foreclosure Surplus</h2>
            <p className="text-lg text-gray-600 mb-6">
              When a foreclosed property is sold at auction for more than the amount owed on the mortgage, plus fees and costs, the leftover money becomes surplus funds that belong to the former homeowner.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 my-12">
              <div className="text-center">
                <Clock className="mx-auto h-12 w-12 text-blue-600 mb-4" />
                <h3 className="font-semibold mb-2">60-120 Days</h3>
                <p className="text-gray-600">Typical recovery timeline</p>
              </div>
              <div className="text-center">
                <FileText className="mx-auto h-12 w-12 text-blue-600 mb-4" />
                <h3 className="font-semibold mb-2">Circuit Courts</h3>
                <p className="text-gray-600">Statewide coverage</p>
              </div>
              <div className="text-center">
                <DollarSign className="mx-auto h-12 w-12 text-blue-600 mb-4" />
                <h3 className="font-semibold mb-2">No Upfront Fees</h3>
                <p className="text-gray-600">Contingency-based pricing</p>
              </div>
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Foreclosure Expertise</h3>
            <ul className="space-y-4 text-gray-600 mb-8">
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-sm font-semibold mr-3 mt-0.5">✓</span>
                Specialized knowledge of Florida foreclosure procedures
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-sm font-semibold mr-3 mt-0.5">✓</span>
                Court record documentation and research
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-sm font-semibold mr-3 mt-0.5">✓</span>
                Multiple claimant coordination when needed
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-sm font-semibold mr-3 mt-0.5">✓</span>
                Mortgage servicer and court communication
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-900">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-white mb-6">Check Your Foreclosure Surplus Eligibility</h2>
            <p className="text-blue-100 mb-8">
              Find out if you&apos;re owed surplus funds from your foreclosure case with our free assessment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="bg-white text-blue-900 hover:bg-gray-100">
                <Link href="/eligibility-checker">
                  Free Eligibility Check
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild className="border-white text-white hover:bg-white hover:text-blue-900">
                <Link href="/contact">Speak with Expert</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}