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
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Content - 9 columns on desktop */}
        <div className="lg:col-span-9 min-w-0">
          {children}
        </div>

        {/* Sidebar - 3 columns on desktop, hidden on mobile */}
        <aside className="hidden lg:block lg:col-span-3" aria-label="County page sidebar">
          <CountySidebar currentCountyId={county.id} />
        </aside>
      </div>
    </CountyPageWrapper>
  )
}
