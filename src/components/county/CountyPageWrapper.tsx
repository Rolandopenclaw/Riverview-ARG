"use client"

import { useEffect } from "react"
import { CountyData } from "@/lib/counties-data"
import { useRecentlyViewedCounties } from "@/hooks/useRecentlyViewedCounties"

interface CountyPageWrapperProps {
  county: CountyData
  children: React.ReactNode
}

/**
 * Client-side wrapper for county pages
 * Handles tracking recently viewed counties
 */
export function CountyPageWrapper({ county, children }: CountyPageWrapperProps) {
  const { addCounty } = useRecentlyViewedCounties()

  // Track county view when component mounts
  useEffect(() => {
    addCounty(county)
  }, [county.id]) // Only re-run if county.id changes

  return (
    <div className="contents" suppressHydrationWarning>
      {children}
    </div>
  )
}
