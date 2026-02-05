# Performance Monitoring Guide

## Overview

This guide explains the performance monitoring system implemented for the Riverview Assets Recovery website. The system tracks Core Web Vitals and custom performance metrics to ensure optimal user experience.

## Features

- **Core Web Vitals Tracking**: LCP, FID, CLS, FCP, TTFB
- **Navigation Timing Metrics**: Detailed page load breakdown
- **Resource Timing Analysis**: Track slowest loading resources
- **Performance Budgets**: Monitor against industry thresholds
- **GA4 Integration**: Automatic event tracking
- **LocalStorage Persistence**: Metrics stored for debugging
- **Development Mode Logging**: Console output for debugging

## Installation

The performance monitoring system is already installed and integrated. Key dependencies:

```bash
npm install web-vitals --save
```

## Architecture

### Files Created

1. **`src/lib/performance.ts`** - Core performance monitoring library
   - Metric tracking functions
   - Performance budget checks
   - GA4 integration
   - Report generation

2. **`src/components/analytics/PerformanceTracker.tsx`** - React component
   - Automatic initialization
   - Custom hook for data access

3. **`src/app/test-performance/page.tsx`** - Test page
   - Real-time dashboard
   - Performance metrics visualization
   - Documentation and testing instructions

4. **`docs/PERFORMANCE-MONITORING-GUIDE.md`** - This documentation

## Core Web Vitals

### LCP (Largest Contentful Paint)

**What it measures**: Loading performance - the time it takes for the largest content element to render.

**Thresholds**:
- ✅ Good: ≤2.5s (2500ms)
- ⚠️ Needs Improvement: ≤4s (4000ms)
- ❌ Poor: >4s (4000ms)

**Optimization tips**:
- Optimize images (use WebP/AVIF, responsive sizes)
- Use Next.js Image component
- Lazy load below-fold content
- Minimize JavaScript bundle size
- Use CDN for static assets

### INP (Interaction to Next Paint)

**What it measures**: Interactivity - the time from user interaction to visual response. This replaces FID (First Input Delay) in modern web vitals.

**Thresholds**:
- ✅ Good: ≤200ms
- ⚠️ Needs Improvement: ≤500ms
- ❌ Poor: >500ms

**Optimization tips**:
- Minimize JavaScript execution time
- Code split your JavaScript
- Reduce main thread work
- Use web workers for heavy computation

### CLS (Cumulative Layout Shift)

**What it measures**: Visual stability - how much content shifts unexpectedly during load.

**Thresholds**:
- ✅ Good: ≤0.1
- ⚠️ Needs Improvement: ≤0.25
- ❌ Poor: >0.25

**Optimization tips**:
- Always include size attributes on images
- Reserve space for dynamic content
- Avoid inserting content above existing content
- Use CSS transforms for animations

### FCP (First Contentful Paint)

**What it measures**: Initial render - when the first content (text, image) is painted.

**Thresholds**:
- ✅ Good: ≤1.8s (1800ms)
- ⚠️ Needs Improvement: ≤3s (3000ms)
- ❌ Poor: >3s (3000ms)

**Optimization tips**:
- Remove render-blocking resources
- Minimize CSS bundle size
- Critical CSS inlining
- Server-side rendering (SSR)

### TTFB (Time to First Byte)

**What it measures**: Server response time - from request to first byte received.

**Thresholds**:
- ✅ Good: ≤800ms
- ⚠️ Needs Improvement: ≤1.8s (1800ms)
- ❌ Poor: >1.8s (1800ms)

**Optimization tips**:
- Use CDN for static content
- Enable compression (gzip/brotli)
- Optimize server code
- Use caching strategies
- Consider edge computing (Vercel Edge)

## Performance Budgets

The system tracks performance against these budgets:

```typescript
const PERFORMANCE_BUDGETS = {
  LCP: { good: 2500, poor: 4000 },
  INP: { good: 200, poor: 500 },  // Note: INP replaced FID
  CLS: { good: 0.1, poor: 0.25 },
  FCP: { good: 1800, poor: 3000 },
  TTFB: { good: 800, poor: 1800 },
  domContentLoaded: { good: 2000, poor: 4000 },
  loadComplete: { good: 3000, poor: 6000 },
};
```

## Usage

### Automatic Tracking

Performance tracking is automatic. The `PerformanceTracker` component in the root layout initializes all Core Web Vitals monitoring.

```tsx
// In src/app/layout.tsx
import { PerformanceTracker } from "@/components/analytics/PerformanceTracker";

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <PerformanceTracker />
      </body>
    </html>
  );
}
```

### Manual Custom Metrics

Track custom performance events:

```typescript
import { trackCustomEvent } from '@/lib/performance';

// Track form submission time
trackCustomEvent('form_submission', 1250, {
  formType: 'eligibility',
  success: true
});

// Track API call duration
trackCustomEvent('api_call', 450, {
  endpoint: '/api/submit',
  method: 'POST'
});
```

### Access Performance Data

```typescript
import {
  getPerformanceData,
  getStoredMetrics,
  checkPerformanceBudgets
} from '@/lib/performance';

// Get all performance data
const data = getPerformanceData();

// Get only metrics
const metrics = getStoredMetrics();

// Check budget compliance
const budgets = checkPerformanceBudgets();

console.log('Budgets passed:', budgets.passed);
```

### React Hook

```tsx
import { usePerformanceData } from '@/components/analytics/PerformanceTracker';

function MyComponent() {
  const { metrics, report, budgets } = usePerformanceData();

  return (
    <div>
      <p>Total metrics: {metrics.length}</p>
      <p>Budgets passed: {budgets.passed ? 'Yes' : 'No'}</p>
    </div>
  );
}
```

## Testing

### Test Page

Visit `/test-performance` to see:
- Real-time Core Web Vitals
- Navigation timing breakdown
- Resource timing analysis
- Performance budget status
- All metrics history

### Console Output

In development mode, metrics are logged to console:

```
[Performance] ✅ LCP: 1234.56ms (good)
[Performance] ⚠️ FID: 150.23ms (needs-improvement)
[Performance] ✅ CLS: 0.045 (good)
```

### GA4 Events

Metrics are automatically sent to GA4 as events:

```
Event Name: web_vitals
Parameters:
  - event_category: Performance
  - event_label: LCP
  - value: 1234
  - metric_rating: good
  - metric_url: https://...
```

View in GA4:
1. Go to Reports → Events
2. Search for "web_vitals"
3. Click to see parameter breakdown

### LocalStorage

Metrics are persisted in localStorage:
- Key: `performance-metrics`
- Format: JSON array of metrics
- Limit: Last 50 metrics

View in DevTools:
1. Open Application tab
2. Local Storage → your domain
3. Find `performance-metrics`

## Monitoring Over Time

### Setting Up Alerts

Configure GA4 alerts for poor performance:

1. Go to Admin → Custom Alerts
2. Create new alert
3. Condition: `web_vitals` event with `metric_rating` = `poor`
4. Set frequency and notification method

### Regular Audits

Run regular performance audits:

```bash
# Build production bundle
npm run build

# Test with Lighthouse
npx lighthouse https://your-domain.com --view

# Check bundle sizes
npm run build:with-images
```

### Track Trends

Monitor trends in GA4:

1. Go to Explore
2. Create new exploration
3. Metric: Event Count
4. Dimension: Event Name + metric_rating
5. Date range: Last 30 days
6. Filter: Event name = web_vitals

## Optimization Recommendations

Based on performance data, prioritize:

### High Priority (Poor Metrics)
- Optimize largest content element (LCP)
- Reduce JavaScript execution time (FID)
- Fix layout shifts (CLS)

### Medium Priority (Needs Improvement)
- Enable compression
- Use CDN for assets
- Optimize images
- Minimize CSS

### Low Priority (Good Metrics)
- Monitor trends
- A/B test optimizations
- Track new features

## Integration with PageSpeed Insights

While this system tracks real-user monitoring (RUM), Google PageSpeed Insights provides lab data:

1. Run PageSpeed Insights test: https://pagespeed.web.dev/
2. Compare with your RUM data
3. Identify discrepancies (lab vs. real-world)
4. Optimize based on both data sources

## Troubleshooting

### No Metrics Appearing

**Problem**: Test page shows "No metrics collected yet"

**Solutions**:
- Wait for full page load (metrics require interaction)
- Try clicking on the page to trigger FID
- Scroll to trigger CLS
- Check browser console for errors
- Verify PerformanceTracker is in layout.tsx

### GA4 Not Receiving Events

**Problem**: Events not appearing in GA4

**Solutions**:
- Check GA_MEASUREMENT_ID is set in .env.local
- Verify gtag is loaded (check DevTools Network tab)
- Check browser console for errors
- Ensure GA4 property is receiving data

### Poor Scores

**Problem**: All metrics showing "poor" rating

**Solutions**:
1. Check network speed (slow network = poor metrics)
2. Test on fast connection (wired, if possible)
3. Close other browser tabs
4. Test in incognito mode (no extensions)
5. Compare with PageSpeed Insights

## Best Practices

1. **Monitor in Production**: Development metrics are not representative
2. **Segment by Device**: Desktop vs. mobile metrics differ
3. **Track Over Time**: Look for trends, not snapshots
4. **Set Alerts**: Get notified of performance regressions
5. **Test After Changes**: Run test page after major updates
6. **Compare with Competitors**: Benchmark against industry standards

## API Reference

### Functions

#### `initPerformanceTracking()`
Initialize all Core Web Vitals tracking. Called automatically by PerformanceTracker.

#### `getPerformanceData(): PerformanceData`
Get complete performance data including metrics, report, budgets, and current performance.

#### `getStoredMetrics(): PerformanceMetric[]`
Get all metrics from memory store.

#### `getStoredMetricsFromStorage(): PerformanceMetric[]`
Get all metrics from localStorage.

#### `clearStoredMetrics(): void`
Clear all stored metrics from memory and localStorage.

#### `checkPerformanceBudgets(): BudgetCheckResult`
Check if performance budgets are met.

#### `generatePerformanceReport(): PerformanceReport`
Generate comprehensive performance report.

#### `getCurrentPerformance(): Record<string, number>`
Get current navigation timing from Performance API.

#### `getResourceTiming(filter?): ResourceTiming[]`
Get resource timing data, optionally filtered by resource type.

#### `trackCustomEvent(name, duration, metadata?)`
Track a custom performance event.

### Types

```typescript
interface PerformanceMetric {
  name: string;
  value: number;
  rating: 'good' | 'needs-improvement' | 'poor';
  timestamp: number;
  url: string;
}

interface PerformanceData {
  metrics: PerformanceMetric[];
  report: PerformanceReport;
  budgets: BudgetCheckResult;
  currentPerformance: Record<string, number>;
}

interface PerformanceReport {
  summary: {
    totalMetrics: number;
    good: number;
    needsImprovement: number;
    poor: number;
  };
  metrics: PerformanceMetric[];
  budgetStatus: Record<string, boolean>;
}

interface BudgetCheckResult {
  passed: boolean;
  budgets: Array<{
    name: string;
    current: number;
    threshold: number;
    status: 'pass' | 'fail';
  }>;
}
```

## Resources

- [Web Vitals Documentation](https://web.dev/vitals/)
- [Performance API](https://developer.mozilla.org/en-US/docs/Web/API/Performance_API)
- [PageSpeed Insights](https://pagespeed.web.dev/)
- [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci)
- [web-vitals npm package](https://www.npmjs.com/package/web-vitals)

## Support

For issues or questions:
1. Check the test page: `/test-performance`
2. Review browser console for errors
3. Check GA4 real-time report
4. Review this documentation

## Changelog

### Feature #94 - Initial Implementation
- Created performance monitoring system
- Integrated web-vitals library
- Added Core Web Vitals tracking
- Created test page and documentation
- Integrated with GA4 analytics
- Added performance budgets
- Added localStorage persistence
