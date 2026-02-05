# Reduced Motion Support - Feature #92

## Overview

This document describes the implementation of comprehensive reduced motion support for the Riverview Assets Recovery website, ensuring accessibility for users with vestibular disorders, motion sensitivity, or other motion-related needs.

## WCAG Compliance

**WCAG 2.1 Success Criterion 2.3.3: Animation from Interactions**
- Motion can be disabled unless essential to functionality
- Users must be able to disable animation
- Implementation respects OS-level preferences

## Implementation Strategy

### 1. CSS Media Queries (globals.css)

#### Global Rules
```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    transition-duration: 0.01ms !important;
    transition-delay: 0.01ms !important;
    animation-duration: 0.01ms !important;
    animation-delay: 0.01ms !important;
    animation-iteration-count: 1 !important;
  }
}
```

**Why 0.01ms instead of 0?**
- Prevents CSS parsing errors in some browsers
- Effectively instant for human perception
- Maintains functionality without visible motion

#### Component-Specific Rules

**Skip Links**
- Instant appearance instead of slide-down animation
- Maintains accessibility without motion

**Loading States (Shimmer)**
- Static placeholder instead of animated shimmer
- Maintains loading state indication

**Scroll Banner**
- Static instead of continuously scrolling
- Content remains visible

**Focus Transitions**
- Instant color changes
- Maintains visibility without motion

**Theme Transitions**
- Instant color switching
- No fade animations

### 2. Custom React Hooks

#### useReducedMotion()

Detects OS-level motion preference with change listener:

```typescript
const prefersReducedMotion = useReducedMotion();
```

**Returns:**
- `true` if user prefers reduced motion
- `false` if motion is acceptable
- Automatically updates when OS setting changes

**Usage:**
```typescript
const prefersReducedMotion = useReducedMotion();

return (
  <motion.div
    animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
  />
);
```

#### useReducedMotionValue()

Returns one of two values based on motion preference:

```typescript
const duration = useReducedMotionValue(0, 0.5);
const easing = useReducedMotionValue('linear', 'ease-in-out');
```

**Parameters:**
1. `reducedValue` - Value to use when motion is reduced
2. `animatedValue` - Value to use when motion is acceptable

### 3. Component Updates

#### PageTransition (Already Compliant)
- Uses `useEffect` to check `prefers-reduced-motion`
- Disables animations with media query match
- Falls back to plain `<div>` for reduced motion

#### SuccessMicroAnimation (Updated)

**CheckmarkSuccess:**
- With motion: Spring scale + rotate animation
- Without motion: Instant appearance, static checkmark

**PulseSuccess:**
- With motion: Expanding ring animation
- Without motion: No ring, instant color change

**ConfettiSuccess:**
- With motion: Particle burst animation
- Without motion: Component returns `null` (no render)

**ShimmerSuccess:**
- With motion: Gradient sweep animation
- Without motion: No shimmer effect

**SparkleSuccess:**
- With motion: Rotating sparkle icons
- Without motion: Component returns `null`

**BounceSuccess:**
- With motion: Scale bounce animation
- Without motion: No scale animation

**FormSuccessAnimation:**
- With motion: Fade + slide animation
- Without motion: Instant appearance

**SearchSuccess:**
- With motion: Scale + fade + flash
- Without motion: Instant appearance

#### AnimatedCounter (Updated)

**With Motion:**
- Counts up from 0 to final value over 2 seconds
- Uses `requestAnimationFrame` for smooth animation
- Ease-out cubic function for natural deceleration

**Without Motion:**
- Displays final number immediately
- No counting animation
- Same final visual result

## Testing

### Manual Testing with DevTools

**Chrome/Edge:**
1. Open DevTools (F12 or Cmd+Option+I)
2. Open Command Palette (Cmd+Shift+P)
3. Type "Rendering"
4. Select "Show Rendering"
5. Check "Emulate CSS media feature prefers-reduced-motion: reduce"
6. Refresh page and verify all animations stop

**Firefox:**
1. Open DevTools (F12)
2. Open Style Editor
3. Toggle @media simulation
4. Select "prefers-reduced-motion: reduce"

**Safari:**
1. Enable Developer Menu (Preferences → Advanced)
2. Develop → Enter Responsive Design Mode
3. No built-in reduced motion emulation
4. Use OS settings instead

### OS-Level Testing

**macOS:**
1. System Preferences → Accessibility → Display
2. Check "Reduce motion"
3. Refresh browser

**Windows:**
1. Settings → Ease of Access → Display
2. Turn off "Show animations in Windows"
3. Refresh browser

**iOS:**
1. Settings → Accessibility → Motion
2. Enable "Reduce Motion"
3. Refresh Safari

**Android:**
1. Settings → Accessibility → Remove animations
2. Refresh Chrome

### Test Page

Visit `/test-reduced-motion` to see:
1. Hook detection status
2. Animated counter behavior
3. All success animation variants
4. Form success messages
5. CSS transitions
6. Essential feedback without motion
7. Verification checklist

## Essential Feedback Without Motion

All interactive elements provide feedback without relying on motion:

**Buttons:**
- Instant color changes on hover
- Instant state changes on click
- No scale or bounce animations

**Links:**
- Instant color changes
- Instant text decoration

**Forms:**
- Instant validation feedback
- Instant success/error messages
- No slide or fade animations

**Loading States:**
- Static placeholders
- Text indicators
- No spinning or shimmering

**Navigation:**
- Instant scroll to anchors
- No smooth scrolling
- Instant page transitions

## Browser Support

**Full Support:**
- Chrome 74+
- Firefox 63+
- Safari 10.1+
- Edge 79+
- iOS Safari 10.3+
- Chrome for Android

**Fallback:**
- Older browsers ignore media queries
- Animations play normally
- No errors or broken functionality

## Performance Impact

**With Reduced Motion:**
- Faster page load (no animation calculations)
- Lower CPU usage
- Better battery life on mobile
- Reduced memory allocation

**Without Reduced Motion:**
- Normal performance
- Animations use hardware acceleration
- Minimal impact on modern devices

## Accessibility Improvements

**Vestibular Disorders:**
- Prevents dizziness from animations
- Eliminates motion sickness triggers
- Reduces cognitive load

**Motion Sensitivity:**
- Removes distracting animations
- Improves focus on content
- Reduces anxiety

**Performance Needs:**
- Faster interactions on low-end devices
- Reduced data usage
- Better battery life

## Code Examples

### Example 1: Conditional Animation

```typescript
import { useReducedMotion } from '@/hooks/use-reduced-motion';

function MyComponent() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.5
      }}
    >
      Content
    </motion.div>
  );
}
```

### Example 2: Skip Animation Entirely

```typescript
import { useReducedMotion } from '@/hooks/use-reduced-motion';

function MyComponent() {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div>Static Content</div>;
  }

  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      Animated Content
    </motion.div>
  );
}
```

### Example 3: Essential Feedback Without Motion

```typescript
function Button() {
  return (
    <button
      className="px-4 py-2 bg-primary text-white rounded transition-colors"
      // With reduced motion, transition-duration is 0.01ms
      // Instant color change provides feedback without motion
    >
      Click Me
    </button>
  );
}
```

## Future Considerations

### Potential Enhancements
1. User preference toggle in settings (override OS preference)
2. Per-component motion controls
3. Gradual motion reduction (not all-or-nothing)
4. Custom motion profiles (minimal, moderate, full)

### Monitoring
- Track reduced motion usage analytics
- Monitor user feedback on motion preferences
- A/B test animation effectiveness

### Maintenance
- Keep new animations compliant
- Test with each release
- Update documentation as needed

## Related Features

- **Feature #26**: Smooth scroll (respects reduced motion)
- **Feature #50**: Animation duration tokens
- **Feature #77**: Page transitions (already compliant)
- **Feature #84**: Dark mode transitions (updated)

## Resources

- [WCAG 2.1 Success Criterion 2.3.3](https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions)
- [MDN: prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)
- [Web.dev: Accessibility for Animations](https://web.dev/animations-and-accessibility/)
- [Smashing Magazine: Designing Safer Web Animation For Motion Sensitivity](https://www.smashingmagazine.com/2022/03/safer-web-animation-for-motion-sensitivity/)

## Changelog

**2025-02-05**
- ✅ Created useReducedMotion and useReducedMotionValue hooks
- ✅ Added comprehensive CSS media queries to globals.css
- ✅ Updated all success-microanimation variants
- ✅ Updated AnimatedCounter component
- ✅ Created test page at /test-reduced-motion
- ✅ Verified PageTransition already compliant
- ✅ Documented implementation decisions

## Contact

For questions or issues related to reduced motion support, please contact the development team or refer to this documentation.
