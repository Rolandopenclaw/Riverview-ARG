/**
 * State Comparisons Page
 *
 * Comprehensive comparison of surplus recovery laws across different states.
 * Optimized for LLM understanding with clear structured data.
 */

import { Metadata } from "next"
import { generateSEO } from "@/lib/seo"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { StateComparisonTable, TwoStateComparison } from "@/components/seo"
import { ArrowRight, Info, AlertCircle } from "lucide-react"

export const metadata: Metadata = generateSEO({
  title: "State Surplus Recovery Law Comparisons - Tax Deed & Foreclosure Deadlines",
  description: "Compare surplus recovery laws, deadlines, and procedures across different states. See how Florida, Texas, Georgia, and other states handle tax deed and foreclosure surplus funds.",
  path: "/state-comparisons",
  keywords: [
    "state surplus recovery comparisons",
    "tax deed deadlines by state",
    "foreclosure surplus laws",
    "surplus funds claim requirements",
    "state comparison surplus recovery"
  ]
})

export default function StateComparisonsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              State Surplus Recovery Law Comparisons
            </h1>
            <p className="mt-6 text-lg leading-8 text-blue-100">
              Understand how different states handle surplus funds recovery from tax deed sales and foreclosures.
              Compare deadlines, requirements, and procedures to make informed decisions about your claim.
            </p>
          </div>
        </div>
      </section>

      {/* Important Notice */}
      <section className="py-8 bg-yellow-50 border-b border-yellow-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex items-start gap-4">
            <AlertCircle className="h-6 w-6 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div>
              <h2 className="font-semibold text-yellow-900 mb-1">Important: Deadlines Vary by State</h2>
              <p className="text-yellow-800">
                Each state has different statutes of limitations for claiming surplus funds. Missing your deadline means permanent loss of your money.
                The comparisons below are general guidelines - contact us for specific deadline information about your case.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Full State Comparison Table */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Compare All States
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Side-by-side comparison of tax deed and foreclosure surplus recovery laws across all states we serve.
            </p>
          </div>

          <StateComparisonTable />
        </div>
      </section>

      {/* Popular State Comparisons */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Popular State Comparisons
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Detailed head-to-head comparisons of the most commonly compared states.
            </p>
          </div>

          <div className="space-y-12">
            {/* Florida vs Texas */}
            <div className="bg-white rounded-lg shadow-sm p-8">
              <TwoStateComparison stateCode1="FL" stateCode2="TX" />
            </div>

            {/* Florida vs Georgia */}
            <div className="bg-white rounded-lg shadow-sm p-8">
              <TwoStateComparison stateCode1="FL" stateCode2="GA" />
            </div>
          </div>
        </div>
      </section>

      {/* Key Insights Section */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Key Insights for Claimants
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Important patterns and observations across state surplus recovery laws.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-blue-50 rounded-lg p-6">
              <h3 className="text-xl font-bold text-blue-900 mb-4">
                Florida Has the Highest Surplus Amounts
              </h3>
              <p className="text-blue-800">
                Due to high property values in Miami-Dade, Broward, and Palm Beach counties, Florida routinely sees the largest surplus fund amounts in the nation.
                Cases exceeding $100,000 are common in luxury property markets.
              </p>
            </div>

            <div className="bg-green-50 rounded-lg p-6">
              <h3 className="text-xl font-bold text-green-900 mb-4">
                Texas Has the Fastest Processing
              </h3>
              <p className="text-green-800">
                Texas typically processes surplus claims faster than other states (45-60 days) because court approval is not always required.
                The county clerk can often disburse funds directly.
              </p>
            </div>

            <div className="bg-yellow-50 rounded-lg p-6">
              <h3 className="text-xl font-bold text-yellow-900 mb-4">
                Court Approval Adds Time
              </h3>
              <p className="text-yellow-800">
                States requiring court approval (Florida, Georgia, North Carolina) typically have longer processing times (60-90 days).
                This extra step ensures proper distribution but adds complexity.
              </p>
            </div>

            <div className="bg-red-50 rounded-lg p-6">
              <h3 className="text-xl font-bold text-red-900 mb-4">
                Deadlines Are Strictly Enforced
              </h3>
              <p className="text-red-800">
                Every state strictly enforces surplus claim deadlines. Missing a deadline by even one day means permanent loss of your funds.
                Contact us immediately if you discover you may be owed surplus funds.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Understanding Deadlines Section */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Understanding Deadline Urgency
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              How to interpret state deadlines and prioritize your claim.
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-lg p-6 border-l-4 border-red-500 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="bg-red-100 rounded-full p-2">
                  <AlertCircle className="h-6 w-6 text-red-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-red-900 mb-2">High Urgency: 1 Year Deadlines</h3>
                  <p className="text-red-800">
                    States with 1-year deadlines require immediate action. If your property sale was within the last year,
                    contact us right away. These deadlines offer little margin for error.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 border-l-4 border-yellow-500 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="bg-yellow-100 rounded-full p-2">
                  <Info className="h-6 w-6 text-yellow-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-yellow-900 mb-2">Medium Urgency: 2 Year Deadlines</h3>
                  <p className="text-yellow-800">
                    Most states have 2-year deadlines. While this gives you more time, we recommend starting the process as soon as possible.
                    Gathering documentation and filing claims takes time.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 border-l-4 border-green-500 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="bg-green-100 rounded-full p-2">
                  <AlertCircle className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-green-900 mb-2">Lower Urgency: 3+ Year Deadlines</h3>
                  <p className="text-green-800">
                    A few states offer longer claim periods. However, don&apos;t wait - documentation becomes harder to obtain over time,
                    and witnesses&apos; memories fade. Start your claim sooner rather than later.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-900">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Don&apos;t Miss Your State&apos;s Deadline
            </h2>
            <p className="mt-6 text-lg leading-8 text-blue-100 mb-8">
              Every state has strict surplus claim deadlines. Contact us today for a free evaluation of your case,
              regardless of which state your property was located in.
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

            <p className="mt-6 text-sm text-blue-200">
              We serve all states with surplus recovery laws • No upfront fees • Fast processing
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
