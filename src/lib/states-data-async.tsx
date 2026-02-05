"use client"

import React, { Suspense } from "react"
import { statesData, StateData } from "./states-data"

/**
 * Simulates async data loading with a minimum delay
 * This ensures the skeleton is visible for testing purposes
 */
async function loadStatesData(minDelay: number = 800): Promise<StateData[]> {
  const startTime = Date.now()

  // Simulate async operation
  return new Promise((resolve) => {
    setTimeout(() => {
      const elapsed = Date.now() - startTime
      const remainingDelay = Math.max(0, minDelay - elapsed)

      setTimeout(() => {
        resolve(statesData)
      }, remainingDelay)
    }, 0)
  })
}

/**
 * Server Component that loads states data asynchronously
 * This triggers React Suspense while loading
 */
export async function StatesDataLoader({
  children,
}: {
  children: (data: StateData[]) => React.ReactNode
}) {
  const data = await loadStatesData()

  return <>{children(data)}</>
}

/**
 * Wrapper component that provides Suspense boundary for state cards
 */
export function StateCardsGrid({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <Suspense
      fallback={
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {/* Show 8 skeleton cards */}
          {Array.from({ length: 8 }).map((_, i) => (
            <StateCardSkeleton key={i} />
          ))}
        </div>
      }
    >
      {children}
    </Suspense>
  )
}

// Import the skeleton component for the fallback
function StateCardSkeleton() {
  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
      {/* Gradient Background Header Skeleton with Shimmer */}
      <div className="h-32 shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] relative">
        <div className="absolute bottom-4 left-4 right-4">
          <div className="h-7 bg-gray-300 rounded w-32 mb-2 shimmer bg-gradient-to-r from-gray-300 via-gray-200 to-gray-300 bg-[length:200%_100%]" />
          <div className="h-4 bg-gray-300 rounded w-16 shimmer bg-gradient-to-r from-gray-300 via-gray-200 to-gray-300 bg-[length:200%_100%]" />
        </div>
      </div>

      {/* Content Skeleton */}
      <div className="p-5">
        {/* Description Skeleton */}
        <div className="space-y-2 mb-4">
          <div className="h-4 rounded w-full shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]" />
          <div className="h-4 rounded w-3/4 shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]" />
        </div>

        {/* Stats Skeleton */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]" />
            <div className="flex-1">
              <div className="h-4 rounded w-16 mb-1 shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]" />
              <div className="h-3 rounded w-20 shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]" />
            <div className="flex-1">
              <div className="h-4 rounded w-16 mb-1 shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]" />
              <div className="h-3 rounded w-20 shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]" />
            </div>
          </div>
        </div>

        {/* Top Counties Skeleton */}
        <div className="mb-4">
          <div className="h-3 rounded w-20 mb-2 shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]" />
          <div className="h-3 rounded w-full shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]" />
        </div>

        {/* CTA Skeleton */}
        <div className="flex items-center justify-between">
          <div className="h-4 rounded w-28 shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]" />
          <div className="h-4 w-4 rounded shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]" />
        </div>
      </div>
    </div>
  )
}
