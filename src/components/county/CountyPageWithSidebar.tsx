"use client"

import { CountyData } from "@/lib/counties-data"
import { CountyPageWrapper } from "./CountyPageWrapper"
import { CountySidebar } from "./CountySidebar"
import { ReactNode } from "react"

interface CountyPageWithSidebarProps {
  county: CountyData
  children: ReactNode
}

/**
 * Client-side wrapper that adds sidebar layout to county pages
 * and tracks recently viewed counties
 */
export function CountyPageWithSidebar({ county, children }: CountyPageWithSidebarProps) {
  return (
    <CountyPageWrapper county={county}>
      <div className="grid grid-cols-1 lg:grid-cols-[repeat(20,minmax(0,1fr))] gap-8">
        {/* Main Content - with proper breathing room */}
        <div className="lg:col-span-17">
          <div className="px-4 sm:px-6">
            {children}
          </div>
        </div>

        {/* Sidebar - hidden on mobile, visible on desktop */}
        <div className="hidden lg:block lg:col-span-3">
          <CountySidebar currentCountyId={county.id} />
        </div>
      </div>
    </CountyPageWrapper>
  )
}
