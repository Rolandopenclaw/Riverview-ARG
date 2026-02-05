/**
 * Blur Placeholder Utilities
 *
 * Generates blur-up placeholders for progressive image loading.
 * Since Next.js image optimization is disabled (unoptimized: true),
 * we use a custom blur-up implementation with CSS blur filters.
 */

/**
 * Generate a blur data URL placeholder
 * This creates a tiny blurred version of the image for smooth loading
 */
export function generateBlurPlaceholder(
  width: number = 10,
  height: number = 10,
  color: string = '#e5e7eb'
): string {
  // Create a simple SVG placeholder with blur effect
  const svg = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="${color}"/>
      <rect width="100%" height="100%" fill="url(#gradient)"/>
      <defs>
        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${color}" stop-opacity="0.8"/>
          <stop offset="100%" stop-color="${adjustColor(color, -10)}" stop-opacity="0.9"/>
        </linearGradient>
      </defs>
    </svg>
  `.trim()

  return `data:image/svg+xml;base64,${btoa(svg)}`
}

/**
 * Adjust color brightness for gradient effect
 */
function adjustColor(color: string, amount: number): string {
  const hex = color.replace('#', '')
  const num = parseInt(hex, 16)
  const r = Math.min(255, Math.max(0, (num >> 16) + amount))
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0x00FF) + amount))
  const b = Math.min(255, Math.max(0, (num & 0x0000FF) + amount))
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`
}

/**
 * Get a color-based blur placeholder based on image type
 */
export function getPlaceholderForType(type: 'courthouse' | 'blog' | 'hero' | 'general'): string {
  const colors = {
    courthouse: '#dbeafe', // blue-100
    blog: '#f0f9ff',       // sky-50
    hero: '#e0f2fe',       // sky-100
    general: '#f3f4f6'     // gray-100
  }
  return generateBlurPlaceholder(10, 10, colors[type])
}

/**
 * CSS class string for blur-up animation
 */
export const blurUpAnimation = {
  placeholder: 'transition-all duration-500 ease-in-out',
  loaded: 'blur-0 scale-100',
  loading: 'blur-2xl scale-105'
}
