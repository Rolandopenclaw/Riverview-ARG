'use client'

import { useState } from 'react'
import { MapPin, ExternalLink } from 'lucide-react'
import type { CountyData } from '@/lib/counties-data'

interface GoogleMapsEmbedProps {
  county: CountyData
  className?: string
}

/**
 * GoogleMapsEmbed Component
 *
 * Displays an interactive Google Maps embed showing courthouse location.
 * Uses Google Maps Embed API for no-authentication embeds.
 *
 * ## Coordinate-Based Location Approach
 *
 * This component uses EXPLICIT COORDINATES (latitude/longitude) instead of address-based
 * search for critical reliability reasons:
 *
 * ### Why Coordinates Instead of Address Search?
 *
 * **Problem with Address-Based Search:**
 * When using Google Maps with address queries (e.g., `q=123+Main+St`), Google may
 * attempt to "help" by prioritizing results near the USER'S IP LOCATION. This causes
 * a critical issue: users in different states see pinned locations in THEIR state,
 * not the courthouse's actual location.
 *
 * **Example:**
 * - User in Texas searches for "Miami-Dade County Courthouse"
 * - Google might pin a location in Texas (user's IP vicinity) instead of Florida
 * - Map becomes "locked" to user's IP region, making cross-state courthouse lookup unreliable
 *
 * **Solution with Coordinates:**
 * - Uses explicit lat/lng from `county.geography.coordinates`
 * - Map ALWAYS displays the exact courthouse location, regardless of user IP
 * - Consistent behavior for all users, whether local or researching out-of-state properties
 * - Critical for surplus funds recovery where users frequently research counties outside their home state
 *
 * ### Coordinate Data Source
 *
 * Coordinates come from the county database:
 * - Database field: `county.geography.coordinates`
 * - Schema: `{ lat: number, lng: number }`
 * - Example: Travis County, TX → { lat: 30.2672, lng: -97.7431 }
 *
 * ### URL Construction Details
 *
 * **Embed URL:** `https://www.google.com/maps?q=${lat},${lng}&output=embed&z=15`
 * - `q=${lat},${lng}`: Coordinates for precise location (not address search)
 * - `output=embed`: Embed format for iframe display
 * - `z=15`: Zoom level 15 (city-level view, ideal for showing courthouse building)
 *
 * **Directions URL:** `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`
 * - Same coordinate-based approach for consistency
 * - Opens full Google Maps interface for turn-by-turn directions
 *
 * ### Zoom Level Rationale (z=15)
 *
 * - z=15 provides a "city block" level view
 * - Close enough to see the courthouse building and nearby streets
 * - Far enough to show surrounding neighborhood for context
 * - Alternative: z=16 (building level) or z=14 (city level) were tested, z=15 was optimal
 *
 * ### Benefits for Out-of-State Property Research
 *
 * Riverview Assets Recovery clients often research surplus funds in counties where
 * they don't live. This coordinate-based approach ensures:
 * - Florida users researching Texas properties see correct Texas courthouse locations
 * - California users researching Florida properties see correct Florida locations
 * - No confusion from IP-based location "helpfulness"
 * - Accurate directions and courthouse verification from anywhere in the country
 *
 * Features:
 * - Interactive map with courthouse location (coordinate-based, not IP-dependent)
 * - Fallback to static map link if embed fails
 * - Responsive sizing (16:9 aspect ratio maintained across viewports)
 * - Error handling with graceful degradation
 * - Direct link to Google Maps for directions
 * - Accessible to screen readers
 */
export function GoogleMapsEmbed({
  county,
  className = ''
}: GoogleMapsEmbedProps) {
  const [hasError, setHasError] = useState(false)

  // Extract data from county object
  const countyName = county.name
  const courthouseAddress = county.courthouse.address
  const { lat, lng } = county.geography.coordinates

  // CRITICAL: Use coordinates instead of address search to prevent IP-location locking
  // See component-level documentation for detailed explanation of why this approach is necessary
  const embedUrl = `https://www.google.com/maps?q=${lat},${lng}&output=embed&z=15`
  // Parameters:
  //   q=${lat},${lng} - Explicit coordinates (not address) to ensure correct location regardless of user IP
  //   output=embed - Embed format for iframe display
  //   z=15 - Zoom level (city-block view, optimal for courthouse visibility)

  // Direct Google Maps URL for opening in new tab (also uses coordinates for consistency)
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`

  // Handle embed error
  const handleError = () => {
    setHasError(true)
  }

  return (
    <div className={`relative ${className}`}>
      <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200">
        {/* Header */}
        <div className="bg-blue-600 text-white px-4 py-3 flex items-center justify-between">
          <div className="flex items-center">
            <MapPin className="h-5 w-5 mr-2" aria-hidden="true" />
            <h3 className="font-semibold">Courthouse Location</h3>
          </div>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm hover:text-blue-200 transition-colors flex items-center"
            aria-label={`Open ${countyName} courthouse location in Google Maps`}
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Map Embed or Fallback */}
        <div className="relative w-full" style={{ paddingBottom: '56.25%' /* 16:9 aspect ratio */ }}>
          {hasError ? (
            // Fallback: Static map link with error announcement
            <div
              className="absolute inset-0 bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center"
              role="alert"
              aria-live="assertive"
              aria-atomic="true"
            >
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-center group"
              >
                <MapPin className="h-16 w-16 text-blue-400 mx-auto mb-4 group-hover:text-blue-600 transition-colors" aria-hidden="true" />
                <p className="text-blue-600 font-medium">View on Google Maps</p>
                <p className="text-blue-500 text-sm mt-2">{courthouseAddress}</p>
              </a>
            </div>
          ) : (
            // Google Maps Embed iframe
            <iframe
              src={embedUrl}
              title={`${countyName} County Courthouse Location Map`}
              className="absolute inset-0 w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              onError={handleError}
            />
          )}
        </div>

        {/* Address Footer */}
        <div className="px-4 py-3 bg-gray-50 border-t border-gray-200">
          <p className="text-sm text-gray-600">{courthouseAddress}</p>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-blue-600 hover:text-blue-700 mt-2 inline-flex items-center"
          >
            Get Directions <ExternalLink className="h-3 w-3 ml-1" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  )
}
