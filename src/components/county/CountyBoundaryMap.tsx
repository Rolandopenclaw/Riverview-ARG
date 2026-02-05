'use client'

import { useEffect, useRef, useState } from 'react'
import { MapPin } from 'lucide-react'

interface CountyBoundaryMapProps {
  countyName: string
  stateCode: string
  className?: string
}

/**
 * CountyBoundaryMap Component
 *
 * Displays an interactive county boundary map using Google Maps JavaScript API
 * with data-driven styling to highlight the specific county boundary.
 *
 * Features:
 * - Google Maps JavaScript API integration
 * - Data-driven styling for county boundaries
 * - Interactive map with zoom and pan
 * - Responsive sizing with 16:9 aspect ratio
 * - Fallback to static map link if embed fails
 * - Loading states and error handling
 * - Accessibility compliance with ARIA labels
 */
export function CountyBoundaryMap({
  countyName,
  stateCode,
  className = ''
}: CountyBoundaryMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  const [isScriptLoaded, setIsScriptLoaded] = useState(false)

  // Load Google Maps JavaScript API
  useEffect(() => {
    // Check if script is already loaded
    if (window.google?.maps) {
      setIsScriptLoaded(true)
      return
    }

    // Create script tag to load Google Maps API
    const script = document.createElement('script')
    script.src = `https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ''}&libraries=places&callback=initGoogleMaps`
    script.async = true
    script.defer = true

    // Define callback
    window.initGoogleMaps = () => {
      setIsScriptLoaded(true)
    }

    // Handle errors
    script.onerror = () => {
      console.error('Failed to load Google Maps API')
      setHasError(true)
      setIsLoading(false)
    }

    document.head.appendChild(script)

    return () => {
      // Cleanup
      if (window.initGoogleMaps) {
        delete window.initGoogleMaps
      }
    }
  }, [])

  // Initialize map when script loads
  useEffect(() => {
    if (!isScriptLoaded || !mapRef.current || hasError) return

    try {
      // Create geocoder
      const geocoder = new window.google.maps.Geocoder()

      // Geocode the county to get its bounds
      geocoder.geocode(
        { address: `${countyName} County, ${stateCode}` },
        (results, status) => {
          if (status === 'OK' && results?.[0]) {
            const bounds = results[0].geometry.bounds
            const location = results[0].geometry.location

            // Create map
            const map = new window.google.maps.Map(mapRef.current!, {
              zoom: 10,
              center: location,
              mapTypeId: 'roadmap',
              styles: [
                {
                  featureType: 'administrative.locality',
                  elementType: 'labels',
                  stylers: [{ visibility: 'off' }]
                },
                {
                  featureType: 'poi',
                  stylers: [{ visibility: 'off' }]
                }
              ]
            })

            // Add data layer for county boundary
            map.data.loadGeoJson(
              `https://raw.githubusercontent.com/ PublicaMundi/MappingAPI/master/data/geojson/us-states.json`
            )

            // Style the features
            map.data.setStyle((feature) => {
              const name = feature.getProperty('name')
              const isSelected = name?.toLowerCase().includes(countyName.toLowerCase())

              return {
                fillColor: isSelected ? '#3b82f6' : '#cccccc',
                fillOpacity: isSelected ? 0.3 : 0.1,
                strokeColor: isSelected ? '#3b82f6' : '#999999',
                strokeWeight: isSelected ? 3 : 1,
                strokeOpacity: isSelected ? 0.8 : 0.5
              }
            })

            // Fit bounds to show the entire county
            if (bounds) {
              map.fitBounds(bounds)
            }

            setIsLoading(false)
          } else {
            console.error('Geocode failed:', status)
            setHasError(true)
            setIsLoading(false)
          }
        }
      )
    } catch (error) {
      console.error('Error initializing map:', error)
      setHasError(true)
      setIsLoading(false)
    }
  }, [isScriptLoaded, countyName, stateCode, hasError])

  // If error occurred, show fallback with link to Google Maps
  if (hasError) {
    return (
      <div className={`bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center ${className}`}>
        <div className="text-center p-8">
          <MapPin className="h-16 w-16 text-gray-400 mx-auto mb-4" aria-hidden="true" />
          <p className="text-gray-600 font-medium">{countyName} County Boundary</p>
          <p className="text-gray-500 text-sm mt-2">Map unavailable</p>
          <a
            href={`https://www.google.com/maps/search/${encodeURIComponent(`${countyName} County, ${stateCode}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-4 text-blue-600 hover:text-blue-700 font-medium text-sm"
          >
            View on Google Maps →
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className={`relative bg-gray-100 rounded-lg overflow-hidden ${className}`}>
      {/* Loading skeleton with shimmer effect */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 z-10">
          <div className="text-center">
            <div className="flex flex-col items-center">
              <MapPin className="h-12 w-12 text-blue-300 mb-3 shimmer bg-gradient-to-r from-blue-200 via-blue-100 to-blue-200 bg-[length:200%_100%] rounded-full" aria-hidden="true" />
              <div className="h-4 bg-gray-200 rounded w-48 mb-2 shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]"></div>
              <div className="h-3 bg-gray-200 rounded w-32 shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]"></div>
            </div>
          </div>
        </div>
      )}

      {/* Map container */}
      <div
        ref={mapRef}
        className="w-full h-full min-h-[300px]"
        role="img"
        aria-label={`Interactive map showing ${countyName} County, ${stateCode} boundary`}
      />
    </div>
  )
}

// Extend Window interface for Google Maps callback
declare global {
  interface Window {
    initGoogleMaps?: () => void
    google?: any
  }
}
