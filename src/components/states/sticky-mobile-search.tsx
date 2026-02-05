"use client"

import { useState, useRef, useEffect } from "react"
import { Search, X } from "lucide-react"
import { SearchAutocomplete } from "./search-autocomplete"
import { RecentSearches, saveRecentSearch } from "./recent-searches"
import { StateData, getStatesBySearch } from "@/lib/states-data"

interface StickyMobileSearchProps {
  onSearch: (query: string) => void
  resultCount: number
  totalCount: number
  onStateSelect?: (stateId: string) => void
}

export function StickyMobileSearch({ onSearch, resultCount, totalCount, onStateSelect }: StickyMobileSearchProps) {
  const [query, setQuery] = useState("")
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [showAutocomplete, setShowAutocomplete] = useState(false)
  const [suggestions, setSuggestions] = useState<StateData[]>([])
  const searchRef = useRef<HTMLDivElement>(null)

  const handleSearch = (value: string) => {
    setQuery(value)
    onSearch(value)

    // Get autocomplete suggestions
    if (value.trim().length >= 1) {
      const results = getStatesBySearch(value)
      setSuggestions(results)
      setShowAutocomplete(true)
    } else {
      setShowAutocomplete(false)
      setSuggestions([])
    }
  }

  const handleSearchSubmit = (value: string) => {
    // Save to recent searches when user submits a search
    if (value.trim().length >= 2) {
      saveRecentSearch(value.trim())
    }
    onSearch(value)
  }

  const handleClose = () => {
    setQuery("")
    onSearch("")
    setShowAutocomplete(false)
    setSuggestions([])
    setIsCollapsed(true)
  }

  const handleOpen = () => {
    setIsCollapsed(false)
  }

  const handleSuggestionSelect = (state: StateData) => {
    setQuery(state.name)
    setShowAutocomplete(false)
    handleSearchSubmit(state.name)

    // If onStateSelect callback provided, use it to filter to just that state
    if (onStateSelect) {
      onStateSelect(state.id)
    }
  }

  // Close autocomplete when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowAutocomplete(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className="sticky top-20 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-200 sm:hidden" ref={searchRef}>
      {/* When collapsed, show a small bar to reopen */}
      {isCollapsed ? (
        <button
          onClick={handleOpen}
          className="w-full py-3 px-4 flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors"
          aria-label="Open search"
        >
          <Search className="h-5 w-5 mr-2" />
          <span className="text-sm font-medium">Search States</span>
        </button>
      ) : (
        <div className="px-4 py-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" aria-hidden="true" />
            <input
              type="text"
              value={query}
              onChange={(e) => handleSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && query.trim()) {
                  handleSearchSubmit(query.trim())
                  setShowAutocomplete(false)
                }
              }}
              onFocus={() => {
                if (query.trim().length >= 1) {
                  setShowAutocomplete(true)
                }
              }}
              placeholder="Search states..."
              className="w-full pl-10 pr-10 py-2.5 text-base border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
              aria-label="Search states"
              aria-autocomplete="list"
              aria-controls="autocomplete-list-mobile"
              aria-expanded={showAutocomplete}
              role="combobox"
            />
            {query && (
              <button
                onClick={handleClose}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Clear search and close"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Autocomplete Dropdown */}
          <SearchAutocomplete
            query={query}
            suggestions={suggestions}
            isVisible={showAutocomplete}
            onSelect={handleSuggestionSelect}
            onClose={() => setShowAutocomplete(false)}
          />

          {/* Recent Searches */}
          <RecentSearches
            onSelectSearch={(searchQuery) => {
              setQuery(searchQuery)
              handleSearchSubmit(searchQuery)
              setShowAutocomplete(false)
            }}
            currentQuery={query}
          />

          <div aria-live="polite" aria-atomic="true" className="mt-2">
            {query && !showAutocomplete && (
              <p className="text-xs text-center text-gray-600">
                Found {resultCount} {resultCount === 1 ? "state" : "states"}
              </p>
            )}
            {!query && (
              <p className="text-xs text-center text-gray-600">
                {totalCount} states available
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
