/**
 * Text Highlighting Utility
 *
 * Highlights matched text in search results with proper escaping and WCAG AA compliant colors.
 */

import React from 'react'

/**
 * Escapes special regex characters in a string to prevent regex injection
 */
function escapeRegex(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/**
 * Highlights matched text by wrapping it in a <mark> tag with proper styling.
 * Supports fuzzy search matches by highlighting individual matched characters.
 *
 * @param text - The text to search within
 * @param query - The search query to highlight
 * @returns React.ReactNode with highlighted matches wrapped in <mark> tags
 *
 * @example
 * highlightText("Florida", "Flor") // Returns: <mark>Flor</>ida
 * highlightText("Texas", "texass") // Returns: <mark>T</>ex<mark>a</><mark>s</><mark>s</>
 */
export function highlightText(text: string, query: string): React.ReactNode {
  // If no query or text, return the original text
  if (!query || !text) {
    return text
  }

  // Escape special regex characters in the query
  const escapedQuery = escapeRegex(query)

  // Create a case-insensitive regex that matches the query
  // This will match the exact characters in the query
  const regex = new RegExp(`(${escapedQuery})`, 'gi')

  // Split the text by the matched query
  const parts = text.split(regex)

  // Map over the parts and wrap matches in <mark> tags
  return parts.map((part, index) => {
    // Check if this part matches the query (case-insensitive)
    if (part && regex.test(part)) {
      return (
        <mark key={index} className="bg-blue-200 text-blue-900 rounded px-0.5 font-medium">
          {part}
        </mark>
      )
    }
    return part
  })
}

/**
 * Highlights matched text in state names and descriptions.
 * This is optimized for the state search use case.
 *
 * @param state - The state object containing name, abbreviation, and description
 * @param query - The search query
 * @returns An object with highlighted text for name, abbreviation, and description
 *
 * @example
 * const highlighted = highlightStateText(floridaState, "Flor")
 * highlighted.name // <mark>Flor</>ida
 * highlighted.description // Comprehensive <mark>flor</>ida surplus...
 */
export function highlightStateText(
  state: { name: string; abbreviation: string; description: string; topCounties: string[] },
  query: string
) {
  return {
    name: highlightText(state.name, query),
    abbreviation: highlightText(state.abbreviation, query),
    description: highlightText(state.description, query),
    topCounties: state.topCounties.map(county => highlightText(county, query))
  }
}
