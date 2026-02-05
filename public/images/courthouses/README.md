# Courthouse Images Directory

This directory contains courthouse images for county pages.

## Current Status

Due to copyright and licensing restrictions, actual courthouse photos are not included in the repository.

## Alternative Solutions

1. **Placeholder Service**: The CourthouseImage component automatically falls back to a beautiful placeholder with the county name when images are missing.

2. **Stock Photo Services**: Consider using:
   - Unsplash (free, high-quality)
   - Pexels (free, commercial use)
   - Shutterstock (paid, extensive library)

3. **Custom Photography**: Take original photos of courthouses for a unique touch.

## Implementation

The CourthouseImage component (src/components/county/CourthouseImage.tsx) handles missing images gracefully:
- Shows a gradient placeholder with county name
- Displays a Building2 icon from lucide-react
- Announces "Image not available" to screen readers
- Maintains layout stability

## Adding Images

To add courthouse images:
1. Place JPG/PNG files in this directory
2. Name them consistently: `{county-slug}-courthouse.jpg`
3. Update the county data in src/lib/counties-data.ts with the imageUrl property

Example:
```typescript
courthouse: {
  imageUrl: "/images/courthouses/miami-dade-county-courthouse.jpg"
}
```
