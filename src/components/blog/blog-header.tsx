'use client'

import Image from "next/image"
import { useState } from "react"
import { Calendar, Clock } from "lucide-react"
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
  const blurPlaceholder = getPlaceholderForType('blog')

  return (
    <div className="bg-white py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
          {/* Featured Image - Left Side (60% on large screens) */}
          <div className="lg:col-span-3 order-2 lg:order-1">
            <div className="relative aspect-[16/9] w-full rounded-lg overflow-hidden bg-gray-100">
              {featuredImage ? (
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
                  />
                </>
              ) : (
                <div className="flex items-center justify-center h-full bg-gradient-to-br from-blue-50 to-blue-100">
                  <div className="text-center p-8">
                    <div className="w-16 h-16 mx-auto mb-4 bg-blue-200 rounded-lg flex items-center justify-center">
                      <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <p className="text-sm text-blue-600 font-medium">Featured Article</p>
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