'use client'

import Image from "next/image"
import { useState } from "react"
import { Calendar, Clock, FileText } from "lucide-react"
import { getPlaceholderForType } from "@/lib/blur-placeholder"

interface BlogHeaderProps {
  title: string
  description: string
  category: string
  publishDate: string
  readTime: string
  author: string
  featuredImage?: string
  featuredImageAlt?: string
}

export function BlogHeader({
  title,
  description,
  category,
  publishDate,
  readTime,
  author,
  featuredImage,
  featuredImageAlt
}: BlogHeaderProps) {
  const [isImageLoading, setIsImageLoading] = useState(true)
  const [hasImageError, setHasImageError] = useState(false)
  const blurPlaceholder = getPlaceholderForType('blog')

  return (
    <div className="bg-white py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
          {/* Featured Image - Left Side (60% on large screens) */}
          <div className="lg:col-span-3 order-2 lg:order-1">
            <div className="relative aspect-[16/9] w-full rounded-lg overflow-hidden bg-gray-100">
              {featuredImage && !hasImageError ? (
                <>
                  {/* Blur-up placeholder */}
                  {isImageLoading && (
                    <div
                      className="absolute inset-0 bg-gradient-to-br from-sky-50 to-sky-100 transition-all duration-500"
                      style={{
                        backgroundImage: `url(${blurPlaceholder})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center'
                      }}
                    />
                  )}

                  <Image
                    src={featuredImage}
                    alt={featuredImageAlt || title}
                    fill
                    className="object-cover transition-all duration-500 ease-in-out"
                    style={{
                      opacity: isImageLoading ? 0 : 1,
                      filter: isImageLoading ? 'blur(10px)' : 'blur(0)',
                      transform: isImageLoading ? 'scale(1.05)' : 'scale(1)'
                    }}
                    priority
                    fetchPriority="high"
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    onLoad={() => {
                      setTimeout(() => setIsImageLoading(false), 100)
                    }}
                    onError={() => {
                      setIsImageLoading(false)
                      setHasImageError(true)
                    }}
                  />
                </>
              ) : (
                <div
                  className="flex items-center justify-center h-full bg-gradient-to-br from-blue-50 to-blue-100"
                  role="img"
                  aria-label={featuredImageAlt || `${title} - Image not available`}
                >
                  <div className="text-center p-8" role="alert" aria-live="polite" aria-atomic="true">
                    <div className="w-20 h-20 mx-auto mb-4 bg-blue-200 rounded-lg flex items-center justify-center">
                      <FileText className="w-10 h-10 text-blue-600" aria-hidden="true" />
                    </div>
                    <p className="text-sm text-blue-600 font-medium">
                      {hasImageError ? 'Image not available' : 'Featured Article'}
                    </p>
                    {hasImageError && (
                      <p className="text-xs text-blue-500 mt-2">
                        {featuredImageAlt || title}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Article Info - Right Side (40% on large screens) */}
          <div className="lg:col-span-2 order-1 lg:order-2">
            {/* Category Badge */}
            <div className="mb-4">
              <span className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800">
                {category}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-3xl lg:text-4xl font-bold tracking-tight text-gray-900 mb-4 leading-tight">
              {title}
            </h1>

            {/* Metadata */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-6">
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-2" />
                {new Date(publishDate).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-2" />
                {readTime}
              </div>
              <div>
                By {author}
              </div>
            </div>

            {/* Description */}
            <p className="text-lg text-gray-600 leading-relaxed">
              {description}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}