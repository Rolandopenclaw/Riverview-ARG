"use client"

import { useState, useRef, useEffect } from "react"
import { Search, X } from "lucide-react"
import { SearchAutocomplete } from "./search-autocomplete"
import { SortOptions } from "./sort-options"
import { RecentSearches, saveRecentSearch } from "./recent-searches"
import { StateData, getStatesBySearch, SortOption } from "@/lib/states-data"
import { trackSearch, debugGA4Event } from "@/lib/ga4"

interface StateSearchProps {
  onSearch: (query: string) => void
  onSortChange: (sortBy: SortOption) => void
  resultCount: number
  totalCount: number
  onStateSelect?: (stateId: string) => void
  currentSort?: SortOption
}

export function StateSearch({
  onSearch,
  onSortChange,
  resultCount,
  totalCount,
  onStateSelect,
  currentSort = 'name-asc'
}: StateSearchProps) {
  const [query, setQuery] = useState("")
  const [showAutocomplete, setShowAutocomplete] = useState(false)
  const [suggestions, setSuggestions] = useState<StateData[]>([])
  const searchRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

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

      // Track search query with result count
      trackSearch(value.trim(), resultCount)
      debugGA4Event('search', {
        search_term: value.trim(),
        results_count: resultCount,
      })
    }
    onSearch(value)
  }

  const handleClear = () => {
    setQuery("")
    onSearch("")
    setShowAutocomplete(false)
    setSuggestions([])
    inputRef.current?.focus()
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
    <div className="max-w-2xl mx-auto" ref={searchRef}>
      <div className="relative">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" aria-hidden="true" />
        <input
          ref={inputRef}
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
          placeholder="Search by state name, abbreviation, or county..."
          className="w-full pl-12 pr-12 py-4 text-lg border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
          aria-label="Search states"
          aria-autocomplete="list"
          aria-controls="autocomplete-list"
          aria-expanded={showAutocomplete}
          role="combobox"
        />
        {query && (
          <button
            onClick={handleClear}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-full hover:bg-gray-100"
            aria-label="Clear search"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Sort Options */}
      <div className="mt-4 flex items-center justify-center">
        <SortOptions currentSort={currentSort} onSortChange={onSortChange} />
      </div>

      {/* Recent Searches */}
      <RecentSearches
        onSelectSearch={(searchQuery) => {
          setQuery(searchQuery)
          handleSearchSubmit(searchQuery)
          setShowAutocomplete(false)
          inputRef.current?.focus()
        }}
        currentQuery={query}
      />

      {/* Autocomplete Dropdown */}
      <SearchAutocomplete
        query={query}
        suggestions={suggestions}
        isVisible={showAutocomplete}
        onSelect={handleSuggestionSelect}
        onClose={() => setShowAutocomplete(false)}
      />

      <div aria-live="polite" aria-atomic="true">
        {query && !showAutocomplete && (
          <p className="mt-3 text-center text-gray-600">
            Found {resultCount} {resultCount === 1 ? "state" : "states"} matching &quot;{query}&quot;
          </p>
        )}
        {!query && (
          <p className="mt-3 text-center text-gray-600">
            Showing all {totalCount} states
          </p>
        )}
      </div>
    </div>
  )
}
