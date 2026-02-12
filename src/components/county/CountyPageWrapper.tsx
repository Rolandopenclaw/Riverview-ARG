"use client"

import { useEffect } from "react"
import { CountyData } from "@/lib/counties-data"
import { useRecentlyViewedCounties } from "@/hooks/useRecentlyViewedCounties"

interface CountyPageWrapperProps {
  county: CountyData
  children: React.ReactNode
}

/**
 * Feature #177: Smooth scroll navigation
 * Intercepts clicks on anchor links and uses scrollIntoView for smooth scrolling
 */
function setupSmoothScrollNavigation() {
  useEffect(() => {
    // Select all anchor tags with href starting with #
    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLAnchorElement
      const href = target.getAttribute('href')

      // Only process anchor links starting with #
      if (!href || !href.startsWith('#')) {
        return
      }

      // Feature #177: Skip processing for href='#' and href='#eligibility'
      if (href === '#' || href === '#eligibility') {
        return
      }

      // Prevent default jump behavior
      event.preventDefault()

      // Remove the # symbol to get the target element id
      const targetId = href.substring(1)

      // Find the target element
      const targetElement = document.getElementById(targetId)

      if (targetElement) {
        // Use scrollIntoView with smooth behavior
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        })
      } else {
        console.warn(`[Smooth Scroll] Target element not found: ${targetId}`)
      }
    }

    // Add event listener to document for delegated event handling
    document.addEventListener('click', handleAnchorClick)

    // Cleanup: remove event listener on unmount
    return () => {
      document.removeEventListener('click', handleAnchorClick)
    }
  }, [])
}

/**
 * Client-side wrapper for county pages
 * Handles tracking recently viewed counties and smooth scroll navigation
 */
export function CountyPageWrapper({ county, children }: CountyPageWrapperProps) {
  const { addCounty } = useRecentlyViewedCounties()

  // Track county view when component mounts
  useEffect(() => {
    addCounty(county)
  }, [county.id]) // Only re-run if county.id changes

  // Feature #177: Setup smooth scroll navigation
  setupSmoothScrollNavigation()

  return (
    <div className="contents" suppressHydrationWarning>
      {children}
    </div>
  )
}
