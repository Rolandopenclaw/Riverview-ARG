'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Building2 } from 'lucide-react'
import type { CountyData } from '@/lib/counties-data'
import { getPlaceholderForType, blurUpAnimation } from '@/lib/blur-placeholder'

interface CourthouseImageProps {
  src?: string
  alt?: string
  county: CountyData
  className?: string
  priority?: boolean
}

/**
 * CourthouseImage Component
 *
 * Displays courthouse images with Next.js Image optimization and lazy loading.
 * Falls back to a placeholder if no image is provided.
 *
 * Performance optimizations:
 * - Progressive image loading with blur-up effect
 * - Next.js Image optimization (WebP/AVIF formats)
 * - Lazy loading for performance (except priority images)
 * - Aspect ratio preservation to prevent CLS
 * - Responsive sizing for different viewports
 * - Placeholder fallback with county name
 * - Loading skeleton with blur-up animation
 * - Error handling with graceful fallback
 * - Accessibility compliance with descriptive alt text
 * - fetchpriority for above-fold images
 * - Async decoding for non-blocking rendering
 */
export function CourthouseImage({
  src,
  alt,
  county,
  className = '',
  priority = false
}: CourthouseImageProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  // Extract county name for alt text (remove "County" suffix if present to avoid duplication)
  const countyName = county.name.replace(/ County$/, '')
  const defaultAlt = `${countyName} County Courthouse`
  const imageAlt = alt || defaultAlt

  // Generate blur placeholder
  const blurPlaceholder = getPlaceholderForType('courthouse')

  // If no image source or error occurred, show WebP placeholder with error announcement
  if (!src || hasError) {
    return (
      <div className={`relative overflow-hidden rounded-lg ${className}`} style={{ aspectRatio: '16/9', minHeight: '300px' }}>
        <Image
          src="/county-placeholder.webp"
          alt={`${imageAlt} - Generic courthouse placeholder image`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover"
          priority={priority}
          fetchPriority={priority ? 'high' : 'auto'}
        />
        {hasError && (
          <div
            className="absolute inset-0 flex items-center justify-center bg-black/50"
            role="alert"
            aria-live="polite"
            aria-atomic="true"
          >
            <p className="text-white text-sm font-medium px-4 py-2 bg-black/70 rounded">
              Image unavailable
            </p>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className={`relative overflow-hidden rounded-lg ${className}`} style={{ aspectRatio: '16/9' }}>
      {/* Blur-up placeholder - maintains aspect ratio to prevent CLS */}
      {isLoading && (
        <div
          className={`absolute inset-0 bg-gradient-to-br from-blue-100 to-blue-200 ${blurUpAnimation.loading} ${blurUpAnimation.placeholder}`}
          style={{
            backgroundImage: `url(${blurPlaceholder})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <Building2 className="absolute inset-0 m-auto h-12 w-12 text-blue-300 opacity-50" aria-hidden="true" />
        </div>
      )}

      {/* Optimized Next.js Image with blur-up effect */}
      <Image
        src={src}
        alt={imageAlt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className={`object-cover transition-all duration-500 ease-in-out ${isLoading ? 'opacity-0' : 'opacity-100'}`}
        style={{
          filter: isLoading ? 'blur(10px)' : 'blur(0)',
          transform: isLoading ? 'scale(1.05)' : 'scale(1)'
        }}
        priority={priority}
        fetchPriority={priority ? 'high' : 'auto'}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => {
          // Small delay for smooth transition
          setTimeout(() => setIsLoading(false), 100)
        }}
        onError={() => {
          setIsLoading(false)
          setHasError(true)
        }}
      />
    </div>
  )
}
