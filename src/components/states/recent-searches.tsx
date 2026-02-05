"use client"

import { useState, useEffect } from "react"
import { Clock, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const STORAGE_KEY = "recentStateSearches"
const MAX_RECENT_SEARCHES = 5

export interface RecentSearchesProps {
  onSelectSearch: (query: string) => void
  currentQuery: string
}

export function RecentSearches({ onSelectSearch, currentQuery }: RecentSearchesProps) {
  const [recentSearches, setRecentSearches] = useState<string[]>([])

  // Load recent searches from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const searches = JSON.parse(stored)
        if (Array.isArray(searches)) {
          setRecentSearches(searches)
        }
      }
    } catch (error) {
      console.error("Error loading recent searches:", error)
    }
  }, [])

  // Don't show if no recent searches or if there's an active query
  if (recentSearches.length === 0 || currentQuery.trim().length > 0) {
    return null
  }

  const handleSelectSearch = (query: string) => {
    onSelectSearch(query)
  }

  const handleClearHistory = () => {
    try {
      localStorage.removeItem(STORAGE_KEY)
      setRecentSearches([])
    } catch (error) {
      console.error("Error clearing recent searches:", error)
    }
  }

  const handleRemoveSearch = (queryToRemove: string, e: React.MouseEvent) => {
    e.stopPropagation() // Prevent triggering the search selection
    try {
      const updated = recentSearches.filter(q => q !== queryToRemove)
      setRecentSearches(updated)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    } catch (error) {
      console.error("Error removing recent search:", error)
    }
  }

  return (
    <div className="mt-4" role="region" aria-label="Recent searches">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-gray-500" aria-hidden="true" />
          <h3 className="text-sm font-medium text-gray-700">Recent Searches</h3>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleClearHistory}
          className="text-xs text-gray-500 hover:text-gray-700 h-7 px-2"
          aria-label="Clear all recent searches"
        >
          Clear history
        </Button>
      </div>
      <div className="flex flex-wrap gap-2" role="list" aria-label="List of recent searches">
        {recentSearches.map((query) => (
          <button
            key={query}
            onClick={() => handleSelectSearch(query)}
            className="group flex items-center gap-1 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-full text-sm text-gray-700 transition-colors"
            role="listitem"
            aria-label={`Search for ${query}`}
          >
            <span>{query}</span>
            <button
              onClick={(e) => handleRemoveSearch(query, e)}
              className="opacity-0 group-hover:opacity-100 transition-opacity p-0.5 hover:bg-gray-300 rounded-full"
              aria-label={`Remove ${query} from recent searches`}
            >
              <X className="h-3 w-3" />
            </button>
          </button>
        ))}
      </div>
    </div>
  )
}

/**
 * Save a search query to recent searches in localStorage
 * @param query The search query to save
 */
export function saveRecentSearch(query: string) {
  if (!query || query.trim().length === 0) {
    return
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    let searches: string[] = []

    if (stored) {
      searches = JSON.parse(stored)
      if (!Array.isArray(searches)) {
        searches = []
      }
    }

    // Remove the query if it already exists (to move it to the top)
    searches = searches.filter(q => q !== query)

    // Add the query to the beginning
    searches.unshift(query)

    // Keep only the most recent searches
    searches = searches.slice(0, MAX_RECENT_SEARCHES)

    // Save to localStorage
    localStorage.setItem(STORAGE_KEY, JSON.stringify(searches))
  } catch (error) {
    console.error("Error saving recent search:", error)
  }
}

/**
 * Clear all recent searches from localStorage
 */
export function clearRecentSearches() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch (error) {
    console.error("Error clearing recent searches:", error)
  }
}

/**
 * Get all recent searches from localStorage
 * @returns Array of recent search queries
 */
export function getRecentSearches(): string[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const searches = JSON.parse(stored)
      if (Array.isArray(searches)) {
        return searches
      }
    }
  } catch (error) {
    console.error("Error getting recent searches:", error)
  }
  return []
}
