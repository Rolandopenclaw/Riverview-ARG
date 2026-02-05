# A/B Testing Framework Guide

## Overview

This application includes a lightweight, privacy-friendly A/B testing framework built with:
- **Zero external dependencies** - Uses localStorage and crypto API
- **Consistent user assignment** - Same user always sees the same variant
- **Analytics integration** - Tracks assignments and conversions in Google Analytics 4
- **Developer-friendly** - Easy to set up new experiments and variants

## Features

- ✅ **Persistent assignments** - Users see the same variant across sessions
- ✅ **Automatic tracking** - Assignments and conversions tracked in GA4
- ✅ **React components** - Simple component-based API
- ✅ **Debug tools** - Development mode shows active experiments
- ✅ **Privacy-first** - No external tracking services required

## Quick Start

### 1. Basic Usage with Components

```tsx
import { ABTestedComponent } from '@/components/ab-testing'

function MyComponent() {
  return (
    <ABTestedComponent
      experimentName="hero-cta-text"
      variants={{
        control: <Button>Default CTA</Button>,
        'variant-a': <Button>Variant A</Button>,
        'variant-b': <Button>Variant B</Button>,
      }}
      fallback={<Button>Default CTA</Button>}
    />
  )
}
```

### 2. Using the Hook

```tsx
import { useABTest } from '@/components/ab-testing'

function MyComponent() {
  const { variant, isInExperiment, trackConversion } = useABTest('hero-cta-text')

  const handleClick = () => {
    // Track conversion when user takes action
    trackConversion('button-click', 100) // conversionType, value?
  }

  if (!isInExperiment) {
    return <Button onClick={handleClick}>Default</Button>
  }

  return (
    <Button onClick={handleClick}>
      {variant === 'variant-a' ? 'Variant A' : 'Variant B'}
    </Button>
  )
}
```

### 3. Conditional Rendering

```tsx
import { ShowForVariant } from '@/components/ab-testing'

function MyComponent() {
  return (
    <div>
      <ShowForVariant experimentName="hero-cta-text" variant="variant-a">
        <SpecialVariantA />
      </ShowForVariant>

      <ShowForVariant experimentName="hero-cta-text" variant="variant-b">
        <SpecialVariantB />
      </ShowForVariant>
    </div>
  )
}
```

## Setting Up Experiments

### 1. Define Your Experiment

Edit `/src/lib/ab-testing.ts` and add your experiment:

```typescript
export const DEFAULT_EXPERIMENTS: ExperimentConfig = {
  'my-experiment': {
    name: 'my-experiment',
    variants: ['control', 'variant-a', 'variant-b'],
    percentage: 100, // Roll out to 100% of users
  },
}
```

### 2. Implement Variants

Create your component with variant content:

```tsx
<ABTestedComponent
  experimentName="my-experiment"
  variants={{
    control: <ControlVersion />,
    'variant-a': <VariantA />,
    'variant-b': <VariantB />,
  }}
/>
```

### 3. Track Conversions

When users complete a conversion action:

```typescript
import { trackConversion } from '@/lib/ab-testing'

// Example: Form submission
const handleSubmit = () => {
  trackConversion('my-experiment', 'form-submit')

  // ... rest of submission logic
}

// Example: Purchase
const handlePurchase = (amount: number) => {
  trackConversion('my-experiment', 'purchase', amount)
}
```

## Configuration Options

### Experiment Settings

```typescript
interface Experiment {
  name: string;           // Unique identifier for the experiment
  variants: string[];     // Array of variant names
  percentage: number;     // 0-100, what % of users see this experiment
  startDate?: string;     // ISO date string when experiment starts
  endDate?: string;       // ISO date string when experiment ends
}
```

### Example Experiments

```typescript
// 50/50 split test
'cta-button-test': {
  name: 'cta-button-test',
  variants: ['control', 'variant'],
  percentage: 50,
}

// 3-way test rolled out to all users
'headline-test': {
  name: 'headline-test',
  variants: ['control', 'variant-a', 'variant-b', 'variant-c'],
  percentage: 100,
}

// Progressive rollout (start with 10%)
'new-feature': {
  name: 'new-feature',
  variants: ['enabled', 'disabled'],
  percentage: 10, // Only 10% see the new feature
}
```

## Tracking & Analytics

### Automatic Events

The framework automatically sends these GA4 events:

**Assignment Event:**
```typescript
gtag('event', 'ab_test_assignment', {
  experiment_name: 'hero-cta-text',
  variant: 'variant-a',
  non_interaction: true,
})
```

**Conversion Event:**
```typescript
gtag('event', 'ab_test_conversion', {
  experiment_name: 'hero-cta-text',
  variant: 'variant-a',
  conversion_type: 'button-click',
  value: 100,
})
```

### Manual Tracking

```typescript
import { trackExperimentAssignment, trackConversion } from '@/lib/ab-testing'

// Manual assignment tracking
trackExperimentAssignment('custom-experiment', 'control')

// Manual conversion tracking
trackConversion('custom-experiment', 'signup', 1)
```

## Debugging

### Development Mode

In development, you'll see:

1. **Console logs** showing assignments:
   ```
   [A/B Test] Assigned to hero-cta-text: variant-a
   ```

2. **Debug panel** in bottom-right corner showing active experiments

### Debug Component

```tsx
import { ABTestDebug } from '@/components/ab-testing'

function App() {
  return (
    <>
      <YourApp />
      {process.env.NODE_ENV === 'development' && <ABTestDebug />}
    </>
  )
}
```

### Override Variants (for testing)

```typescript
import { setVariant } from '@/lib/ab-testing'

// Force a specific variant
setVariant('hero-cta-text', 'variant-a')

// Reset to normal behavior
setVariant('hero-cta-text', null)
```

### Reset All Assignments

```typescript
import { resetAllAssignments } from '@/lib/ab-testing'

resetAllAssignments()
```

## Advanced Usage

### Feature Flags

Use A/B testing for feature flags:

```tsx
const { variant } = useABTest('new-feature-flag')

return (
  <div>
    {variant === 'enabled' ? <NewFeature /> : <OldFeature />}
  </div>
)
```

### Multi-Armed Bandit (Manual)

Track conversion rates and adjust:

```typescript
// After collecting data, adjust percentages
'ongoing-experiment': {
  name: 'ongoing-experiment',
  variants: ['winner', 'loser'],
  percentage: 80, // 80% see winner, 20% see loser
}
```

### Server-Side Rendering

The framework handles SSR correctly:

```tsx
// No hydration mismatch
const { variant, isClient } = useABTest('experiment')

if (!isClient) {
  return <Skeleton /> // Server render
}

return <div>{variant} content</div>
```

## Best Practices

### 1. Start Small
- Begin with 10-20% of users
- Monitor for errors
- Gradually increase to 100%

### 2. Clear Hypothesis
- Define what you're testing
- Set success metrics
- Document expected outcome

### 3. Track Conversions
- Always track conversion events
- Use meaningful conversion types
- Include value when applicable

### 4. Run Long Enough
- Minimum 1 week
- ideally 2-4 weeks
- Account for weekly patterns

### 5. Statistical Significance
- Use proper sample sizes
- Don't stop too early
- Consider effect size

## Example Experiments

### Test 1: CTA Button Text

**Hypothesis:** "Check Your Eligibility" will get more clicks than "Find Your State"

```tsx
<ABTestedComponent
  experimentName="hero-cta-text"
  variants={{
    control: <Button>Find Your State</Button>,
    'variant-a': <Button>Check Your Eligibility</Button>,
    'variant-b': <Button>Start Recovery Now</Button>,
  }}
/>
```

**Track:** Click events on each variant

### Test 2: Form Layout

**Hypothesis:** Multi-step form will have higher completion rate

```tsx
<ABTestedComponent
  experimentName="form-layout"
  variants={{
    control: <SingleStepForm />,
    'variant-a': <MultiStepForm />,
  }}
/>
```

**Track:** Form completion events

### Test 3: Trust Badge Display

**Hypothesis:** Showing trust badges near CTA increases conversions

```tsx
<ABTestedComponent
  experimentName="trust-badge-placement"
  variants={{
    control: <CTAWithoutBadges />,
    'variant-a': <CTAWithBadges />,
  }}
/>
```

**Track:** Form submission rate

## Analyzing Results

### Google Analytics 4

1. Go to **Explore** → **Create Exploration**
2. Create **Segment** for each variant:
   - `Event param / variant = "control"`
   - `Event param / variant = "variant-a"`
3. Compare conversion rates between segments

### Custom Dashboard

Create a GA4 dashboard with:
- **Metric:** `event_count` for `ab_test_conversion`
- **Dimension:** `custom_event:variant`
- **Filter:** `event_name = ab_test_conversion`

## API Reference

### Components

- `ABTestedComponent` - Wrapper for variant content
- `useABTest` - Hook for A/B test state
- `ShowForVariant` - Conditional rendering
- `ABTestDebug` - Development debug panel

### Functions

- `assignVariant(experimentName)` - Get user's variant
- `getVariant(experimentName)` - Read current variant
- `setVariant(experimentName, variant)` - Override variant
- `resetAllAssignments()` - Clear all assignments
- `trackConversion(experimentName, type, value?)` - Track conversion
- `getUserId()` - Get user ID for testing

## Troubleshooting

### Issue: Variants not showing

**Solution:** Check that experiment is defined in `DEFAULT_EXPERIMENTS`

### Issue: Hydration mismatch error

**Solution:** Use `isClient` flag before rendering variant content

### Issue: Not tracking conversions

**Solution:** Ensure GA4 is initialized and `trackConversion` is called

### Issue: Seeing same variant every time

**Solution:** Clear localStorage or use different user ID

## Migration from Other Tools

### From Optimizely

```typescript
// Before (Optimizely)
const { variation } = useDecision('experiment-key')

// After (our framework)
const { variant } = useABTest('experiment-key')
```

### From Google Optimize

```typescript
// Before (Google Optimize)
// Google handled automatically

// After (our framework)
<ABTestedComponent
  experimentName="experiment-key"
  variants={...}
/>
```

## Support

For issues or questions:
1. Check console for debug logs
2. Use `ABTestDebug` component to inspect state
3. Review GA4 events in Realtime view
4. Check localStorage for assignments

## License

Internal use - Riverview Assets Recovery
