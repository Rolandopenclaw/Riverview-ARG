"use client"

import { useState, useEffect } from "react"
import { CountyData } from "@/lib/counties-data"

const STORAGE_KEY = "recently_viewed_counties"
const MAX_RECENT = 5

export interface RecentlyViewedCounty {
  id: string
  name: string
  slug: string
  state: string
  stateCode: string
  viewedAt: number
}

/**
 * Custom hook to manage recently viewed counties using localStorage
 */
export function useRecentlyViewedCounties() {
  const [recentCounties, setRecentCounties] = useState<RecentlyViewedCounty[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored) as RecentlyViewedCounty[]
        setRecentCounties(parsed)
      }
    } catch (error) {
      console.error("Error loading recently viewed counties:", error)
    } finally {
      setIsLoaded(true)
    }
  }, [])

  // Add a county to recently viewed
  const addCounty = (county: CountyData) => {
    const newEntry: RecentlyViewedCounty = {
      id: county.id,
      name: county.name,
      slug: county.slug,
      state: county.state,
      stateCode: county.stateCode,
      viewedAt: Date.now()
    }

    setRecentCounties(prev => {
      // Remove if already exists (to move it to top)
      const filtered = prev.filter(c => c.id !== county.id)

      // Add new entry at beginning
      const updated = [newEntry, ...filtered]

      // Keep only MAX_RECENT items
      const limited = updated.slice(0, MAX_RECENT)

      // Save to localStorage
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(limited))
      } catch (error) {
        console.error("Error saving recently viewed counties:", error)
      }

      return limited
    })
  }

  // Clear all recently viewed counties
  const clearHistory = () => {
    setRecentCounties([])
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch (error) {
      console.error("Error clearing recently viewed counties:", error)
    }
  }

  return {
    recentCounties,
    addCounty,
    clearHistory,
    isLoaded
  }
}
