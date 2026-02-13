import RecoveryProcessLayout from "@/components/layout/RecoveryProcessLayout"
import EligibilityCard from "@/components/county/sidebar/EligibilityCard"
import WhyChooseUsCard from "@/components/county/sidebar/WhyChooseUsCard"
import { CountyData } from "@/lib/counties-data"

interface RecoveryProcessTimelineProps {
  county: CountyData
}

export function RecoveryProcessTimeline({ county }: RecoveryProcessTimelineProps) {
  // Get county seat for step 3
  const countySeat = county.courthouse?.city || county.majorCities[0] || "the county"

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <header className="text-center mb-12 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Recovery Process
          </h2>
          <p className="text-lg text-slate-500 leading-relaxed">
            Our streamlined 5-step process to recover your unclaimed property in {county.name}
          </p>
        </header>

        {/* Two Column Layout (65/35) */}
        <RecoveryProcessLayout
          mainContent={
            /* Main Content (65%) - Timeline */
            <div className="relative pl-8">
              {/* Timeline Line */}
              <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-slate-200" />

              {/* Timeline Items */}
              <div className="space-y-8">
                {/* Step 1 */}
                <div className="relative pb-8">
                  <div className="absolute left-[-34px] top-1 w-4 h-4 bg-white border-3 border-blue-600 rounded-full" />
                  <div className="pl-4">
                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                      Step 1
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">
                      Free Property Search
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      Search Florida Department of Financial Services database for unclaimed property in your name or business.
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="relative pb-8">
                  <div className="absolute left-[-34px] top-1 w-4 h-4 bg-blue-600 border-3 border-blue-600 rounded-full" />
                  <div className="pl-4">
                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                      Step 2
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">
                      Claim Verification
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      We verify your identity and ownership of property through secure documentation review.
                    </p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="relative pb-8">
                  <div className="absolute left-[-34px] top-1 w-4 h-4 bg-white border-3 border-emerald-600 rounded-full shadow-lg shadow-emerald-100" />
                  <div className="pl-4">
                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                      Step 3
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">
                      Document Preparation
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      Our team prepares all necessary forms and supporting documentation for {county.name} County filing.
                    </p>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="relative pb-8">
                  <div className="absolute left-[-34px] top-1 w-4 h-4 bg-white border-3 border-blue-600 rounded-full" />
                  <div className="pl-4">
                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                      Step 4
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">
                      Claim Filing
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      We submit your claim to appropriate agency and track its progress through completion.
                    </p>
                  </div>
                </div>

                {/* Step 5 */}
                <div className="relative pb-8">
                  <div className="absolute left-[-34px] top-1 w-4 h-4 bg-white border-3 border-blue-600 rounded-full" />
                  <div className="pl-4">
                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                      Step 5
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">
                      Asset Recovery
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      Receive your recovered property via check or direct deposit, typically within 14 days of approval.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          }
          sidebar={
            /* Sidebar (35%) - Cards */
            <div className="space-y-6">
              <EligibilityCard countyName={county.name} />
              <WhyChooseUsCard />
            </div>
          }
        />
      </div>
    </section>
  )
}
