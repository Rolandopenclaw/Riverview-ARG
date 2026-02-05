"use client"

import { useGeoDetection } from "@/hooks/useGeoDetection"
import { MapPin } from "lucide-react"

interface LocationAwareMessageProps {
  /**
   * Custom message to display when location is detected
   * Use {state} as a placeholder for the state name
   * @example "Serving {state} residents"
   */
  detectedMessage?: string

  /**
   * Message to display when location is not detected
   * @default "Serving residents nationwide"
   */
  genericMessage?: string

  /**
   * Additional CSS classes for styling
   */
  className?: string

  /**
   * Whether to show the icon
   * @default true
   */
  showIcon?: boolean

  /**
   * Variant for different styling needs
   * @default "subtle"
   */
  variant?: "subtle" | "prominent" | "compact"
}

/**
 * LocationAwareMessage Component
 *
 * Displays personalized messaging based on the user's detected location.
 * Uses IP-based geolocation to show messages like "Serving Florida residents"
 * or falls back to a generic message if location cannot be determined.
 *
 * @example
 * ```tsx
 * <LocationAwareMessage
 *   detectedMessage="Serving {state} residents"
 *   genericMessage="Serving residents nationwide"
 * />
 * ```
 */
export function LocationAwareMessage({
  detectedMessage = "Serving {state} residents",
  genericMessage = "Serving residents nationwide",
  className = "",
  showIcon = true,
  variant = "subtle",
}: LocationAwareMessageProps) {
  const { state, isDetected, isLoading } = useGeoDetection({
    enabled: true,
    cacheDuration: 24 * 60 * 60 * 1000, // 24 hours
  })

  // Don't show anything while loading to avoid layout shift
  if (isLoading) {
    return null
  }

  // Determine which message to show
  const message = isDetected && state
    ? detectedMessage.replace("{state}", state.name)
    : genericMessage

  // Variant styles
  const variantStyles = {
    subtle: "text-sm text-gray-600",
    prominent: "text-base font-medium text-gray-900",
    compact: "text-xs text-gray-500",
  }

  return (
    <div
      className={`inline-flex items-center gap-2 ${variantStyles[variant]} ${className}`}
      role="status"
      aria-live="polite"
    >
      {showIcon && (
        <MapPin
          className={`h-4 w-4 ${isDetected && state ? "text-blue-600" : "text-gray-400"}`}
          aria-hidden="true"
        />
      )}
      <span>{message}</span>
    </div>
  )
}
