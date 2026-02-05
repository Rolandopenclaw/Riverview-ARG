"use client"

import { useState, useEffect, useRef } from "react"
import { DollarSign, MapPin, Clock, TrendingUp } from "lucide-react"
import { cn } from "@/lib/utils"

interface Activity {
  id: string
  name: string
  county: string
  state: string
  amount: number
  timeAgo: string
  type: "recovery" | "claim" | "approval"
}

// Mock activity data - simulating real-time activities
const mockActivities: Activity[] = [
  {
    id: "1",
    name: "James M.",
    county: "Miami-Dade",
    state: "FL",
    amount: 12450,
    timeAgo: "2 minutes ago",
    type: "recovery"
  },
  {
    id: "2",
    name: "Sarah L.",
    county: "Orange",
    state: "FL",
    amount: 8750,
    timeAgo: "5 minutes ago",
    type: "claim"
  },
  {
    id: "3",
    name: "Robert K.",
    county: "Hillsborough",
    state: "FL",
    amount: 15900,
    timeAgo: "8 minutes ago",
    type: "recovery"
  },
  {
    id: "4",
    name: "Maria G.",
    county: "Broward",
    state: "FL",
    amount: 6200,
    timeAgo: "12 minutes ago",
    type: "approval"
  },
  {
    id: "5",
    name: "David H.",
    county: "Palm Beach",
    state: "FL",
    amount: 21100,
    timeAgo: "15 minutes ago",
    type: "recovery"
  },
  {
    id: "6",
    name: "Jennifer S.",
    county: "Duval",
    state: "FL",
    amount: 9800,
    timeAgo: "18 minutes ago",
    type: "claim"
  },
  {
    id: "7",
    name: "Michael T.",
    county: "Pinellas",
    state: "FL",
    amount: 14500,
    timeAgo: "22 minutes ago",
    type: "recovery"
  },
  {
    id: "8",
    name: "Lisa P.",
    county: "Lee",
    state: "FL",
    amount: 7300,
    timeAgo: "25 minutes ago",
    type: "approval"
  },
  {
    id: "9",
    name: "William C.",
    county: "Polk",
    state: "FL",
    amount: 11200,
    timeAgo: "30 minutes ago",
    type: "recovery"
  },
  {
    id: "10",
    name: "Amanda R.",
    county: "Seminole",
    state: "FL",
    amount: 8900,
    timeAgo: "35 minutes ago",
    type: "claim"
  }
]

interface ActivityFeedProps {
  className?: string
}

export function ActivityFeed({ className = "" }: ActivityFeedProps) {
  const [activities, setActivities] = useState<Activity[]>(mockActivities)
  const [visibleItems, setVisibleItems] = useState<Set<string>>(new Set())
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [isPaused, setIsPaused] = useState(false)

  // Animate items appearing one by one
  useEffect(() => {
    const timer = setTimeout(() => {
      mockActivities.forEach((activity, index) => {
        setTimeout(() => {
          setVisibleItems(prev => new Set([...prev, activity.id]))
        }, index * 100) // Stagger animations by 100ms
      })
    }, 300)

    return () => clearTimeout(timer)
  }, [])

  // Simulate new activities appearing every 8-12 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isPaused) {
        // Create a new random activity
        const names = ["John", "Jane", "Robert", "Maria", "David", "Sarah", "Michael", "Lisa"]
        const counties = ["Miami-Dade", "Broward", "Palm Beach", "Hillsborough", "Orange", "Duval", "Pinellas", "Lee"]
        const types: ("recovery" | "claim" | "approval")[] = ["recovery", "claim", "approval"]

        const newActivity: Activity = {
          id: Date.now().toString(),
          name: `${names[Math.floor(Math.random() * names.length)]} ${String.fromCharCode(65 + Math.floor(Math.random() * 26))}.`,
          county: counties[Math.floor(Math.random() * counties.length)],
          state: "FL",
          amount: Math.floor(Math.random() * 15000) + 5000,
          timeAgo: "Just now",
          type: types[Math.floor(Math.random() * types.length)]
        }

        setActivities(prev => {
          const updated = [newActivity, ...prev].slice(0, 15) // Keep only 15 most recent
          setVisibleItems(prevVisible => new Set([...prevVisible, newActivity.id]))
          return updated
        })

        // Auto-scroll to top when new item appears
        if (scrollContainerRef.current) {
          scrollContainerRef.current.scrollTop = 0
        }
      }
    }, 10000) // Add new activity every 10 seconds

    return () => clearInterval(interval)
  }, [isPaused])

  const getActivityIcon = (type: Activity["type"]) => {
    switch (type) {
      case "recovery":
        return <DollarSign className="h-4 w-4 text-green-600" aria-hidden="true" />
      case "claim":
        return <TrendingUp className="h-4 w-4 text-blue-600" aria-hidden="true" />
      case "approval":
        return <Clock className="h-4 w-4 text-purple-600" aria-hidden="true" />
    }
  }

  const getActivityLabel = (type: Activity["type"]) => {
    switch (type) {
      case "recovery":
        return "Funds Recovered"
      case "claim":
        return "Claim Filed"
      case "approval":
        return "Approved"
    }
  }

  return (
    <section
      className={cn("bg-gradient-to-r from-green-50 to-emerald-50 border-y border-green-200 py-6", className)}
      aria-labelledby="activity-feed-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-green-600" aria-hidden="true" />
            <h2 id="activity-feed-heading" className="text-lg font-semibold text-gray-900">
              Recent Activity
            </h2>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="sr-only">Live feed</span>
            <span aria-hidden="true">Live</span>
          </div>
        </div>

        {/* Activity Feed */}
        <div className="relative">
          {/* Mobile: Horizontal scroll */}
          <div className="sm:hidden">
            <div
              ref={scrollContainerRef}
              className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-hide"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              role="list"
              aria-label="Recent activities"
            >
              {activities.map((activity) => (
                <div
                  key={activity.id}
                  className={cn(
                    "flex-none w-[280px] snap-center bg-white rounded-lg border border-green-100 p-3 shadow-sm transition-all duration-300 hover:shadow-md",
                    visibleItems.has(activity.id)
                      ? "opacity-100 translate-x-0"
                      : "opacity-0 -translate-x-4"
                  )}
                  role="listitem"
                  aria-live="polite"
                >
                  <div className="flex items-start gap-2">
                    <div className="flex-shrink-0 mt-0.5">
                      {getActivityIcon(activity.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {activity.name}
                      </p>
                      <p className="text-xs text-gray-600 flex items-center gap-1 mt-0.5">
                        <MapPin className="h-3 w-3" aria-hidden="true" />
                        {activity.county} County
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-sm font-bold text-green-700">
                          ${activity.amount.toLocaleString()}
                        </span>
                        <span className="text-xs text-gray-500 flex items-center gap-1">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          {activity.timeAgo}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        {getActivityLabel(activity.type)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {/* Scroll hint */}
            <div className="flex justify-center mt-3">
              <div className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="h-1 rounded-full bg-green-200"
                    style={{
                      width: i === 0 ? '20px' : '6px',
                      backgroundColor: i === 0 ? '#22c55e' : '#bbf7d0'
                    }}
                    aria-hidden="true"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Desktop: Vertical scrolling list */}
          <div className="hidden sm:block">
            <div
              ref={scrollContainerRef}
              className="max-h-48 overflow-y-auto scrollbar-hide pr-2"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              role="list"
              aria-label="Recent activities"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                {activities.map((activity) => (
                  <div
                    key={activity.id}
                    className={cn(
                      "bg-white rounded-lg border border-green-100 p-4 shadow-sm transition-all duration-300 hover:shadow-md",
                      visibleItems.has(activity.id)
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 -translate-y-2"
                    )}
                    role="listitem"
                    aria-live="polite"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 mt-1">
                        {getActivityIcon(activity.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <p className="text-sm font-semibold text-gray-900">
                              {activity.name}
                            </p>
                            <p className="text-sm text-gray-600 flex items-center gap-1 mt-0.5">
                              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                              {activity.county} County, {activity.state}
                            </p>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <p className="text-lg font-bold text-green-700">
                              ${activity.amount.toLocaleString()}
                            </p>
                            <p className="text-xs text-gray-500 flex items-center gap-1 justify-end mt-0.5">
                              <Clock className="h-3 w-3" aria-hidden="true" />
                              {activity.timeAgo}
                            </p>
                          </div>
                        </div>
                        <div className="mt-2 pt-2 border-t border-gray-100">
                          <span className="text-xs font-medium text-gray-700 bg-gray-50 px-2 py-1 rounded">
                            {getActivityLabel(activity.type)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <p className="text-xs text-gray-600 mt-3 text-center">
          Real-time updates from surplus recovery activities across Florida
        </p>
      </div>
    </section>
  )
}
