import { CountyData } from "@/lib/counties-data"
import { CountyPageWrapper } from "./CountyPageWrapper"
import { CountySidebar } from "./CountySidebar"
import { ReactNode, Suspense } from "react"
import { Skeleton } from "@/components/ui/skeleton"
import TwoColumnLayout from "@/components/layout/TwoColumnLayout"

interface CountyPageWithSidebarProps {
  county: CountyData
  children: ReactNode
}

/**
 * Loading skeleton for sidebar to prevent CLS
 */
function SidebarSkeleton() {
  return (
    <div className="space-y-6" aria-hidden="true">
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg p-6">
        <div className="h-6 bg-blue-400 rounded mb-4 w-3/4" />
        <div className="space-y-2">
          <div className="h-4 bg-blue-300 rounded w-full" />
          <div className="h-4 bg-blue-300 rounded w-5/6" />
        </div>
        <div className="mt-6 space-y-3">
          <div className="h-10 bg-blue-400 rounded" />
          <div className="h-10 bg-blue-300 rounded" />
        </div>
      </div>
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <div className="h-5 bg-gray-200 rounded mb-4 w-1/2" />
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-start space-x-3">
              <div className="h-5 w-5 bg-gray-200 rounded flex-shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-200 rounded w-3/4" />
                <div className="h-3 bg-gray-100 rounded w-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/**
 * Server component wrapper that adds sidebar layout to county pages
 * CountyPageWrapper handles client-side tracking
 *
 * Uses the reusable TwoColumnLayout component for consistent 85/15 split
 *
 * Performance optimizations:
 * - Lazy loading sidebar with Suspense to prioritize main content
 * - Skeleton loading state to prevent CLS (Cumulative Layout Shift)
 * - Proper aspect ratio preservation
 */
export function CountyPageWithSidebar({ county, children }: CountyPageWithSidebarProps) {
  // Sidebar content with lazy loading
  const sidebarContent = (
    <Suspense fallback={<SidebarSkeleton />}>
      <CountySidebar county={county} />
    </Suspense>
  )

  // Main content with width constraints (padding handled by TwoColumnLayout)
  const mainContent = (
    <div className="mx-auto max-w-5xl xl:max-w-6xl">
      {children}
    </div>
  )

  return (
    <CountyPageWrapper county={county}>
      <TwoColumnLayout
        mainContent={mainContent}
        sidebar={sidebarContent}
      />
    </CountyPageWrapper>
  )
}
