import { CheckCircle, Clock, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface FinalCTASectionProps {
  county?: {
    name?: string
    stateCode?: string
  }
}

export function FinalCTASection({ county }: FinalCTASectionProps) {
  const countyName = county?.name || "your county"
  const stateCode = county?.stateCode || "FL"

  return (
    <section className="py-16 sm:py-20 bg-slate-900">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* CTA Content */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to Recover Your Surplus Funds?
          </h2>
          <p className="text-lg text-blue-300 leading-relaxed mb-10">
            Don&apos;t let strict deadlines cause you to lose your {countyName} surplus funds.
            Our expert team handles everything—from document preparation to final approval.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold shadow-lg"
            >
              <Link href="/eligibility-checker">
                Check Your Eligibility Free
                <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full sm:w-auto bg-transparent border-white/30 text-white hover:bg-white/10 hover:border-white/50 text-lg font-semibold"
            >
              <a href="tel:+18134444241">
                <svg className="mr-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Call (813) 444-4241
              </a>
            </Button>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="flex flex-wrap justify-center gap-6 pt-10 border-t border-white/10">
          {/* No Upfront Fees */}
          <div className="flex items-center gap-2 text-sm text-blue-300">
            <CheckCircle className="w-5 h-5 text-emerald-500" strokeWidth={2} />
            <span>No Upfront Fees</span>
          </div>

          {/* Fast Processing */}
          <div className="flex items-center gap-2 text-sm text-blue-300">
            <Clock className="w-5 h-5 text-emerald-500" strokeWidth={2} />
            <span>Fast Processing (60-90 days)</span>
          </div>

          {/* All Counties Covered */}
          <div className="flex items-center gap-2 text-sm text-blue-300">
            <MapPin className="w-5 h-5 text-emerald-500" strokeWidth={2} />
            <span>All {stateCode} Counties Covered</span>
          </div>
        </div>
      </div>
    </section>
  )
}
