import { DollarSign, Scale, Users, Info, CheckCircle, AlertTriangle } from "lucide-react"
import { ServiceCard } from "../shared/ServiceCard"
import { CountyData } from "@/lib/counties-data"
import Link from "next/link"

interface ServicesSectionProps {
  county: CountyData
}

export function ServicesSection({ county }: ServicesSectionProps) {
  return (
    <section className="py-16 sm:py-20 bg-blue-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <header className="text-center mb-12 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-blue-800 mb-4">
            Our {county.name} Services
          </h2>
          <p className="text-lg text-blue-700 leading-relaxed">
            Specialized surplus recovery services for all types of property sales in {county.name}
          </p>
        </header>

        <div className="space-y-12">
          {/* Service Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ServiceCard
              icon={DollarSign}
              title="Tax Deed Surplus Recovery"
              description={`Recover excess funds from ${county.name} tax deed sales. We handle entire claims process for you.`}
              href="/eligibility-checker"
            />

            <ServiceCard
              icon={Scale}
              title="Foreclosure Surplus Recovery"
              description={`Claim funds from foreclosure auction sales in ${county.name}. Fast and efficient recovery process.`}
              href="/eligibility-checker"
            />

            <ServiceCard
              icon={Users}
              title="Full Recovery Service"
              description="Complete claim handling from start to finish. We handle all paperwork and follow-up for you."
              href="/eligibility-checker"
            />
          </div>

          {/* Callout Boxes */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Info Callout */}
            <div className="flex items-start gap-4 p-5 bg-blue-50 rounded-lg border-l-4 border-blue-600" role="alert">
              <Info className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h4 className="text-base font-bold text-slate-900 mb-1">
                  Important Information
                </h4>
                <p className="text-sm text-slate-500 leading-snug m-0">
                  Deadlines vary by county. Check your specific county&apos;s requirements before filing.
                </p>
              </div>
            </div>

            {/* Success Callout */}
            <div className="flex items-start gap-4 p-5 bg-emerald-50 rounded-lg border-l-4 border-emerald-600" role="status">
              <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h4 className="text-base font-bold text-slate-900 mb-1">
                  No Upfront Fees
                </h4>
                <p className="text-sm text-slate-500 leading-snug m-0">
                  We only get paid when you successfully recover your funds. No risk to you.
                </p>
              </div>
            </div>

            {/* Warning Callout */}
            <div className="flex items-start gap-4 p-5 bg-amber-50 rounded-lg border-l-4 border-amber-500" role="alert">
              <AlertTriangle className="w-6 h-6 text-amber-500 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h4 className="text-base font-bold text-slate-900 mb-1">
                  Act Quickly
                </h4>
                <p className="text-sm text-slate-500 leading-snug m-0">
                  Strict deadlines mean waiting could result in losing your claim entirely.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
