import { Calendar } from "lucide-react"
import { DeadlineCard } from "../shared/DeadlineCard"
import { CountyData } from "@/lib/counties-data"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface DeadlineWarningSectionProps {
  county: CountyData
}

export function DeadlineWarningSection({ county }: DeadlineWarningSectionProps) {
  // Get county seat for personalized text
  const countySeat = county.courthouse?.city || county.majorCities[0] || "the county"

  return (
    <section className="relative bg-red-50 border-y border-red-200 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <header className="text-center mb-12 max-w-3xl mx-auto">
          {/* Deadline Icon */}
          <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-6 text-white" aria-hidden="true">
            <Calendar className="w-8 h-8" strokeWidth={2} />
          </div>

          <h2 className="text-3xl font-bold text-red-800 mb-4">
            Critical Deadline Warning
          </h2>

          <p className="text-lg text-red-800/90 leading-relaxed">
            Don&apos;t lose your {countySeat} surplus! Strict filing deadlines apply to {county.name} surplus funds claims.
          </p>
        </header>

        {/* Deadline Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <DeadlineCard
            title="Tax Deed Sales"
            description={county.deadlines.taxDeedSurplus || "1 year from sale date"}
          />

          <DeadlineCard
            title="Foreclosure Sales"
            description={county.deadlines.foreclosureSurplus || "1-4 years from sale"}
          />

          <DeadlineCard
            title="Claim Window"
            description={county.deadlines.claimWindow || "Strict - no grace period"}
            variant="urgent"
          />
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <Button
            asChild
            size="lg"
            className="bg-red-600 hover:bg-red-700 text-white text-lg shadow-lg"
          >
            <Link href="/eligibility-checker">
              Check Your Eligibility Today
              <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
