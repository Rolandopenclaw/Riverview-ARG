"use client"

import { useState } from "react"
import { Search } from "lucide-react"

interface StateSearchProps {
  onSearch: (query: string) => void
  resultCount: number
  totalCount: number
}

export function StateSearch({ onSearch, resultCount, totalCount }: StateSearchProps) {
  const [query, setQuery] = useState("")

  const handleSearch = (value: string) => {
    setQuery(value)
    onSearch(value)
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" aria-hidden="true" />
        <input
          type="text"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search by state name, abbreviation, or county..."
          className="w-full pl-12 pr-4 py-4 text-lg border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
        />
      </div>
      <div aria-live="polite" aria-atomic="true">
        {query && (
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
