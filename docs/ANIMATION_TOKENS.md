# Animation Duration Tokens - Feature #50

## Overview

This document describes the animation duration token system implemented in Feature #50. These tokens ensure consistent motion timing throughout the Riverview Assets Recovery application.

## Duration Tokens

### Primary Animation Durations (Feature #50 Requirements)

| Token | Value | Usage | Examples |
|-------|-------|-------|----------|
| `--duration-fast` | 150ms | Hover states, focus interactions | Button hovers, link color changes |
| `--duration-base` | 300ms | Base animations, slide-ins | Mobile menu slide-in, backdrop fade |
| `--duration-slow` | 500ms | Complex animations | Multi-element transitions |

### Legacy Duration Tokens (Maintained for Backward Compatibility)

| Token | Value | Usage | Status |
|-------|-------|-------|--------|
| `--duration-instant` | 100ms | Instant feedback | Legacy support |
| `--duration-normal` | 200ms | Default transitions | Legacy support |
| `--duration-slowest` | 1000ms | Page transitions | Special cases |

## Easing Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--ease-linear` | `linear` | Constant speed motion |
| `--ease-in` | `cubic-bezier(0.4, 0, 1, 1)` | Slow start, quick end |
| `--ease-out` | `cubic-bezier(0, 0, 0.2, 1)` | Quick start, slow end (most common) |
| `--ease-in-out` | `cubic-bezier(0.4, 0, 0.2, 1)` | Slow start and end |
| `--ease-bounce` | `cubic-bezier(0.68, -0.55, 0.265, 1.55)` | Bouncy effect |

## Combined Transition Tokens

Pre-combined tokens for convenience:

| Token | Value | Usage |
|-------|-------|-------|
| `--transition-instant` | `100ms ease-out` | Instant feedback |
| `--transition-fast` | `150ms ease-out` | Hover states |
| `--transition-base` | `300ms ease-out` | Base animations (Feature #50) |
| `--transition-normal` | `200ms ease-out` | Default transitions |
| `--transition-slow` | `500ms ease-in-out` | Complex animations (Feature #50) |

## Usage Guidelines

### When to Use Each Duration

#### `--duration-fast` (150ms)
- **Use for**: Micro-interactions, hover states, focus transitions
- **Examples**:
  - Button hover color changes
  - Link underlines
  - Focus ring transitions
  - Input border color changes

```css
.button {
  transition: color var(--duration-fast) var(--ease-out);
}
```

#### `--duration-base` (300ms)
- **Use for**: Standard UI transitions, slide-ins, fade-ins
- **Examples**:
  - Mobile menu slide-in
  - Modal backdrop fade
  - Tooltip appearance
  - Dropdown menu animations
  - Skip link position change

```css
.mobile-menu {
  transition: transform var(--duration-base) var(--ease-out);
}

.backdrop {
  animation: fadeIn var(--duration-base) var(--ease-out);
}
```

#### `--duration-slow` (500ms)
- **Use for**: Complex animations, large element movements
- **Examples**:
  - Page transitions
  - Multi-element coordinated animations
  - Complex state changes
  - Large component load animations

```css
.page-transition {
  transition: opacity var(--duration-slow) var(--ease-in-out),
              transform var(--duration-slow) var(--ease-in-out);
}
```

### Easing Function Guidelines

#### `--ease-out` (Default)
- **Most common choice** - Quick start, smooth finish
- **Use for**: Most UI interactions, hovers, button clicks
- **Feels**: Natural and responsive

#### `--ease-in`
- **Use for**: Elements leaving the screen
- **Examples**: Closing modals, dismissing toasts
- **Feels**: Element accelerates away

#### `--ease-in-out`
- **Use for**: Large movements, complex animations
- **Examples**: Page transitions, large component slides
- **Feels**: Smooth and deliberate

#### `--ease-linear`
- **Use for**: Continuous animations, progress bars
- **Examples**: Loading spinners, scroll indicators
- **Feels**: Mechanical and constant

## Accessibility Considerations

### Reduced Motion Support

Always respect user's motion preferences:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

### Animation Duration Best Practices

- **Keep it short**: Most animations should be ≤ 300ms
- **Avoid long animations**: Only use 500ms+ for complex multi-element transitions
- **Test with reduced motion**: Ensure animations can be disabled
- **Provide feedback**: Fast animations (150ms) for immediate user feedback

## Implementation Examples

### Button Hover (Fast)
```css
.button {
  transition: all var(--duration-fast) var(--ease-out);
}

.button:hover {
  transform: scale(1.05);
  box-shadow: var(--elevation-md);
}
```

### Mobile Menu Slide-In (Base)
```css
.mobile-menu {
  transform: translateX(100%);
  transition: transform var(--duration-base) var(--ease-out);
}

.mobile-menu.open {
  transform: translateX(0);
}
```

### Backdrop Fade (Base)
```css
.backdrop {
  animation: fadeIn var(--duration-base) var(--ease-out);
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
```

### Modal Animation (Slow)
```css
.modal {
  opacity: 0;
  transform: scale(0.95) translateY(20px);
  transition: opacity var(--duration-slow) var(--ease-in-out),
              transform var(--duration-slow) var(--ease-in-out);
}

.modal.visible {
  opacity: 1;
  transform: scale(1) translateY(0);
}
```

## Migration Checklist

All hardcoded animation durations have been migrated to tokens:

- ✅ `src/app/globals.css` - Skip link, focus transitions, backdrop fade
- ✅ `src/styles/chat-widget.css` - Chat widget animations
- ✅ `src/components/chat/RiverviewChatWidget.tsx` - Chat widget inline styles

## Testing

Verify animations feel smooth and natural:
1. Test hover interactions (should feel instant with 150ms)
2. Test mobile menu slide-in (should feel smooth with 300ms)
3. Test complex transitions (should feel deliberate with 500ms)
4. Test with `prefers-reduced-motion` (animations should be disabled)
5. Verify no janky or distracting animations

## Related Features

- **Feature #28**: Mobile menu slide-in animation (uses `--duration-base`)
- **Feature #20**: Focus indicators (uses `--duration-instant`)
- **Feature #45**: Design token system foundation

## Files Modified

- `src/app/globals.css` - Added `--duration-base` token, migrated hardcoded values
- `src/styles/chat-widget.css` - Migrated all transition durations
- `src/components/chat/RiverviewChatWidget.tsx` - Migrated chat widget durations

## Token Location

All animation tokens are defined in `/src/app/globals.css` in the `:root` selector within the "ANIMATION TOKENS" section (lines 249-268).
