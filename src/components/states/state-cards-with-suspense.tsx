"use client"

import { Suspense, useState, useEffect } from "react"
import { StateCard } from "./state-card"
import { StateData } from "@/lib/states-data"
import { StateCardSkeleton } from "./state-card-skeleton"

interface StateCardsWithSuspenseProps {
  initialStates: StateData[]
}

export function StateCardsWithSuspense({ initialStates }: StateCardsWithSuspenseProps) {
  const [states, setStates] = useState<StateData[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate async loading with a minimum delay to show skeleton
    const timer = setTimeout(() => {
      setStates(initialStates)
      setIsLoading(false)
    }, 800) // 800ms delay to demonstrate skeleton

    return () => clearTimeout(timer)
  }, [initialStates])

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {/* Show 8 skeleton cards during loading */}
        {Array.from({ length: Math.min(8, initialStates.length) }).map((_, i) => (
          <StateCardSkeleton key={`skeleton-${i}`} />
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {states.map((state, index) => (
        <StateCard key={state.id} state={state} index={index} />
      ))}
    </div>
  )
}
