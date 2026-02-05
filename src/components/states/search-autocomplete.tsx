"use client"

import { useState, useRef, useEffect, KeyboardEvent } from "react"
import { StateData } from "@/lib/states-data"
import { ChevronRight } from "lucide-react"

interface SearchAutocompleteProps {
  query: string
  suggestions: StateData[]
  isVisible: boolean
  onSelect: (state: StateData) => void
  onClose: () => void
}

export function SearchAutocomplete({ query, suggestions, isVisible, onSelect, onClose }: SearchAutocompleteProps) {
  const [selectedIndex, setSelectedIndex] = useState(-1)
  const containerRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])

  // Reset selection when suggestions change
  useEffect(() => {
    setSelectedIndex(-1)
    itemRefs.current = []
  }, [suggestions])

  // Close on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        onClose()
      }
    }

    if (isVisible) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isVisible, onClose])

  // Handle keyboard navigation
  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!isVisible || suggestions.length === 0) return

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        setSelectedIndex(prev => {
          const next = prev < suggestions.length - 1 ? prev + 1 : prev
          // Scroll selected item into view
          setTimeout(() => {
            itemRefs.current[next]?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
          }, 0)
          return next
        })
        break

      case 'ArrowUp':
        e.preventDefault()
        setSelectedIndex(prev => {
          const next = prev > 0 ? prev - 1 : -1
          // Scroll selected item into view
          if (next >= 0) {
            setTimeout(() => {
              itemRefs.current[next]?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
            }, 0)
          }
          return next
        })
        break

      case 'Enter':
        e.preventDefault()
        if (selectedIndex >= 0 && selectedIndex < suggestions.length) {
          onSelect(suggestions[selectedIndex])
        }
        break

      case 'Escape':
        e.preventDefault()
        onClose()
        break
    }
  }

  if (!isVisible || suggestions.length === 0) {
    return null
  }

  // Highlight matching text
  const highlightMatch = (text: string, query: string) => {
    if (!query) return text

    const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi')
    const parts = text.split(regex)

    return parts.map((part, index) =>
      regex.test(part) ? (
        <mark key={index} className="bg-blue-200 text-blue-900 rounded px-0.5">
          {part}
        </mark>
      ) : (
        part
      )
    )
  }

  const maxSuggestions = 7
  const displaySuggestions = suggestions.slice(0, maxSuggestions)

  return (
    <div
      ref={containerRef}
      className="absolute z-50 w-full mt-2 bg-white rounded-lg shadow-lg border border-gray-200 max-h-96 overflow-hidden flex flex-col"
      onKeyDown={handleKeyDown}
      role="listbox"
      aria-label="Search suggestions"
    >
      <div className="overflow-y-auto flex-1">
        {displaySuggestions.map((state, index) => (
          <div
            key={state.id}
            ref={el => { itemRefs.current[index] = el }}
            role="option"
            aria-selected={selectedIndex === index}
            className={`px-4 py-3 cursor-pointer transition-colors border-b border-gray-100 last:border-b-0 ${
              selectedIndex === index
                ? 'bg-blue-50 border-l-4 border-l-blue-600'
                : 'hover:bg-gray-50 border-l-4 border-l-transparent'
            }`}
            onClick={() => onSelect(state)}
            onMouseEnter={() => setSelectedIndex(index)}
          >
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-gray-900 truncate">
                    {highlightMatch(state.name, query)}
                  </span>
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                    {state.abbreviation}
                  </span>
                </div>
                <div className="text-sm text-gray-600 mt-1 truncate">
                  {highlightMatch(state.topCounties.join(', '), query)}
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-gray-400 flex-shrink-0 ml-2" />
            </div>
          </div>
        ))}
      </div>

      {suggestions.length > maxSuggestions && (
        <div className="px-4 py-2 bg-gray-50 text-xs text-gray-500 border-t border-gray-200">
          Showing {maxSuggestions} of {suggestions.length} results. Type more to refine.
        </div>
      )}
    </div>
  )
}
