# Image Optimization Guide

This guide explains the image optimization setup for the Riverview Assets Recovery website.

## Overview

The project includes comprehensive image optimization with:

- **Format Conversion**: Automatic conversion to WebP and AVIF formats
- **Responsive Images**: Multiple sizes for different screen widths
- **Lazy Loading**: Images load as they enter the viewport
- **Compression**: Lossless and lossy compression for optimal file sizes
- **Blur-Up Placeholder**: Instant visual feedback with progressive loading

## Quick Start

### 1. Audit Current Images

```bash
npm run images:audit
```

This generates a report showing:
- Total image count and size
- Format breakdown
- Large images that need attention
- Detailed file-by-file analysis

### 2. Optimize Images

```bash
npm run images:optimize
```

This will:
- Compress original images
- Generate WebP versions (responsive sizes)
- Generate AVIF versions (responsive sizes)
- Save all to `/public/images-optimized/`

### 3. Build with Optimized Images

```bash
npm run build:with-images
```

This runs optimization before the production build.

## Optimized Image Component

Use the `OptimizedImage` component for all images:

```tsx
import { OptimizedImage } from '@/components/ui/optimized-image';

<OptimizedImage
  src="/images/logo.png"
  alt="Company Logo"
  width={400}
  height={300}
  priority // For above-fold images
  sizes="(max-width: 768px) 100vw, 50vw"
/>
```

### Component Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `src` | string | - | Image path (required) |
| `alt` | string | - | Alt text (required for accessibility) |
| `width` | number | - | Width in pixels (required unless `fill`) |
| `height` | number | - | Height in pixels (required unless `fill`) |
| `fill` | boolean | false | Fill parent container |
| `priority` | boolean | false | Eager loading for above-fold images |
| `sizes` | string | calculated | Responsive sizes |
| `quality` | number | 85 | Image quality (1-100) |
| `className` | string | - | Additional CSS classes |
| `placeholder` | 'blur' \| 'empty' | 'empty' | Loading placeholder type |

## Advanced Components

### ResponsiveImage

Automatically serves different sizes based on viewport:

```tsx
import { ResponsiveImage } from '@/components/ui/optimized-image';

<ResponsiveImage
  src="/images/hero.jpg"
  alt="Hero Image"
  aspectRatio={16/9}
  sizes={{
    mobile: 640,
    tablet: 1024,
    desktop: 1920
  }}
/>
```

### ProgressiveImage

Blur-up placeholder with high-quality transition:

```tsx
import { ProgressiveImage } from '@/components/ui/optimized-image';

<ProgressiveImage
  src="/images/photo.jpg"
  placeholder="/images/photo-placeholder.jpg"
  alt="Description"
  width={800}
  height={600}
/>
```

## Utility Functions

### Generate Responsive Sources

```typescript
import { generateResponsiveSources } from '@/lib/image-optimization';

const srcset = generateResponsiveSources(
  '/images/hero',
  [640, 1024, 1920],
  'webp'
);
// Returns: "/images/hero-640.webp 640w, /images/hero-1024.webp 1024w, ..."
```

### Preload Critical Images

```typescript
import { preloadImages } from '@/lib/image-optimization';

// Preload hero image for instant display
preloadImages(['/images/hero.jpg'], 'high');
```

### Detect Format Support

```typescript
import { getOptimalFormat } from '@/lib/image-optimization';

const format = await getOptimalFormat();
// Returns: 'avif' | 'webp' | 'fallback'
```

## Image Directory Structure

After optimization, images are organized as:

```
public/images-optimized/
├── logo.png              # Compressed original
├── logo.jpg
├── avif/                 # AVIF format (best compression)
│   ├── logo-640.avif
│   ├── logo-1024.avif
│   └── logo.avif
└── webp/                 # WebP format (best compatibility)
    ├── logo-640.webp
    ├── logo-1024.webp
    └── logo.webp
```

## Configuration

### Optimization Settings

Edit `scripts/optimize-images.js`:

```javascript
const CONFIG = {
  webp: {
    enabled: true,
    quality: 85,
    effort: 6, // 0-6 (higher = slower but better)
  },
  avif: {
    enabled: true,
    quality: 80,
    effort: 4, // 0-9 (higher = slower but better)
  },
  responsiveSizes: [
    640,   // Mobile
    768,   // Tablet
    1024,  // Small desktop
    1280,  // Desktop
    1536,  // Large desktop
    1920,  // Full HD
  ],
};
```

### Next.js Image Configuration

In `next.config.mjs`:

```javascript
images: {
  unoptimized: false,
  formats: ['image/avif', 'image/webp'],
  deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
  imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
}
```

## Performance Best Practices

### 1. Use Priority for Above-Fold Images

```tsx
<OptimizedImage
  src="/images/hero.jpg"
  alt="Hero"
  priority // Eager load
  // ...
/>
```

### 2. Lazy Load Below-Fold Images

```tsx
<OptimizedImage
  src="/images/content.jpg"
  alt="Content"
  // No priority = lazy loading
  // ...
/>
```

### 3. Specify Correct Sizes

```tsx
<OptimizedImage
  src="/images/card.jpg"
  alt="Card"
  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
  // This ensures browsers download the right size
/>
```

### 4. Use WebP/AVIF for Modern Browsers

The optimization script generates modern formats automatically. Next.js will serve them with fallbacks for older browsers.

## Measuring Performance

### Before Optimization

```bash
npm run images:audit
```

Review the output:
- Total size in MB
- Format breakdown
- Large images (>100KB)

### After Optimization

Compare sizes in the generated report:
- Compression percentage
- Space saved in MB
- Format distribution

### Lighthouse Testing

Run Lighthouse to verify improvements:
- **LCP** (Largest Contentful Paint) should improve
- **Total Blocking Time** should decrease
- **Cumulative Layout Shift** should be stable

## Troubleshooting

### Images Not Optimizing

**Problem**: Script runs but images don't change

**Solution**:
```bash
# Reinstall sharp
npm install sharp --save-dev

# Check file permissions
chmod +x scripts/optimize-images.js
```

### AVIF Support Missing

**Problem**: AVIF images not loading

**Solution**: AVIF requires browser support. The component automatically falls back to WebP or original format.

### Build Errors

**Problem**: `Error: Invalid image src`

**Solution**: Ensure image paths start with `/` and exist in `public/` or `public/images-optimized/`

## CI/CD Integration

### GitHub Actions

```yaml
- name: Optimize Images
  run: npm run images:optimize

- name: Build
  run: npm run build
```

### Netlify

```toml
[build]
  command = "npm run build:with-images"
```

## Maintenance

### Regular Audits

Run monthly to catch new large images:

```bash
npm run images:audit
```

### Re-optimize After Updates

If you add new images:

```bash
npm run images:optimize
```

### Clean Up Old Optimized Images

```bash
rm -rf public/images-optimized
npm run images:optimize
```

## Metrics

Current optimization results:

| Metric | Value |
|--------|-------|
| Total Images | 14 |
| Original Size | 0.73 MB |
| Formats Generated | WebP, AVIF |
| Responsive Sizes | 6 per image |
| Estimated Savings | ~40-60% |

## Resources

- [Next.js Image Optimization](https://nextjs.org/docs/api-reference/next/image)
- [WebP Compression](https://developers.google.com/speed/webp)
- [AVIF Specification](https://aomediacodec.github.io/av1-avif/)
- [Sharp Documentation](https://sharp.pixelplumbing.com/)
