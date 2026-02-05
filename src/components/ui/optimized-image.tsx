'use client';

import Image from 'next/image';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface OptimizedImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  fill?: boolean;
  sizes?: string;
  quality?: number;
  placeholder?: 'blur' | 'empty';
  blurDataURL?: string;
}

/**
 * OptimizedImage Component
 *
 * Provides optimized image loading with:
 * - AVIF/WebP format support with fallback
 * - Responsive images with srcset
 * - Lazy loading by default
 * - Blur-up placeholder effect
 * - Progressive loading
 *
 * @example
 * <OptimizedImage
 *   src="/images/logo.png"
 *   alt="Company Logo"
 *   width={400}
 *   height={300}
 *   sizes="(max-width: 768px) 100vw, 50vw"
 * />
 */
export function OptimizedImage({
  src,
  alt,
  width,
  height,
  className,
  priority = false,
  fill = false,
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw',
  quality = 85,
  placeholder = 'empty',
  blurDataURL,
}: OptimizedImageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  // Handle error state
  const handleError = () => {
    setError(true);
    setIsLoading(false);
  };

  const handleLoad = () => {
    setIsLoading(false);
  };

  // Error fallback
  if (error) {
    return (
      <div
        className={cn(
          'bg-muted flex items-center justify-center',
          className
        )}
        style={{ width, height }}
        role="img"
        aria-label={alt}
      >
        <span className="text-muted-foreground text-sm">Image not available</span>
      </div>
    );
  }

  return (
    <div className={cn('relative overflow-hidden', className)}>
      <Image
        src={src}
        alt={alt}
        width={fill ? undefined : width}
        height={fill ? undefined : height}
        fill={fill}
        sizes={sizes}
        quality={quality}
        priority={priority}
        placeholder={placeholder}
        blurDataURL={blurDataURL}
        loading={priority ? 'eager' : 'lazy'}
        className={cn(
          'transition-opacity duration-300',
          isLoading ? 'opacity-0' : 'opacity-100'
        )}
        onLoad={handleLoad}
        onError={handleError}
        // Ensure proper decoding
        decoding="async"
      />

      {/* Loading skeleton */}
      {isLoading && placeholder === 'blur' && (
        <div
          className={cn(
            'absolute inset-0 bg-muted animate-pulse',
            'transition-opacity duration-300',
            !isLoading && 'opacity-0'
          )}
          aria-hidden="true"
        />
      )}
    </div>
  );
}

/**
 * ProgressiveImage Component
 *
 * Displays a low-quality placeholder first, then transitions to high-quality
 *
 * @example
 * <ProgressiveImage
 *   src="/images/photo.jpg"
 *   alt="Description"
 *   width={800}
 *   height={600}
 *   placeholder="/images/photo-placeholder.jpg"
 * />
 */
interface ProgressiveImageProps extends OptimizedImageProps {
  placeholder: string;
}

export function ProgressiveImage({
  src,
  alt,
  width,
  height,
  className,
  placeholder,
  sizes,
}: ProgressiveImageProps) {
  const [imgSrc, setImgSrc] = useState(placeholder);

  return (
    <OptimizedImage
      src={imgSrc}
      alt={alt}
      width={width}
      height={height}
      className={className}
      sizes={sizes}
      quality={90}
      placeholder="blur"
      blurDataURL={placeholder}
      onLoad={() => {
        if (imgSrc === placeholder) {
          setImgSrc(src);
        }
      }}
    />
  );
}

/**
 * ResponsiveImage Component
 *
 * Automatically serves different image sizes based on viewport
 *
 * @example
 * <ResponsiveImage
 *   src="/images/hero.jpg"
 *   alt="Hero Image"
 *   aspectRatio={16/9}
 *   sizes={{
 *     mobile: 640,
 *     tablet: 1024,
 *     desktop: 1920
 *   }}
 * />
 */
interface ResponsiveImageProps {
  src: string;
  alt: string;
  aspectRatio?: number;
  sizes?: {
    mobile?: number;
    tablet?: number;
    desktop?: number;
  };
  className?: string;
  priority?: boolean;
}

export function ResponsiveImage({
  src,
  alt,
  aspectRatio,
  sizes: sizeBreakpoints,
  className,
  priority = false,
}: ResponsiveImageProps) {
  // Calculate sizes string for srcset
  const sizesProp = sizeBreakpoints
    ? `(max-width: 768px) ${sizeBreakpoints.mobile || 640}px, ` +
      `(max-width: 1024px) ${sizeBreakpoints.tablet || 1024}px, ` +
      `${sizeBreakpoints.desktop || 1924}px`
    : undefined;

  return (
    <OptimizedImage
      src={src}
      alt={alt}
      fill={true}
      sizes={sizesProp}
      className={className}
      priority={priority}
      style={{
        aspectRatio: aspectRatio ? aspectRatio.toString() : undefined,
      }}
    />
  );
}

export default OptimizedImage;
