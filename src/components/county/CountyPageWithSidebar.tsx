import { CountyData } from "@/lib/counties-data"
import { CountyPageWrapper } from "./CountyPageWrapper"
import { ReactNode } from "react"

interface CountyPageWithSidebarProps {
  county: CountyData
  children: ReactNode
}

/**
 * Server component wrapper for county pages
 * CountyPageWrapper handles client-side tracking and smooth scroll navigation
 *
 * Simplified layout without global sidebar - individual sections control their own layout
 */
export function CountyPageWithSidebar({ county, children }: CountyPageWithSidebarProps) {
  return (
    <CountyPageWrapper county={county}>
      {children}
    </CountyPageWrapper>
  )
}
