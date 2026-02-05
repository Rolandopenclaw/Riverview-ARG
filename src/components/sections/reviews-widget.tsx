"use client"

import { Star, ExternalLink } from "lucide-react"
import { useState, useEffect } from "react"

interface ReviewsWidgetProps {
  platform?: "trustpilot" | "google" | "both"
  className?: string
}

interface ReviewStats {
  rating: number
  totalReviews: number
  platform: "Trustpilot" | "Google"
}

// Mock data - replace with actual API data when accounts are set up
const mockReviewStats: ReviewStats[] = [
  {
    rating: 4.8,
    totalReviews: 1247,
    platform: "Trustpilot"
  },
  {
    rating: 4.9,
    totalReviews: 892,
    platform: "Google"
  }
]

export function ReviewsWidget({ platform = "both", className = "" }: ReviewsWidgetProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [stats, setStats] = useState<typeof mockReviewStats>([])

  useEffect(() => {
    // Simulate loading widget data
    const timer = setTimeout(() => {
      setStats(mockReviewStats)
      setIsVisible(true)
    }, 300)

    return () => clearTimeout(timer)
  }, [])

  const displayStats = stats.filter(stat => {
    if (platform === "both") return true
    return stat.platform.toLowerCase() === platform
  })

  const averageRating = displayStats.length > 0
    ? displayStats.reduce((sum, stat) => sum + stat.rating, 0) / displayStats.length
    : 0

  const totalReviews = displayStats.reduce((sum, stat) => sum + stat.totalReviews, 0)

  return (
    <section
      className={`py-8 bg-gradient-to-r from-blue-50 to-indigo-50 ${className}`}
      aria-labelledby="reviews-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12">
          {/* Overall Rating Display */}
          <div className="text-center">
            <h2 id="reviews-heading" className="sr-only">
              Customer Reviews
            </h2>
            <div className="flex items-center justify-center gap-2 mb-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-6 w-6 ${
                      i < Math.round(averageRating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "fill-gray-300 text-gray-300"
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="text-2xl font-bold text-gray-900">
                {averageRating.toFixed(1)}
              </span>
            </div>
            <p className="text-sm text-gray-600">
              Based on {totalReviews.toLocaleString()} reviews
            </p>
          </div>

          {/* Platform Ratings */}
          <div className="flex flex-col sm:flex-row gap-4">
            {displayStats.map((stat) => (
              <PlatformRatingCard
                key={stat.platform}
                platform={stat.platform}
                rating={stat.rating}
                totalReviews={stat.totalReviews}
                isVisible={isVisible}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

interface PlatformRatingCardProps {
  platform: "Trustpilot" | "Google"
  rating: number
  totalReviews: number
  isVisible: boolean
}

function PlatformRatingCard({ platform, rating, totalReviews, isVisible }: PlatformRatingCardProps) {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    if (isVisible) {
      setIsLoaded(true)
    }
  }, [isVisible])

  const platformColors = {
    Trustpilot: {
      bg: "bg-white",
      border: "border-green-200",
      star: "fill-green-500 text-green-500",
      text: "text-gray-900"
    },
    Google: {
      bg: "bg-white",
      border: "border-blue-200",
      star: "fill-blue-500 text-blue-500",
      text: "text-gray-900"
    }
  }

  const colors = platformColors[platform]
  const reviewUrl = platform === "Trustpilot"
    ? "https://www.trustpilot.com" // Replace with actual Trustpilot URL
    : "https://search.google.com/local/writereview" // Replace with actual Google Reviews URL

  return (
    <a
      href={reviewUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-3 ${colors.bg} ${colors.border} border-2 rounded-xl px-5 py-3 transition-all duration-150 ease-out hover:shadow-xl hover:-translate-y-1 ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
      aria-label={`Read ${totalReviews} reviews on ${platform}`}
    >
      {/* Platform Logo/Icon */}
      <div className="flex-shrink-0">
        {platform === "Trustpilot" ? (
          <svg
            className="h-8 w-8"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <rect
              width="24"
              height="24"
              rx="2"
              className={`fill-current ${colors.star.replace('fill-', 'text-')}`}
            />
            <path
              d="M7 9l2 4 2-4m3 0h2"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : (
          <svg
            className="h-8 w-8"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              fill="#4285F4"
            />
            <path
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              fill="#34A853"
            />
            <path
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              fill="#FBBC05"
            />
            <path
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              fill="#EA4335"
            />
          </svg>
        )}
      </div>

      {/* Rating Info */}
      <div className="text-left">
        <div className="flex items-center gap-1">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < Math.round(rating)
                    ? colors.star
                    : "fill-gray-300 text-gray-300"
                }`}
                aria-hidden="true"
              />
            ))}
          </div>
          <span className="font-bold text-gray-900">{rating}</span>
        </div>
        <p className="text-xs text-gray-600 mt-0.5">
          {totalReviews.toLocaleString()} reviews
        </p>
      </div>

      {/* External Link Indicator */}
      <ExternalLink className="h-4 w-4 text-gray-400 flex-shrink-0" aria-hidden="true" />
    </a>
  )
}
