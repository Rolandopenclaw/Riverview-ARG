# Design Token System Documentation

**Feature #45: Comprehensive Design Token System with CSS Custom Properties**

## Overview

This document describes the design token system used in the riverview-assets-recovery application. Design tokens are single sources of truth for design values (colors, spacing, typography, etc.) that make it easy to maintain consistency and make system-wide changes.

## Benefits

- **Consistency**: Use the same values everywhere
- **Maintainability**: Update in one place, changes apply everywhere
- **Scalability**: Easy to extend with new tokens
- **Developer Experience**: Intellisense-friendly naming
- **Performance**: Native CSS custom properties (no runtime cost)
- **Accessibility**: Semantic naming and rem-based typography

## Token Categories

### 1. Color Tokens (`--color-*`)

Colors use HSL format for easy manipulation. Values are stored as H, S, L components (without the `hsl()` wrapper) to allow for opacity adjustments.

#### Semantic Colors

```css
/* Primary Brand Color */
--color-primary: 221.2 83.2% 53.3%;           /* #3b82f6 - Brand blue */
--color-primary-hover: 221.2 83.2% 47.1%;     /* Darker blue for hover */
--color-primary-light: 221.2 83.2% 90%;       /* Very light blue for backgrounds */
--color-primary-foreground: 210 40% 98%;      /* White text on primary */

/* Accent/Success Color */
--color-accent: 142.1 76.2% 36.3%;            /* #10b981 - Success green */
--color-accent-hover: 142.1 76.2% 31.4%;
--color-accent-foreground: 0 0% 100%;

/* Warning Color */
--color-warning: 38.9 92.1% 50.2%;            /* #f59e0b - Amber */
--color-warning-hover: 38.9 92.1% 45.1%;
--color-warning-foreground: 0 0% 100%;

/* Destructive/Error Color */
--color-destructive: 0 84.2% 60.2%;           /* #ef4444 - Error red */
--color-destructive-hover: 0 84.2% 55.1%;
--color-destructive-foreground: 0 0% 98%;
```

#### Neutral Colors

```css
--color-background: 0 0% 100%;                /* Pure white */
--color-foreground: 222.2 84% 4.9%;           /* Almost black for text */
--color-muted: 210 40% 96.1%;                 /* Light gray for backgrounds */
--color-muted-foreground: 215.4 16.3% 46.9%;  /* Medium gray for secondary text */
--color-border: 214.3 31.8% 91.4%;            /* Light gray for borders */
```

#### Usage Examples

```css
/* In CSS */
.button {
  background: hsl(var(--color-primary));
  color: hsl(var(--color-primary-foreground));
}

.button:hover {
  background: hsl(var(--color-primary-hover));
}

/* With opacity */
.button.disabled {
  background: hsl(var(--color-primary) / 0.5);  /* 50% opacity */
}
```

```tsx
/* In JSX/Tailwind */
<button className="bg-primary text-primary-foreground hover:bg-primary-hover">
  Click me
</button>
```

---

### 2. Spacing Tokens (`--spacing-*`)

Spacing follows an 8px base unit scale for consistent visual rhythm.

#### Scale

```css
--spacing-0: 0;
--spacing-px: 1px;
--spacing-0_5: 2px;          /* Half unit */
--spacing-1: 4px;            /* 0.5x base unit */
--spacing-2: 8px;            /* 1x base unit */
--spacing-3: 12px;           /* 1.5x base unit */
--spacing-4: 16px;           /* 2x base unit */
--spacing-5: 20px;           /* 2.5x base unit */
--spacing-6: 24px;           /* 3x base unit */
--spacing-8: 32px;           /* 4x base unit */
--spacing-10: 40px;          /* 5x base unit */
--spacing-12: 48px;          /* 6x base unit */
--spacing-16: 64px;          /* 8x base unit */
--spacing-20: 80px;          /* 10x base unit */
--spacing-24: 96px;          /* 12x base unit */
--spacing-32: 128px;         /* 16x base unit */
--spacing-40: 160px;         /* 20x base unit */
--spacing-48: 192px;         /* 24x base unit */
--spacing-64: 256px;         /* 32x base unit */
```

#### Usage Examples

```css
/* In CSS */
.card {
  padding: var(--spacing-6);
  margin-bottom: var(--spacing-4);
  gap: var(--spacing-2);
}
```

```tsx
/* In JSX/Tailwind */
<div className="p-6 mb-4 gap-2">
  Content
</div>

/* Using custom spacing value */
<div style={{ padding: 'var(--spacing-10)' }}>
  Content
</div>
```

---

### 3. Typography Tokens (`--font-size-*`, `--font-weight-*`, etc.)

Typography uses a modular scale based on major third (1.250). All sizes use `rem` units for accessibility (respects user's browser settings).

#### Font Sizes

```css
--font-size-xs: 0.75rem;     /* 12px - Small labels */
--font-size-sm: 0.875rem;    /* 14px - Secondary text */
--font-size-base: 1rem;      /* 16px - Body text (browser default) */
--font-size-lg: 1.125rem;    /* 18px - Emphasized text */
--font-size-xl: 1.25rem;     /* 20px - Small headings */
--font-size-2xl: 1.5rem;     /* 24px - Medium headings */
--font-size-3xl: 1.875rem;   /* 30px - Large headings */
--font-size-4xl: 2.25rem;    /* 36px - XL headings */
--font-size-5xl: 3rem;       /* 48px - Hero headings */
--font-size-6xl: 3.75rem;    /* 60px - Display headings */
```

#### Font Weights

```css
--font-weight-light: 300;
--font-weight-normal: 400;
--font-weight-medium: 500;
--font-weight-semibold: 600;
--font-weight-bold: 700;
--font-weight-extrabold: 800;
```

#### Line Heights

```css
--line-height-tight: 1.25;      /* For headings */
--line-height-snug: 1.375;      /* For subheadings */
--line-height-normal: 1.5;      /* For body text */
--line-height-relaxed: 1.625;   /* For readable paragraphs */
--line-height-loose: 2;         /* For single-line text */
```

#### Letter Spacing

```css
--letter-spacing-tighter: -0.05em;
--letter-spacing-tight: -0.025em;
--letter-spacing-normal: 0;
--letter-spacing-wide: 0.025em;
--letter-spacing-wider: 0.05em;
--letter-spacing-widest: 0.1em;
```

#### Usage Examples

```css
/* In CSS */
.heading {
  font-size: var(--font-size-3xl);
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-tight);
  letter-spacing: var(--letter-spacing-tight);
}
```

```tsx
/* In JSX/Tailwind */
<h1 className="text-3xl font-bold leading-tight tracking-tight">
  Heading
</h1>
```

---

### 4. Elevation Tokens (`--elevation-*`)

Elevation tokens create visual hierarchy through depth. Higher elevation = stronger shadow = closer to viewer.

```css
--elevation-none: none;
--elevation-sm: 0 1px 3px 0 rgb(0 0 0 / 0.1),
                0 1px 2px -1px rgb(0 0 0 / 0.1);
--elevation-md: 0 4px 6px -1px rgb(0 0 0 / 0.1),
                0 2px 4px -2px rgb(0 0 0 / 0.1);
--elevation-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1),
                0 4px 6px -4px rgb(0 0 0 / 0.1);
--elevation-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1),
                0 8px 10px -6px rgb(0 0 0 / 0.1);
--elevation-2xl: 0 25px 50px -12px rgb(0 0 0 / 0.25);
--elevation-inner: inset 0 2px 4px 0 rgb(0 0 0 / 0.05);
```

#### Usage Examples

```css
/* In CSS */
.card {
  box-shadow: var(--elevation-md);
}

.card:hover {
  box-shadow: var(--elevation-lg);
}
```

```tsx
/* In JSX/Tailwind */
<div className="shadow-md hover:shadow-lg transition-shadow">
  Card content
</div>
```

---

### 5. Animation Tokens (`--duration-*`, `--ease-*`)

Animation tokens ensure consistent motion timing.

#### Durations

```css
--duration-instant: 100ms;           /* Instant feedback */
--duration-fast: 150ms;              /* Hover states, focus */
--duration-normal: 200ms;            /* Default transitions */
--duration-slow: 300ms;              /* Slide-in animations */
--duration-slower: 500ms;            /* Complex animations */
--duration-slowest: 1000ms;          /* Page transitions */
```

#### Easing Functions

```css
--ease-linear: linear;
--ease-in: cubic-bezier(0.4, 0, 1, 1);
--ease-out: cubic-bezier(0, 0, 0.2, 1);
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
--ease-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55);
```

#### Combined Transitions

```css
--transition-fast: var(--duration-fast) var(--ease-out);
--transition-normal: var(--duration-normal) var(--ease-out);
--transition-slow: var(--duration-slow) var(--ease-in-out);
```

#### Usage Examples

```css
/* In CSS */
.button {
  transition: background var(--transition-fast);
}

.modal {
  animation: fade-in var(--duration-slow) var(--ease-in-out);
}
```

```tsx
/* In JSX/Tailwind */
<button className="transition-fast duration-fast ease-out">
  Hover me
</button>
```

---

### 6. Border Radius Tokens (`--radius-*`)

Border radius tokens create rounded corners.

```css
--radius-none: 0;
--radius-sm: 2px;
--radius-base: 4px;
--radius-md: 6px;
--radius-lg: 8px;
--radius-xl: 12px;
--radius-2xl: 16px;
--radius-3xl: 24px;
--radius-full: 9999px;              /* Pill shape */
```

#### Usage Examples

```css
/* In CSS */
.button {
  border-radius: var(--radius-lg);
}

.avatar {
  border-radius: var(--radius-full);
}
```

```tsx
/* In JSX/Tailwind */
<button className="rounded-lg">
  Button
</button>

<div className="rounded-full w-10 h-10">
  Avatar
</div>
```

---

### 7. Z-Index Tokens (`--z-index-*`)

Z-index tokens manage stacking context. Higher values = closer to viewer = stacked on top.

```css
--z-index-base: 0;
--z-index-dropdown: 1000;
--z-index-sticky: 1100;
--z-index-fixed: 1200;
--z-index-modal-backdrop: 1300;
--z-index-modal: 1400;
--z-index-popover: 1500;
--z-index-tooltip: 1600;
--z-index-skip-link: 9999;          /* Highest for accessibility */
```

#### Usage Examples

```css
/* In CSS */
.header {
  position: sticky;
  top: 0;
  z-index: var(--z-index-sticky);
}

.modal {
  z-index: var(--z-index-modal);
}
```

```tsx
/* In JSX/Tailwind */
<header className="sticky top-0 z-sticky">
  Header
</header>

<div className="fixed z-modal">
  Modal
</div>
```

---

## Best Practices

### 1. Use Semantic Token Names

❌ **Don't:**
```css
.button {
  background: hsl(221.2 83.2% 53.3%);  /* Magic number */
}
```

✅ **Do:**
```css
.button {
  background: hsl(var(--color-primary));
}
```

### 2. Tailwind Classes vs CSS Custom Properties

**Use Tailwind classes for:**
- Spacing, colors, typography (already integrated with design tokens)
- Responsive design (responsive modifiers)
- Utility-first approach

**Use CSS custom properties for:**
- Component-specific values not in Tailwind
- Dynamic values (JavaScript can update CSS variables)
- Complex calculations

```tsx
/* ✅ Good: Use Tailwind when possible */
<div className="p-6 bg-primary text-primary-foreground">
  Content
</div>

/* ✅ Good: Use CSS variables for custom values */
<div style={{
  padding: 'var(--spacing-10)',
  boxShadow: 'var(--elevation-lg)',
  transition: 'var(--transition-normal)'
}}>
  Content
</div>
```

### 3. Extending the Token System

When adding new tokens:

1. **Follow naming conventions**: Use kebab-case with consistent prefixes
2. **Document in this file**: Add to the appropriate category section
3. **Update Tailwind config** (if needed): Add to `tailwind.config.ts`
4. **Use semantic names**: Prefer `--color-primary` over `--color-blue`

Example:
```css
/* In globals.css */
:root {
  --color-info: 199 89% 48%;  /* New semantic color */
}
```

```typescript
/* In tailwind.config.ts */
colors: {
  info: 'hsl(var(--color-info))',
}
```

### 4. Dark Mode Support

For dark mode, add tokens to a `.dark` selector:

```css
.dark {
  --color-background: 222.2 84% 4.9%;
  --color-foreground: 210 40% 98%;
  /* ... other dark mode overrides */
}
```

### 5. JavaScript Integration

You can update CSS variables via JavaScript:

```typescript
// Update a token dynamically
document.documentElement.style.setProperty('--color-primary', '200 100% 50%');

// Get current token value
const primaryColor = getComputedStyle(document.documentElement)
  .getPropertyValue('--color-primary');
```

---

## Migration Guide

### Migrating Existing Code

**Before:**
```tsx
<div className="bg-blue-500 p-4 shadow-md">
  <p className="text-lg font-semibold">
    Heading
  </p>
</div>
```

**After:**
```tsx
<div className="bg-primary p-6 shadow-md">
  <p className="text-lg font-semibold">
    Heading
  </p>
</div>
```

### Component Example

```tsx
// Card component using design tokens
function Card({ title, description }) {
  return (
    <div
      className="bg-card text-card-foreground rounded-xl shadow-md p-6 hover:shadow-lg transition-normal"
      style={{
        transition: 'var(--transition-normal)'
      }}
    >
      <h3 className="text-xl font-bold mb-4">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}
```

---

## Reference

### Token Quick Reference

| Category | Token Example | Value | Usage |
|----------|---------------|-------|-------|
| Color | `--color-primary` | `221.2 83.2% 53.3%` | Brand elements |
| Spacing | `--spacing-4` | `16px` | Padding, margins, gaps |
| Typography | `--font-size-lg` | `1.125rem` | Large text |
| Elevation | `--elevation-md` | `0 4px 6px...` | Card shadows |
| Animation | `--duration-normal` | `200ms` | Transitions |
| Radius | `--radius-lg` | `8px` | Rounded corners |
| Z-Index | `--z-index-modal` | `1400` | Stacking context |

---

## Related Files

- **Token Definitions**: `src/app/globals.css`
- **Tailwind Integration**: `tailwind.config.ts`
- **Implementation**: Various component files

## Questions?

Refer to the [Feature #45 implementation](../claude-progress.txt) for implementation details.
