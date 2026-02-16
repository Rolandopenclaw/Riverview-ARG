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
 * Features:
 * - Interactive map with courthouse location
 * - Fallback to static map link if embed fails
 * - Responsive sizing
 * - Error handling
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
  const coordinates = county.geography.coordinates

  // Construct Google Maps search query
  const searchQuery = encodeURIComponent(`${countyName} County Courthouse, ${courthouseAddress}`)

  // Google Maps Embed API URL (mode=search for location search)
  const embedUrl = `https://www.google.com/maps?q=${searchQuery}&output=embed`

  // Direct Google Maps URL for opening in new tab
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${searchQuery}`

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
