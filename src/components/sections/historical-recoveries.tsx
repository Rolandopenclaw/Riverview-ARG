"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { DollarSign, TrendingUp, MapPin } from "lucide-react"
import { cn } from "@/lib/utils"

interface RecoveryData {
  id: number
  state: string
  county: string
  amount: string
  type: "received" | "filing"
  date: string
  anonymous: boolean
}

interface HistoricalRecoveriesProps {
  className?: string
  limit?: number
  autoRotate?: boolean
  rotationInterval?: number // in seconds
}

export function HistoricalRecoveries({
  className = "",
  limit = 10,
  autoRotate = true,
  rotationInterval = 4
}: HistoricalRecoveriesProps) {
  const [recoveries, setRecoveries] = useState<RecoveryData[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Fetch historical recoveries from API
  useEffect(() => {
    async function fetchRecoveries() {
      try {
        setIsLoading(true)
        setError(null)

        const response = await fetch(`/api/recoveries/historical?limit=${limit}`)

        if (!response.ok) {
          throw new Error(`API request failed: ${response.status} ${response.statusText}`)
        }

        const data = await response.json()

        if (data.success && data.data && Array.isArray(data.data)) {
          setRecoveries(data.data)
        } else {
          throw new Error('Invalid response format or empty data')
        }
      } catch (err) {
        console.error('Error fetching historical recoveries:', err)
        const errorMessage = err instanceof Error ? err.message : 'Unknown error'
        setError(errorMessage)
        // Set empty array to prevent crashes
        setRecoveries([])
      } finally {
        setIsLoading(false)
      }
    }

    fetchRecoveries()
  }, [limit])

  // Auto-rotate through recoveries
  useEffect(() => {
    if (!autoRotate || recoveries.length === 0) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % recoveries.length)
    }, rotationInterval * 1000)

    return () => clearInterval(interval)
  }, [autoRotate, recoveries.length, rotationInterval])

  const formatAmount = (amount: string) => {
    const num = parseFloat(amount)
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(num)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }).format(date)
  }

  const getRecoveryIcon = (type: "received" | "filing") => {
    switch (type) {
      case "received":
        return <DollarSign className="h-5 w-5 text-green-600" aria-hidden="true" />
      case "filing":
        return <TrendingUp className="h-5 w-5 text-blue-600" aria-hidden="true" />
    }
  }

  const getRecoveryLabel = (type: "received" | "filing") => {
    switch (type) {
      case "received":
        return "Recovered"
      case "filing":
        return "Filing"
    }
  }

  // Loading state
  if (isLoading) {
    return (
      <section
        className={cn(
          "bg-gradient-to-r from-navy-900 to-navy-800 border-y border-yellow-400 py-6",
          className
        )}
        aria-labelledby="historical-recoveries-heading"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex items-center justify-center">
            <div className="animate-pulse text-yellow-400">
              Loading recent recoveries...
            </div>
          </div>
        </div>
      </section>
    )
  }

  // Error state - show minimal visible section
  if (error) {
    return (
      <section
        className={cn(
          "bg-gradient-to-r from-navy-900 to-navy-800 border-y border-yellow-400 py-6",
          className
        )}
        aria-labelledby="historical-recoveries-heading"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex items-center justify-center text-yellow-100">
            <span className="text-sm">
              💰 Recent recovery data temporarily unavailable. Contact us to check your eligibility!
            </span>
          </div>
        </div>
      </section>
    )
  }

  // No data state - show minimal visible section instead of null
  if (recoveries.length === 0 && !isLoading) {
    return (
      <section
        className={cn(
          "bg-gradient-to-r from-navy-900 to-navy-800 border-y border-yellow-400 py-6",
          className
        )}
        aria-labelledby="historical-recoveries-heading"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex items-center justify-center text-yellow-100">
            <span className="text-sm">
              💰 We've helped thousands recover surplus funds nationwide. Contact us to check your eligibility!
            </span>
          </div>
        </div>
      </section>
    )
  }

  const currentRecovery = recoveries[currentIndex]

  return (
    <section
      className={cn(
        "bg-gradient-to-r from-navy-900 to-navy-800 border-y border-yellow-400 py-6",
        className
      )}
      aria-labelledby="historical-recoveries-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center gap-2 mb-4">
          <DollarSign className="h-6 w-6 text-yellow-400" aria-hidden="true" />
          <h2
            id="historical-recoveries-heading"
            className="text-xl font-bold text-white"
          >
            Recent Surplus Funds Recoveries
          </h2>
        </div>

        {/* Recovery Display */}
        <div className="relative min-h-[120px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              {/* Recovery Icon and Type */}
              <div className="flex items-center justify-center gap-2 mb-3">
                {getRecoveryIcon(currentRecovery.type)}
                <span className="text-sm font-semibold text-yellow-400 uppercase tracking-wide">
                  {getRecoveryLabel(currentRecovery.type)}
                </span>
              </div>

              {/* Recovery Amount */}
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                {formatAmount(currentRecovery.amount)}
              </div>

              {/* Recovery Location */}
              <div className="flex items-center justify-center gap-2 text-gray-300">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span className="text-lg">
                  {currentRecovery.county} County, {currentRecovery.state}
                </span>
              </div>

              {/* Recovery Date */}
              <div className="text-sm text-gray-400 mt-2">
                {formatDate(currentRecovery.date)}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Dots */}
        {recoveries.length > 1 && (
          <div className="flex items-center justify-center gap-2 mt-4">
            {recoveries.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  index === currentIndex
                    ? "w-8 bg-yellow-400"
                    : "w-2 bg-gray-600 hover:bg-gray-500"
                )}
                aria-label={`Show recovery ${index + 1} of ${recoveries.length}`}
                aria-current={index === currentIndex ? "true" : undefined}
              />
            ))}
          </div>
        )}

        {/* Total Count */}
        <div className="text-center mt-4">
          <p className="text-sm text-gray-400">
            Showing {currentIndex + 1} of {recoveries.length} recent recoveries
          </p>
        </div>
      </div>
    </section>
  )
}
