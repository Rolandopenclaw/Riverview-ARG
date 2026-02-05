'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Building2 } from 'lucide-react'

interface CourthouseImageProps {
  src?: string
  alt: string
  countyName: string
  className?: string
  priority?: boolean
}

/**
 * CourthouseImage Component
 *
 * Displays courthouse images with Next.js Image optimization and lazy loading.
 * Falls back to a placeholder if no image is provided.
 *
 * Features:
 * - Next.js Image optimization (WebP/AVIF formats)
 * - Lazy loading for performance
 * - Responsive sizing
 * - Placeholder fallback with county name
 * - Loading skeleton
 * - Error handling with graceful fallback
 * - Accessibility compliance with descriptive alt text
 */
export function CourthouseImage({
  src,
  alt,
  countyName,
  className = '',
  priority = false
}: CourthouseImageProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  // If no image source or error occurred, show placeholder with error announcement
  if (!src || hasError) {
    return (
      <div
        className={`bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center ${className}`}
        role="img"
        aria-label={`${alt} - Image not available`}
      >
        <div className="text-center p-8" role="alert" aria-live="assertive" aria-atomic="true">
          <Building2 className="h-16 w-16 text-blue-400 mx-auto mb-4" aria-hidden="true" />
          <p className="text-blue-600 font-medium">{countyName}</p>
          <p className="text-blue-500 text-sm mt-2">Courthouse</p>
        </div>
      </div>
    )
  }

  return (
    <div className={`relative overflow-hidden rounded-lg bg-gray-100 ${className}`}>
      {/* Loading skeleton */}
      {isLoading && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center">
          <Building2 className="h-12 w-12 text-gray-400" aria-hidden="true" />
        </div>
      )}

      {/* Optimized Next.js Image */}
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className={`object-cover transition-opacity duration-300 ${isLoading ? 'opacity-0' : 'opacity-100'}`}
        priority={priority}
        onLoad={() => setIsLoading(false)}
        onError={() => {
          setIsLoading(false)
          setHasError(true)
        }}
      />
    </div>
  )
}
