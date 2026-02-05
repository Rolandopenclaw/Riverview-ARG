"use client"

import { useState } from "react"
import { Search, X } from "lucide-react"

interface StickyMobileSearchProps {
  onSearch: (query: string) => void
  resultCount: number
  totalCount: number
}

export function StickyMobileSearch({ onSearch, resultCount, totalCount }: StickyMobileSearchProps) {
  const [query, setQuery] = useState("")
  const [isCollapsed, setIsCollapsed] = useState(false)

  const handleSearch = (value: string) => {
    setQuery(value)
    onSearch(value)
  }

  const handleClose = () => {
    setQuery("")
    onSearch("")
    setIsCollapsed(true)
  }

  const handleOpen = () => {
    setIsCollapsed(false)
  }

  return (
    <div className="sticky top-[72px] z-40 bg-white/95 backdrop-blur-sm border-b border-gray-200 sm:hidden">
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
              placeholder="Search states..."
              className="w-full pl-10 pr-10 py-2.5 text-base border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
              aria-label="Search states"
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
          <div aria-live="polite" aria-atomic="true" className="mt-2">
            {query && (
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
