import { Metadata } from "next"
import { generateSEO } from "@/lib/seo"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Gavel, Clock, FileText, DollarSign } from "lucide-react"

export const metadata: Metadata = generateSEO({
  title: "Tax Deed Surplus Recovery - Florida Tax Sale Surplus Funds",
  description: "Specialized tax deed surplus recovery services in Florida. Recover surplus funds from tax deed sales when properties sell for more than owed taxes.",
  path: "/services/tax-deed-surplus",
  keywords: [
    "tax deed surplus recovery",
    "florida tax deed surplus",
    "tax sale surplus funds",
    "tax deed overage recovery"
  ]
})

export default function TaxDeedSurplusPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Gavel className="mx-auto h-16 w-16 text-blue-200 mb-6" />
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Tax Deed Surplus Recovery
            </h1>
            <p className="mt-6 text-lg leading-8 text-blue-100">
              Specialized recovery of surplus funds from Florida tax deed sales. When your property sells for more than the owed taxes, you may be entitled to the surplus.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">What is Tax Deed Surplus?</h2>
            <p className="text-lg text-gray-600 mb-6">
              When a property is sold at a tax deed sale for more than the amount owed in back taxes, liens, and fees, the excess money becomes &quot;surplus funds&quot; that rightfully belongs to the former property owner.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 my-12">
              <div className="text-center">
                <Clock className="mx-auto h-12 w-12 text-blue-600 mb-4" />
                <h3 className="font-semibold mb-2">45-75 Days</h3>
                <p className="text-gray-600">Average recovery time</p>
              </div>
              <div className="text-center">
                <FileText className="mx-auto h-12 w-12 text-blue-600 mb-4" />
                <h3 className="font-semibold mb-2">22 Counties</h3>
                <p className="text-gray-600">Priority coverage areas</p>
              </div>
              <div className="text-center">
                <DollarSign className="mx-auto h-12 w-12 text-blue-600 mb-4" />
                <h3 className="font-semibold mb-2">No Upfront Fees</h3>
                <p className="text-gray-600">Contingency-based pricing</p>
              </div>
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Tax Deed Expertise</h3>
            <ul className="space-y-4 text-gray-600 mb-8">
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-sm font-semibold mr-3 mt-0.5">✓</span>
                Specialized knowledge of Florida tax deed procedures
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-sm font-semibold mr-3 mt-0.5">✓</span>
                Direct relationships with county tax collectors
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-sm font-semibold mr-3 mt-0.5">✓</span>
                Comprehensive lien and encumbrance research
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-sm font-semibold mr-3 mt-0.5">✓</span>
                Statutory deadline management and compliance
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-900">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-white mb-6">Check Your Tax Deed Surplus Eligibility</h2>
            <p className="text-blue-100 mb-8">
              Our free assessment will determine if you&apos;re owed surplus funds from a tax deed sale.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="bg-white text-blue-900 hover:bg-gray-100">
                <Link href="/eligibility-checker">
                  Free Eligibility Check
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild className="border-white text-white hover:bg-white hover:text-blue-900">
                <Link href="/contact">Contact Our Experts</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}