/**
 * Image Optimization Utilities
 *
 * Helper functions for generating optimized image URLs and responsive sources
 */

export interface ImageSize {
  width: number;
  height?: number;
}

export interface ResponsiveImageSource {
  src: string;
  type: string;
  sizes: string;
  srcset: string;
}

/**
 * Generate responsive image sources for picture element
 *
 * @param basePath - Base path to image (without extension)
 * @param sizes - Array of image widths to generate
 * @param format - Image format (webp, avif, jpg, png)
 * @returns Picture source string
 *
 * @example
 * const sources = generateResponsiveSources('/images/hero', [640, 1024, 1920], 'webp');
 * // Returns: "/images/hero-640.webp 640w, /images/hero-1024.webp 1024w, ..."
 */
export function generateResponsiveSources(
  basePath: string,
  sizes: number[] = [640, 768, 1024, 1280, 1536, 1920],
  format: 'webp' | 'avif' | 'jpg' | 'png' = 'webp'
): string {
  return sizes
    .map(size => `${basePath}-${size}.${format} ${size}w`)
    .join(', ');
}

/**
 * Generate sizes attribute for responsive images
 *
 * @param breakpoints - Breakpoint configuration
 * @returns Sizes string
 *
 * @example
 * const sizes = generateSizes({
 *   mobile: '100vw',
 *   tablet: '50vw',
 *   desktop: '33vw'
 * });
 * // Returns: "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
 */
export function generateSizes(breakpoints: {
  mobile?: string;
  tablet?: string;
  desktop?: string;
  largeDesktop?: string;
}): string {
  const sizes: string[] = [];

  if (breakpoints.mobile) {
    sizes.push(`(max-width: 768px) ${breakpoints.mobile}`);
  }

  if (breakpoints.tablet) {
    sizes.push(`(max-width: 1024px) ${breakpoints.tablet}`);
  }

  if (breakpoints.largeDesktop) {
    sizes.push(`(max-width: 1536px) ${breakpoints.desktop || '50vw'}`);
  }

  sizes.push(breakpoints.desktop || '33vw');

  return sizes.join(', ');
}

/**
 * Calculate aspect ratio padding
 *
 * @param width - Image width
 * @param height - Image height
 * @returns CSS padding-bottom percentage
 *
 * @example
 * const paddingBottom = calculateAspectRatio(16, 9);
 * // Returns: 56.25 (%)
 */
export function calculateAspectRatio(width: number, height: number): number {
  return (height / width) * 100;
}

/**
 * Generate blur-up placeholder data URL
 *
 * Creates a tiny blurred version of the image for instant loading
 *
 * @param imageSrc - Path to original image
 * @returns Data URL or undefined
 */
export async function generateBlurPlaceholder(
  imageSrc: string
): Promise<string | undefined> {
  try {
    // This would typically use sharp on the server side
    // For client-side, we'll use a simple colored placeholder
    return 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9IiNlNWU1ZTUiLz48L3N2Zz4=';
  } catch {
    return undefined;
  }
}

/**
 * Detect WebP support
 *
 * @returns Promise resolving to boolean
 */
export async function supportsWebP(): Promise<boolean> {
  if (typeof window === 'undefined') return false;

  return new Promise(resolve => {
    const webP = new Image();
    webP.onload = webP.onerror = () => {
      resolve(webP.height === 1);
    };
    webP.src =
      'data:image/webp;base64,UklGRiQAAABXRUJQVlA4IBgAAAAwAQCdASoBAAEAAwA0JaQAA3AA/vuUAAA=';
  });
}

/**
 * Detect AVIF support
 *
 * @returns Promise resolving to boolean
 */
export async function supportsAVIF(): Promise<boolean> {
  if (typeof window === 'undefined') return false;

  return new Promise(resolve => {
    const avif = new Image();
    avif.onload = avif.onerror = () => {
      resolve(avif.height === 1);
    };
    avif.src =
      'data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAAB0AAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAIAAAACAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQ0MAAAAABNjb2xybmNseAACAAIAAYAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAACVtZGF0EgAKCBgANogQEAwgMg8f8D///8WfhwB8+ErK42A=';
  });
}

/**
 * Get optimal image format based on browser support
 *
 * @returns Promise resolving to 'avif' | 'webp' | 'fallback'
 */
export async function getOptimalFormat(): Promise<
  'avif' | 'webp' | 'fallback'
> {
  if (await supportsAVIF()) return 'avif';
  if (await supportsWebP()) return 'webp';
  return 'fallback';
}

/**
 * Preload critical images
 *
 * @param images - Array of image URLs to preload
 * @param priority - Fetch priority ('high' | 'low' | 'auto')
 */
export function preloadImages(
  images: string[],
  priority: 'high' | 'low' | 'auto' = 'auto'
): void {
  if (typeof window === 'undefined') return;

  images.forEach(src => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = src;
    if (priority !== 'auto') {
      link.setAttribute('fetchpriority', priority);
    }
    document.head.appendChild(link);
  });
}

/**
 * Generate image loader for Next.js Image component
 * with format detection
 *
 * @returns Loader function
 */
export function createImageLoader() {
  return ({ src, width }: { src: string; width: number }) => {
    // If it's already an optimized path, return as-is
    if (src.includes('/images-optimized/')) {
      return src;
    }

    // Otherwise, use the Next.js optimization API
    return `${src}?w=${width}&q=85`;
  };
}

/**
 * Image quality presets
 */
export const IMAGE_QUALITY = {
  LOW: 60,
  MEDIUM: 75,
  HIGH: 85,
  ULTRA: 95,
} as const;

/**
 * Common responsive breakpoints
 */
export const BREAKPOINTS = {
  mobile: 640,
  tablet: 768,
  laptop: 1024,
  desktop: 1280,
  wide: 1536,
  ultrawide: 1920,
} as const;

/**
 * Default image sizes for common use cases
 */
export const IMAGE_SIZES = {
  avatar: [64, 128, 256],
  thumbnail: [200, 400, 600],
  card: [400, 600, 800],
  hero: [1024, 1280, 1536, 1920],
  fullBleed: [1280, 1536, 1920, 2560, 3840],
} as const;
