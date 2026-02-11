'use client'

import { MapPin } from 'lucide-react'

interface MapPlaceholderProps {
  countyName: string
  address: string
  className?: string
}

/**
 * MapPlaceholder Component
 *
 * Displays a placeholder card when Google Maps integration is not available.
 * Shows location icon, "Interactive Map" heading, and courthouse address.
 *
 * Features:
 * - Blue gradient background
 * - Dashed border with accent color
 * - Centered location icon (48px)
 * - "Interactive Map" heading
 * - Address display in smaller text (0.875rem)
 * - Responsive sizing
 *
 * @see Feature #153
 */
export function MapPlaceholder({
  countyName,
  address,
  className = ''
}: MapPlaceholderProps) {
  return (
    <div className={`courthouse-map-placeholder bg-gradient-to-br from-blue-50 to-blue-100 h-[320px] rounded-lg border-2 border-dashed border-blue-300 flex flex-col items-center justify-center p-8 ${className}`}>
      {/* Location Icon */}
      <MapPin
        className="h-12 w-12 text-blue-500 mb-4"
        aria-hidden="true"
      />

      {/* Heading */}
      <h3 className="text-xl font-semibold text-gray-900 mb-2">
        Interactive Map
      </h3>

      {/* Address */}
      <p className="text-sm text-gray-600 text-center max-w-md leading-relaxed">
        {address}
      </p>

      {/* County Name Context */}
      <p className="text-xs text-gray-500 mt-3">
        {countyName} Courthouse Location
      </p>
    </div>
  )
}
