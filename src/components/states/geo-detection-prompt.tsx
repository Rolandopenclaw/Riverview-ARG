"use client"

import { useState, useEffect } from "react"
import { MapPin, Search, X, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { statesData, getStateById } from "@/lib/states-data"

const STORAGE_KEY = "geo-detection-dismissed"
const STORAGE_KEY_STATE = "geo-detected-state"
const STORAGE_KEY_ATTEMPTED = "geo-detection-attempted"

// Safe localStorage access with SSR check
const getStorage = (key: string) => {
  if (typeof window === "undefined") return null
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

const setStorage = (key: string, value: string) => {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(key, value)
  } catch (e) {
    // Silently fail if localStorage is not available
    console.warn("Failed to save to localStorage:", e)
  }
}

interface GeoDetectionPromptProps {
  onStateSelect?: (stateId: string) => void
  onBrowseAll?: () => void
  onSearch?: () => void
}

const STATE_COORDINATES: Record<string, [number, number]> = {
  florida: [27.7663, -81.5461],
  texas: [31.0, -99.0],
  georgia: [32.1576, -82.9077],
  alabama: [32.8067, -86.7911],
  "north-carolina": [35.7822, -80.7938],
  tennessee: [36.1672, -86.7784],
  california: [36.7783, -119.4179],
  colorado: [39.0598, -105.3111],
  louisiana: [30.9843, -91.9623],
  virginia: [37.7693, -78.1699],
  "south-carolina": [33.8361, -81.1637],
  ohio: [40.4173, -82.9071],
}

// Calculate distance between two coordinates (Haversine formula)
function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 3959 // Earth's radius in miles
  const dLat = (lat2 - lat1) * (Math.PI / 180)
  const dLon = (lon2 - lon1) * (Math.PI / 180)
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

// Find nearest state based on coordinates
function findNearestState(lat: number, lon: string): string | null {
  const lonNum = parseFloat(lon)
  if (isNaN(lonNum)) return null

  let nearestState: string | null = null
  let minDistance = Infinity

  for (const [stateId, coords] of Object.entries(STATE_COORDINATES)) {
    const distance = calculateDistance(lat, lonNum, coords[0], coords[1])
    if (distance < minDistance) {
      minDistance = distance
      nearestState = stateId
    }
  }

  // Only suggest if within reasonable distance (200 miles)
  return minDistance < 200 ? nearestState : null
}

export function GeoDetectionPrompt({
  onStateSelect,
  onBrowseAll,
  onSearch,
}: GeoDetectionPromptProps) {
  const [status, setStatus] = useState<
    "idle" | "detecting" | "found" | "denied" | "error" | "dismissed"
  >("idle")
  const [detectedState, setDetectedState] = useState<typeof statesData[0] | null>(
    null
  )
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // Check if user previously dismissed or already has a state
    const dismissed = getStorage(STORAGE_KEY)
    if (dismissed === "true") {
      setStatus("dismissed")
      return
    }

    // Check if we already attempted geo-detection before (failed/denied/timeout)
    const attempted = getStorage(STORAGE_KEY_ATTEMPTED)
    if (attempted === "true") {
      setStatus("dismissed")
      return
    }

    // Check if we already detected a state before
    const savedStateId = getStorage(STORAGE_KEY_STATE)
    if (savedStateId) {
      const state = getStateById(savedStateId)
      if (state) {
        setDetectedState(state)
        setStatus("found")
        return
      }
    }

    // Auto-start detection on mount
    detectLocation()
  }, [])

  const detectLocation = () => {
    setStatus("detecting")
    setError(null)

    // Mark that we've attempted geo-detection
    setStorage(STORAGE_KEY_ATTEMPTED, "true")

    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser")
      setStatus("error")
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords
        const nearestStateId = findNearestState(
          latitude,
          longitude.toString()
        )

        if (nearestStateId) {
          const state = getStateById(nearestStateId)
          if (state) {
            setDetectedState(state)
            setStatus("found")
            // Save the detected state
            setStorage(STORAGE_KEY_STATE, nearestStateId)
            // Clear the attempted flag since we succeeded
            setStorage(STORAGE_KEY_ATTEMPTED, "false")
          } else {
            setStatus("error")
            setError("Could not match your location to our service areas")
          }
        } else {
          setStatus("error")
          setError("We couldn't find a service area near you")
        }
      },
      (error) => {
        console.error("Geolocation error:", error)
        if (error.code === error.PERMISSION_DENIED) {
          setStatus("denied")
        } else {
          setStatus("error")
          setError(
            error.code === error.TIMEOUT
              ? "Location request timed out"
              : "Could not determine your location"
          )
        }
      },
      {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 300000, // 5 minutes cache
      }
    )
  }

  const handleStateClick = () => {
    if (detectedState && onStateSelect) {
      onStateSelect(detectedState.id)
    }
  }

  const handleDismiss = () => {
    setStorage(STORAGE_KEY, "true")
    setStatus("dismissed")
  }

  const handleRetry = () => {
    detectLocation()
  }

  const handleBrowseAll = () => {
    setStorage(STORAGE_KEY, "true")
    if (onBrowseAll) {
      onBrowseAll()
    }
    setStatus("dismissed")
  }

  const handleSearchClick = () => {
    setStorage(STORAGE_KEY, "true")
    if (onSearch) {
      onSearch()
    }
    setStatus("dismissed")
  }

  // Don't render if dismissed or idle
  if (status === "dismissed" || status === "idle") {
    return null
  }

  return (
    <div
      className="mb-8 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6 relative fade-in"
      role="region"
      aria-label="Location detection"
    >
      {/* Close button */}
      <button
        onClick={handleDismiss}
        className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors p-1"
        aria-label="Close location detection"
      >
        <X className="h-5 w-5" />
      </button>

      {/* Detecting state */}
      {status === "detecting" && (
        <div className="flex items-center gap-4">
          <div className="flex-shrink-0">
            <Loader2 className="h-8 w-8 text-blue-600 animate-spin" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">
              Detecting your location...
            </h3>
            <p className="text-sm text-gray-600">
              Please allow location access to help us find your state
            </p>
          </div>
        </div>
      )}

      {/* Found state */}
      {status === "found" && detectedState && (
        <div className="flex items-center gap-4">
          <div className="flex-shrink-0">
            <MapPin className="h-8 w-8 text-green-600" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">
              We found you! Are you in {detectedState.name}?
            </h3>
            <p className="text-sm text-gray-600">
              Select your state below or browse all states
            </p>
          </div>
          <div className="flex gap-2 flex-shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={handleBrowseAll}
              aria-label="Browse all states"
            >
              Browse All
            </Button>
            <Button
              size="sm"
              onClick={handleStateClick}
              aria-label={`Select ${detectedState.name}`}
            >
              {detectedState.abbreviation}
            </Button>
          </div>
        </div>
      )}

      {/* Permission denied */}
      {status === "denied" && (
        <div className="flex items-center gap-4">
          <div className="flex-shrink-0">
            <Search className="h-8 w-8 text-amber-600" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">
              No location access
            </h3>
            <p className="text-sm text-gray-600">
              Use the search box below to find your state, or browse all states
            </p>
          </div>
          <div className="flex gap-2 flex-shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={handleBrowseAll}
              aria-label="Browse all states"
            >
              Browse All
            </Button>
            <Button
              size="sm"
              onClick={handleSearchClick}
              aria-label="Go to search"
            >
              Search States
            </Button>
          </div>
        </div>
      )}

      {/* Error state */}
      {status === "error" && (
        <div className="flex items-center gap-4">
          <div className="flex-shrink-0">
            <MapPin className="h-8 w-8 text-red-600" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">
              {error || "Location detection failed"}
            </h3>
            <p className="text-sm text-gray-600">
              You can use the search box below to find your state
            </p>
          </div>
          <div className="flex gap-2 flex-shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={handleRetry}
              aria-label="Retry location detection"
            >
              Retry
            </Button>
            <Button
              size="sm"
              onClick={handleBrowseAll}
              aria-label="Browse all states"
            >
              Browse All
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
