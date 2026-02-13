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

  // Pause rotation on hover
  const [isPaused, setIsPaused] = useState(false)

  // Auto-rotate through recoveries
  useEffect(() => {
    if (!autoRotate || recoveries.length === 0 || isPaused) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % recoveries.length)
    }, rotationInterval * 1000)

    return () => clearInterval(interval)
  }, [autoRotate, recoveries.length, rotationInterval, isPaused])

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
          "bg-white border-y border-gray-200 py-12 sm:py-16",
          className
        )}
        aria-labelledby="historical-recoveries-heading"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex items-center justify-center">
            <div className="animate-pulse text-[#001A33]">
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
          "bg-white border-y border-gray-200 py-12 sm:py-16",
          className
        )}
        aria-labelledby="historical-recoveries-heading"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex items-center justify-center text-gray-600">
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
          "bg-white border-y border-gray-200 py-12 sm:py-16",
          className
        )}
        aria-labelledby="historical-recoveries-heading"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex items-center justify-center text-gray-600">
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
        "bg-white border-y border-gray-200 py-12 sm:py-16",
        className
      )}
      aria-labelledby="historical-recoveries-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h2
            id="historical-recoveries-heading"
            className="text-3xl sm:text-4xl font-bold text-[#001A33]"
          >
            Recent Surplus Funds Recoveries
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Real recoveries from real people across the nation. See how we've helped reclaim surplus funds.
          </p>
        </div>

        {/* Recovery Display - Navy Card with Yellow Accent */}
        <div
          className="relative min-h-[200px] sm:min-h-[240px] flex items-center justify-center"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -30, scale: 0.95 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="w-full max-w-2xl mx-auto"
            >
              {/* Navy Card Container */}
              <div className="bg-[#001A33] rounded-xl sm:rounded-2xl shadow-xl p-6 sm:p-8 border-2 border-[#F8FF00]">
                {/* Recovery Icon and Type */}
                <div className="flex items-center justify-center gap-2 mb-4">
                  {getRecoveryIcon(currentRecovery.type)}
                  <span className="text-sm font-semibold text-[#F8FF00] uppercase tracking-wide">
                    {getRecoveryLabel(currentRecovery.type)}
                  </span>
                </div>

                {/* Recovery Amount */}
                <div className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-3 text-center">
                  {formatAmount(currentRecovery.amount)}
                </div>

                {/* Recovery Location */}
                <div className="flex items-center justify-center gap-2 text-gray-300 mb-2">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                  <span className="text-lg sm:text-xl">
                    {currentRecovery.county} County, {currentRecovery.state}
                  </span>
                </div>

                {/* Recovery Date */}
                <div className="text-sm text-gray-400 text-center">
                  {formatDate(currentRecovery.date)}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Dots */}
        {recoveries.length > 1 && (
          <div className="flex items-center justify-center gap-3 mt-8">
            {recoveries.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={cn(
                  "h-2.5 rounded-full transition-all duration-300",
                  index === currentIndex
                    ? "w-10 bg-[#001A33]"
                    : "w-2.5 bg-gray-400 hover:bg-gray-500"
                )}
                aria-label={`Show recovery ${index + 1} of ${recoveries.length}`}
                aria-current={index === currentIndex ? "true" : undefined}
              />
            ))}
          </div>
        )}

        {/* Total Count */}
        <div className="text-center mt-4">
          <p className="text-sm text-gray-600">
            Showing {currentIndex + 1} of {recoveries.length} recent recoveries
          </p>
        </div>
      </div>
    </section>
  )
}
