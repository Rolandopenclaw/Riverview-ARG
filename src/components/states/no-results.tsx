"use client"

import { Search, AlertCircle, Phone, Mail, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface NoResultsProps {
  searchQuery?: string
  onResetSearch?: () => void
  onBrowseAll?: () => void
}

export function NoResults({ searchQuery, onResetSearch, onBrowseAll }: NoResultsProps) {
  // Generate helpful search suggestions based on the query
  const getSearchSuggestions = (query: string): string[] => {
    const lowerQuery = query.toLowerCase()
    const suggestions: string[] = []

    // Check if it might be a typo or incomplete state name
    const allStates = [
      "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut",
      "Delaware", "Florida", "Georgia", "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa",
      "Kansas", "Kentucky", "Louisiana", "Maine", "Maryland", "Massachusetts", "Michigan",
      "Minnesota", "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire",
      "New Jersey", "New Mexico", "New York", "North Carolina", "North Dakota", "Ohio",
      "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island", "South Carolina", "South Dakota",
      "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "Washington", "West Virginia",
      "Wisconsin", "Wyoming"
    ]

    // Find similar state names
    const similarStates = allStates.filter(state =>
      state.toLowerCase().includes(lowerQuery) ||
      lowerQuery.length > 2 && state.toLowerCase().startsWith(lowerQuery.substring(0, 3))
    )

    if (similarStates.length > 0) {
      suggestions.push(`Try: ${similarStates.slice(0, 3).join(", ")}`)
    }

    // Add general suggestions
    if (lowerQuery.length < 3) {
      suggestions.push("Try typing at least 3 characters")
    }

    suggestions.push("Check your spelling")
    suggestions.push("Try a more general search term")
    suggestions.push("Use the region filter above")

    return suggestions.slice(0, 4) // Return top 4 suggestions
  }

  const suggestions = searchQuery ? getSearchSuggestions(searchQuery) : []

  return (
    <div className="text-center py-16 px-4 fade-in">
      {/* Icon */}
      <div className="relative inline-block mb-6">
        <div className="absolute inset-0 bg-blue-100 rounded-full blur-xl opacity-50"></div>
        <div className="relative bg-gradient-to-br from-blue-50 to-indigo-50 rounded-full p-6 border-2 border-blue-100">
          <Search className="h-12 w-12 text-blue-600" aria-hidden="true" />
        </div>
      </div>

      {/* Main Message */}
      <h2 className="text-2xl font-bold text-gray-900 mb-3">
        No States Found
      </h2>

      {searchQuery && (
        <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
          We couldn&apos;t find any states matching &quot;<strong className="text-gray-900">{searchQuery}</strong>&quot;
        </p>
      )}

      {!searchQuery && (
        <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
          No states match your current filters
        </p>
      )}

      {/* Suggestions Section */}
      {suggestions.length > 0 && (
        <div className="max-w-md mx-auto mb-8">
          <div className="bg-blue-50 rounded-lg p-6 border border-blue-100">
            <h3 className="text-sm font-semibold text-blue-900 mb-3 flex items-center justify-center gap-2">
              <AlertCircle className="h-4 w-4" aria-hidden="true" />
              Suggestions
            </h3>
            <ul className="text-sm text-blue-800 space-y-2 text-left">
              {suggestions.map((suggestion, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-blue-600 mt-0.5">•</span>
                  <span>{suggestion}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
        {onResetSearch && searchQuery && (
          <Button
            size="lg"
            variant="outline"
            onClick={onResetSearch}
            className="w-full sm:w-auto"
          >
            Clear Search
          </Button>
        )}

        {onBrowseAll && (
          <Button
            size="lg"
            variant="default"
            onClick={onBrowseAll}
            className="w-full sm:w-auto"
          >
            Browse All States
            <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
          </Button>
        )}
      </div>

      {/* Contact Section */}
      <div className="max-w-lg mx-auto">
        <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Still Can&apos;t Find What You&apos;re Looking For?
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            We&apos;re constantly expanding our services. Contact us to see if we can help with surplus recovery in your area.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button size="default" variant="outline" asChild className="w-full sm:w-auto">
              <a href="/contact">
                <Phone className="mr-2 h-4 w-4" aria-hidden="true" />
                Contact Us
              </a>
            </Button>
            <Button size="default" variant="ghost" asChild className="w-full sm:w-auto">
              <a href="mailto:info@riverviewassetsrecovery.com">
                <Mail className="mr-2 h-4 w-4" aria-hidden="true" />
                Email Us
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Helpful Tips */}
      <div className="mt-8 text-sm text-gray-500 max-w-md mx-auto">
        <p className="mb-2 font-medium text-gray-700">Quick Tips:</p>
        <ul className="space-y-1 text-left inline-block">
          <li>• We currently serve 12 states across the US</li>
          <li>• Use the region filter to browse by area</li>
          <li>• Search by full state name (e.g., &quot;Florida&quot;)</li>
        </ul>
      </div>
    </div>
  )
}
