import { Building2, Shield, Clock } from "lucide-react"
import { StatCard } from "../shared/StatCard"
import { CountyData } from "@/lib/counties-data"
import { Phone } from "lucide-react"

interface QuickStatsProps {
  county: CountyData
  successRate?: string
  processingDays?: string
}

export function QuickStats({
  county,
  successRate = "96%",
  processingDays = "14"
}: QuickStatsProps) {
  // Get clerk name - use clerk.name if available, otherwise use fallback
  const clerkName = county.clerk?.name || `${county.name} County Clerk`
  const clerkPhone = county.courthouse?.phone || "(813) 444-4241"

  return (
    <div className="relative z-20 -mt-8 mb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* County Clerk Card */}
          <StatCard
            icon={Building2}
            value="County Clerk"
            label={clerkName}
            trend={
              <>
                <Phone className="w-4 h-4" strokeWidth={2} />
                <span>{clerkPhone}</span>
              </>
            }
            variant="clerk"
          />

          {/* Success Rate Card */}
          <StatCard
            icon={Shield}
            value={successRate}
            label="Success Rate"
            trend={
              <>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
                </svg>
                <span>Industry leading</span>
              </>
            }
          />

          {/* Days to Process Card */}
          <StatCard
            icon={Clock}
            value={processingDays}
            label="Days to Process"
            trend={
              <>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
                </svg>
                <span>Fast in {county.stateCode}</span>
              </>
            }
          />
        </div>
      </div>
    </div>
  )
}
