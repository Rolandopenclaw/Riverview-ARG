"use client"

import { useState } from "react"
import { ArrowUpDown, ChevronDown } from "lucide-react"
import { SortOption, getSortOptionLabel } from "@/lib/states-data"

interface SortOptionsProps {
  currentSort: SortOption
  onSortChange: (sortBy: SortOption) => void
}

const SORT_OPTIONS: SortOption[] = [
  'name-asc',
  'name-desc',
  'population-desc',
  'population-asc',
  'counties-desc',
  'counties-asc'
]

export function SortOptions({ currentSort, onSortChange }: SortOptionsProps) {
  const [isOpen, setIsOpen] = useState(false)

  const handleSortChange = (sortBy: SortOption) => {
    onSortChange(sortBy)
    setIsOpen(false)
    // Save to localStorage
    localStorage.setItem('stateSortPreference', sortBy)
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-gray-300 rounded-lg hover:border-blue-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
        aria-label="Sort options"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <ArrowUpDown className="h-4 w-4 text-gray-600" aria-hidden="true" />
        <span className="text-sm font-medium text-gray-700">
          {getSortOptionLabel(currentSort)}
        </span>
        <ChevronDown
          className={`h-4 w-4 text-gray-600 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />

          {/* Dropdown */}
          <div
            className="absolute z-20 mt-2 w-64 bg-white border-2 border-gray-300 rounded-lg shadow-lg"
            role="listbox"
            aria-label="Sort by"
          >
            <div className="py-1">
              {SORT_OPTIONS.map((option) => (
                <button
                  key={option}
                  onClick={() => handleSortChange(option)}
                  className={`w-full px-4 py-2 text-left text-sm hover:bg-blue-50 transition-colors ${
                    currentSort === option ? 'bg-blue-50 font-semibold text-blue-700' : 'text-gray-700'
                  }`}
                  role="option"
                  aria-selected={currentSort === option}
                >
                  {getSortOptionLabel(option)}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
