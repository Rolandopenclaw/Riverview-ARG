"use client"

import Link from "next/link"
import { History, X, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useRecentlyViewedCounties, RecentlyViewedCounty } from "@/hooks/useRecentlyViewedCounties"

interface RecentlyViewedCountiesProps {
  currentCountyId?: string // Optional: exclude current county from list
}

export function RecentlyViewedCounties({ currentCountyId }: RecentlyViewedCountiesProps) {
  const { recentCounties, clearHistory, isLoaded } = useRecentlyViewedCounties()

  // Filter out current county if provided
  const displayCounties = currentCountyId
    ? recentCounties.filter(c => c.id !== currentCountyId)
    : recentCounties

  // Don't render anything if no counties or not loaded yet
  if (!isLoaded || displayCounties.length === 0) {
    return null
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wide flex items-center">
          <History className="h-4 w-4 mr-2 text-blue-600" />
          Recently Viewed
        </h4>
        <Button
          variant="ghost"
          size="sm"
          onClick={clearHistory}
          className="h-7 px-2 text-xs text-gray-500 hover:text-gray-700"
          aria-label="Clear recently viewed history"
        >
          <X className="h-3 w-3 mr-1" />
          Clear
        </Button>
      </div>

      <div className="space-y-2">
        {displayCounties.map((county) => (
          <RecentlyViewedItem key={county.id} county={county} />
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100">
        <Link
          href="/counties"
          className="text-xs text-blue-600 hover:text-blue-800 font-medium flex items-center"
        >
          <MapPin className="h-3 w-3 mr-1" />
          Browse All Counties →
        </Link>
      </div>
    </div>
  )
}

interface RecentlyViewedItemProps {
  county: RecentlyViewedCounty
}

function RecentlyViewedItem({ county }: RecentlyViewedItemProps) {
  return (
    <Link
      href={`/counties/${county.slug}`}
      className="group flex items-center text-sm text-gray-700 hover:text-blue-600 transition-colors p-2 rounded hover:bg-blue-50"
    >
      <div className="flex-1 min-w-0">
        <div className="font-medium truncate">{county.name}</div>
        <div className="text-xs text-gray-500">{county.stateCode}</div>
      </div>
      <div className="flex-shrink-0 text-gray-400 group-hover:text-blue-600">
        <MapPin className="h-3 w-3" />
      </div>
    </Link>
  )
}
