# Spacing Scale Documentation

## Overview

This project uses a strict spacing scale based on an 8px base unit system to ensure visual consistency and rhythm throughout the application. All spacing values must use predefined tokens from this scale - arbitrary pixel values are not allowed.

## Spacing Scale Values

The spacing scale is defined in `/src/app/globals.css` using CSS custom properties and mapped to Tailwind utilities in `/tailwind.config.ts`.

### Available Spacing Tokens

| Token Name | Pixel Value | Tailwind Class | Use Case |
|-----------|-------------|----------------|----------|
| `--spacing-0` | 0px | `p-0`, `m-0`, `gap-0` | No spacing |
| `--spacing-px` | 1px | `px` | Hairline borders |
| `--spacing-0_5` | 2px | `p-0_5`, `m-0_5` | Half spacing |
| `--spacing-1` | 4px | `p-1`, `m-1`, `gap-1` | 0.5x base unit |
| `--spacing-2` | 8px | `p-2`, `m-2`, `gap-2` | 1x base unit |
| `--spacing-3` | 12px | `p-3`, `m-3`, `gap-3` | 1.5x base unit |
| `--spacing-4` | 16px | `p-4`, `m-4`, `gap-4` | 2x base unit |
| `--spacing-5` | 20px | `p-5`, `m-5`, `gap-5` | 2.5x base unit |
| `--spacing-6` | 24px | `p-6`, `m-6`, `gap-6` | 3x base unit |
| `--spacing-8` | 32px | `p-8`, `m-8`, `gap-8` | 4x base unit |
| `--spacing-10` | 40px | `p-10`, `m-10`, `gap-10` | 5x base unit |
| `--spacing-12` | 48px | `p-12`, `m-12`, `gap-12` | 6x base unit |
| `--spacing-16` | 64px | `p-16`, `m-16`, `gap-16` | 8x base unit |
| `--spacing-20` | 80px | `p-20`, `m-20`, `gap-20` | 10x base unit |
| `--spacing-24` | 96px | `p-24`, `m-24`, `gap-24` | 12x base unit |
| `--spacing-32` | 128px | `p-32`, `m-32`, `gap-32` | 16x base unit |
| `--spacing-40` | 160px | `p-40`, `m-40`, `gap-40` | 20x base unit |
| `--spacing-48` | 192px | `p-48`, `m-48`, `gap-48` | 24x base unit |
| `--spacing-56` | 224px | `p-56`, `m-56`, `gap-56` | 28x base unit |
| `--spacing-64` | 256px | `p-64`, `m-64`, `gap-64` | 32x base unit |

### Semantic Spacing Tokens

| Token Name | Value | Use Case |
|-----------|-------|----------|
| `--container-padding` | 24px (spacing-6) | Standard container padding |
| `--section-spacing` | 80px (spacing-20) | Vertical spacing between sections |

## Usage Guidelines

### ✅ Correct Usage

```tsx
{/* Use spacing scale tokens */}
<div className="p-4">Padding 16px</div>
<div className="m-6">Margin 24px</div>
<div className="gap-2">Gap 8px</div>
<div className="space-y-4">Vertical space 16px</div>

{/* Shorthand utilities */}
<div className="px-4 py-2">Horizontal 16px, Vertical 8px</div>
<div className="mt-8 mb-4">Top 32px, Bottom 16px</div>
```

### ❌ Incorrect Usage

```tsx
{/* Arbitrary pixel values - NOT ALLOWED */}
<div className="p-[15px]">Arbitrary padding</div>
<div className="m-[72px]">Arbitrary margin</div>
<div className="gap-[10px]">Arbitrary gap</div>
<div className="mt-[100px]">Arbitrary top margin</div>
```

## Tailwind Utility Classes

### Padding

- `p-{n}` - All sides
- `px-{n}` - Horizontal (left/right)
- `py-{n}` - Vertical (top/bottom)
- `pt-{n}` - Top
- `pr-{n}` - Right
- `pb-{n}` - Bottom
- `pl-{n}` - Left

### Margin

- `m-{n}` - All sides
- `mx-{n}` - Horizontal (left/right)
- `my-{n}` - Vertical (top/bottom)
- `mt-{n}` - Top
- `mr-{n}` - Right
- `mb-{n}` - Bottom
- `ml-{n}` - Left

### Gap

- `gap-{n}` - Flex/Grid gap (all directions)
- `gap-x-{n}` - Horizontal gap
- `gap-y-{n}` - Vertical gap

### Space Between

- `space-x-{n}` - Horizontal space between children
- `space-y-{n}` - Vertical space between children

### Positioning

- `top-{n}`, `bottom-{n}`, `left-{n}`, `right-{n}` - Position offset
- `scroll-mt-{n}`, `scroll-ml-{n}`, etc. - Scroll margin offset

## Common Spacing Patterns

### Component Internal Spacing

```tsx
{/* Card component - internal padding */}
<Card className="p-6">
  <h2 className="mb-4">Title</h2>
  <p>Content</p>
</Card>
```

### Component External Spacing

```tsx
{/* Section spacing */}
<section className="mb-16">
  <h2 className="mb-6">Section Title</h2>
</section>
```

### Grid Layouts

```tsx
{/* Grid with consistent gap */}
<div className="grid grid-cols-3 gap-6">
  <Card>Item 1</Card>
  <Card>Item 2</Card>
  <Card>Item 3</Card>
</div>
```

### Flex Layouts

```tsx
{/* Flex with gap */}
<div className="flex gap-4">
  <Button>Button 1</Button>
  <Button>Button 2</Button>
</div>
```

### Form Spacing

```tsx
{/* Form elements with consistent spacing */}
<form className="space-y-4">
  <Input label="Email" />
  <Input label="Password" />
  <Button className="mt-6">Submit</Button>
</form>
```

## Why Use a Spacing Scale?

1. **Consistency**: Ensures visual rhythm throughout the application
2. **Maintainability**: Easier to make global spacing changes
3. **Accessibility**: Predictable spacing patterns improve user experience
4. **Performance**: Predefined values are more efficient than arbitrary values
5. **Design System**: Creates a unified design language

## ESLint Enforcement

The project includes ESLint rules that prevent arbitrary spacing values:

```json
{
  "rules": {
    "no-restricted-syntax": [
      "error",
      {
        "selector": "JSXAttribute[name=/className|class$/] > Literal[value=/.*\\[(p|m|px|py|pt|pb|pl|pr|mx|my|mt|mb|ml|mr|gap|space-(x|y)|top|bottom|left|right)-\\[\\d+px\\]\\].*/]",
        "message": "Use spacing scale tokens instead of arbitrary pixel values."
      }
    ]
  }
}
```

## Migration Guide

When refactoring existing code to use the spacing scale:

1. **Identify arbitrary values**: Look for `p-[Npx]`, `m-[Npx]`, etc.
2. **Find closest scale value**: Round to nearest spacing token
3. **Test visually**: Ensure layout remains consistent
4. **Document exceptions**: Only use custom values if absolutely necessary

Example:
```tsx
{/* Before */}
<div className="p-[15px] m-[72px]">Content</div>

{/* After - round to nearest scale value */}
<div className="p-4 m-16">Content</div>
```

## Special Cases

### When to Break the Rules

In rare cases, you may need spacing outside the scale:

1. **Precise alignment**: When aligning with external design systems
2. **Animation**: Specific animation distances
3. **Third-party components**: Integration requirements

For these cases, document the exception with a comment:

```tsx
{/* Custom spacing for precise alignment with Figma design */}
<div className="h-[101px]">Content</div>
```

## Related Documentation

- [Design Tokens Overview](/docs/DESIGN_TOKENS.md) - Complete design system
- [Typography Scale](/docs/TYPOGRAPHY.md) - Font size and line height scale
- [Color System](/docs/COLORS.md) - Color tokens and usage
- [Feature #45](/docs/features/45-design-tokens.md) - Design tokens implementation

## Changelog

### Feature #47 - Strict Spacing Scale Implementation

**Date**: February 5, 2026

**Changes**:
- Mapped all spacing utilities to CSS custom properties
- Added ESLint rules to enforce spacing scale
- Fixed arbitrary spacing values in existing code
- Created comprehensive documentation

**Files Modified**:
- `tailwind.config.ts` - Added spacing scale mapping
- `.eslintrc.json` - Added spacing validation rules
- `src/lib/markdown.tsx` - Fixed scroll-mt values
- `src/components/states/sticky-mobile-search.tsx` - Fixed top positioning

**Impact**:
- All spacing now uses consistent scale
- Improved code maintainability
- Better visual consistency
- ESLint prevents future violations
