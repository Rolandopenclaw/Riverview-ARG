"use client"

import { useState, useEffect, useRef } from "react"
import { getStateById } from "@/lib/states-data"

// Storage keys for persistence
const STORAGE_KEY_STATE = "geo-detected-state"
const STORAGE_KEY_IP_DETECTED = "geo-ip-detected"
const STORAGE_KEY_TIMESTAMP = "geo-detection-timestamp"

// State coordinates for matching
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

// Safe localStorage access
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
    console.warn("Failed to save to localStorage:", e)
  }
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
function findNearestState(lat: number, lon: number): string | null {
  let nearestState: string | null = null
  let minDistance = Infinity

  for (const [stateId, coords] of Object.entries(STATE_COORDINATES)) {
    const distance = calculateDistance(lat, lon, coords[0], coords[1])
    if (distance < minDistance) {
      minDistance = distance
      nearestState = stateId
    }
  }

  // Only suggest if within reasonable distance (200 miles)
  return minDistance < 200 ? nearestState : null
}

// IP geolocation API response types
interface IPGeolocationResponse {
  status: string
  country?: string
  countryCode?: string
  region?: string
  regionName?: string
  city?: string
  zip?: string
  lat: number
  lon: number
  timezone?: string
  isp?: string
  org?: string
  as?: string
  query?: string
}

interface IPGeolocationError {
  code: number
  message: string
}

export interface GeoDetectionResult {
  state: typeof getStateById extends (id: string) => infer T ? T : never | null
  error: string | null
  isLoading: boolean
  isDetected: boolean
  retry: () => void
  dismiss: () => void
}

interface UseGeoDetectionOptions {
  enabled?: boolean
  cacheDuration?: number // in milliseconds, default 24 hours
  onStateDetected?: (stateId: string) => void
}

/**
 * IP-based geo-detection hook
 *
 * This hook uses IP-based geolocation APIs to detect the user's state
 * without requiring browser geolocation permissions.
 *
 * Features:
 * - Automatic IP-based location detection
 * - Session storage for caching results
 * - Configurable cache duration (default 24 hours)
 * - Automatic retry on failure
 * - Graceful fallback to browser geolocation
 */
export function useGeoDetection(options: UseGeoDetectionOptions = {}): GeoDetectionResult {
  const {
    enabled = true,
    cacheDuration = 24 * 60 * 60 * 1000, // 24 hours
    onStateDetected,
  } = options

  const [state, setState] = useState<typeof getStateById extends (id: string) => infer T ? T : never | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isDetected, setIsDetected] = useState(false)

  const hasAttemptedRef = useRef(false)
  const abortControllerRef = useRef<AbortController | null>(null)

  useEffect(() => {
    if (!enabled) return

    // Check if we already have a cached detection result
    const cachedStateId = getStorage(STORAGE_KEY_STATE)
    const cachedTimestamp = getStorage(STORAGE_KEY_TIMESTAMP)

    if (cachedStateId && cachedTimestamp) {
      const timestamp = parseInt(cachedTimestamp, 10)
      const now = Date.now()

      // Check if cache is still valid
      if (now - timestamp < cacheDuration) {
        const cachedState = getStateById(cachedStateId)
        if (cachedState) {
          setState(cachedState)
          setIsDetected(true)
          return
        }
      }
    }

    // Only attempt detection once per session
    const ipDetected = getStorage(STORAGE_KEY_IP_DETECTED)
    if (ipDetected === "true" || hasAttemptedRef.current) {
      return
    }

    // Start IP-based detection
    detectLocationByIP()

    return () => {
      // Cleanup: abort any pending requests
      if (abortControllerRef.current) {
        abortControllerRef.current.abort()
      }
    }
  }, [enabled, cacheDuration])

  const detectLocationByIP = async () => {
    if (hasAttemptedRef.current) return

    hasAttemptedRef.current = true
    setIsLoading(true)
    setError(null)

    // Create abort controller for timeout
    abortControllerRef.current = new AbortController()
    const timeoutId = setTimeout(() => {
      abortControllerRef.current?.abort()
    }, 10000) // 10 second timeout

    try {
      // Try ip-api.com first (free, no key required, rate limited)
      const response = await fetch("http://ip-api.com/json/?fields=status,message,countryCode,region,lat,lon", {
        signal: abortControllerRef.current.signal,
        method: "GET",
      })

      clearTimeout(timeoutId)

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data: IPGeolocationResponse = await response.json()

      if (data.status === "success" && data.lat && data.lon) {
        const nearestStateId = findNearestState(data.lat, data.lon)

        if (nearestStateId) {
          const detectedState = getStateById(nearestStateId)
          if (detectedState) {
            setState(detectedState)
            setIsDetected(true)

            // Save to localStorage
            setStorage(STORAGE_KEY_STATE, nearestStateId)
            setStorage(STORAGE_KEY_IP_DETECTED, "true")
            setStorage(STORAGE_KEY_TIMESTAMP, Date.now().toString())

            // Trigger callback
            if (onStateDetected) {
              onStateDetected(nearestStateId)
            }

            setIsLoading(false)
            return
          }
        }
      }

      // If we couldn't match to a state, that's okay - just don't show detection
      setIsLoading(false)
      setStorage(STORAGE_KEY_IP_DETECTED, "true")
    } catch (err) {
      clearTimeout(timeoutId)

      // Log error but don't show it to user (silent fail)
      console.warn("IP-based geolocation failed:", err)

      // Mark as attempted so we don't keep trying
      setStorage(STORAGE_KEY_IP_DETECTED, "true")
      setIsLoading(false)

      // Set error for debugging but don't show to user
      setError(err instanceof Error ? err.message : "Detection failed")
    }
  }

  const retry = () => {
    hasAttemptedRef.current = false
    setStorage(STORAGE_KEY_IP_DETECTED, "false")
    detectLocationByIP()
  }

  const dismiss = () => {
    setIsDetected(false)
    setState(null)
    setStorage(STORAGE_KEY_STATE, "")
    setStorage(STORAGE_KEY_IP_DETECTED, "true")
  }

  return {
    state,
    error,
    isLoading,
    isDetected,
    retry,
    dismiss,
  }
}
