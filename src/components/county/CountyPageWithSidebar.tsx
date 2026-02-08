import { CountyData } from "@/lib/counties-data"
import { CountyPageWrapper } from "./CountyPageWrapper"
import { CountySidebar } from "./CountySidebar"
import { ReactNode } from "react"

interface CountyPageWithSidebarProps {
  county: CountyData
  children: ReactNode
}

/**
 * Server component wrapper that adds sidebar layout to county pages
 * CountyPageWrapper handles client-side tracking
 */
export function CountyPageWithSidebar({ county, children }: CountyPageWithSidebarProps) {
  return (
    <CountyPageWrapper county={county}>
      <div className="grid grid-cols-1 lg:grid-cols-20 gap-8 items-start">
        {/* Main Content - 17 columns on desktop (85%) */}
        <div className="lg:col-span-17 min-w-0">
          {/* Add proper breathing room with padding */}
          <div className="px-4 lg:px-6 xl:px-8">
            {/* Constrain content width for optimal reading (60-75 characters) */}
            {/* On large screens, limit width to ~800px for comfortable reading */}
            <div className="mx-auto" style={{ maxWidth: '100%' }}>
              {children}
            </div>
          </div>
        </div>

        {/* Sidebar - 3 columns on desktop (15%), hidden on mobile */}
        <aside className="hidden lg:block lg:col-span-3" aria-label="County page sidebar">
          <CountySidebar currentCountyId={county.id} />
        </aside>
      </div>
    </CountyPageWrapper>
  )
}
