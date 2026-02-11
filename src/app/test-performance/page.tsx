/**
 * Performance Monitoring Test Page
 *
 * This page demonstrates and verifies the performance monitoring system:
 * - Core Web Vitals tracking (LCP, FID, CLS, FCP, TTFB)
 * - Navigation timing metrics
 * - Performance budgets
 * - GA4 integration
 * - Real-time performance data display
 */

'use client';

import { useState, useEffect } from 'react';
import {
  getPerformanceData,
  getStoredMetrics,
  checkPerformanceBudgets,
  getCurrentPerformance,
  getResourceTiming,
  clearStoredMetrics,
  type PerformanceMetric,
} from '@/lib/performance';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function PerformanceTestPage() {
  const [performanceData, setPerformanceData] = useState<any>(null);
  const [resourceTiming, setResourceTiming] = useState<any[]>([]);
  const [currentTime, setCurrentTime] = useState(Date.now());

  // Load performance data on mount and update every second
  useEffect(() => {
    loadData();

    const interval = setInterval(() => {
      loadData();
      setCurrentTime(Date.now());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  function loadData() {
    try {
      const data = getPerformanceData();
      setPerformanceData(data);

      const resources = getResourceTiming(['script', 'stylesheet', 'image']);
      setResourceTiming(resources.slice(0, 20)); // Top 20 resources
    } catch (e) {
      console.error('Error loading performance data:', e);
    }
  }

  function handleClearMetrics() {
    clearStoredMetrics();
    loadData();
  }

  function getRatingBadge(rating: string) {
    if (rating === 'good') return <Badge className="bg-green-500">Good</Badge>;
    if (rating === 'needs-improvement') return <Badge className="bg-yellow-500">Needs Improvement</Badge>;
    return <Badge className="bg-red-500">Poor</Badge>;
  }

  function formatValue(name: string, value: number) {
    // CLS is a score, not milliseconds
    if (name === 'CLS') return value.toFixed(3);
    return `${value.toFixed(0)}ms`;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 py-12 px-4">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Performance Monitoring Dashboard
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            Real-time Core Web Vitals and performance metrics tracking. This page displays
            live performance data from the web-vitals library integration.
          </p>
          <div className="flex items-center justify-center gap-4 text-sm text-slate-500">
            <span>Updates automatically every second</span>
            <span>•</span>
            <span>Last updated: {new Date(currentTime).toLocaleTimeString()}</span>
          </div>
        </div>

        {/* Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Tracking Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600 dark:text-slate-400">Status:</span>
                  <Badge className="bg-green-500">Active</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600 dark:text-slate-400">Metrics Collected:</span>
                  <span className="font-semibold">{performanceData?.metrics?.length || 0}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600 dark:text-slate-400">GA4 Integration:</span>
                  <Badge className={typeof window !== 'undefined' && (window as any).gtag ? 'bg-green-500' : 'bg-gray-500'}>
                    {typeof window !== 'undefined' && (window as any).gtag ? 'Connected' : 'Not Connected'}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Performance Budget Status</CardTitle>
            </CardHeader>
            <CardContent>
              {performanceData?.budgets ? (
                <div className="space-y-3">
                  {performanceData.budgets.budgets.map((budget: any) => (
                    <div key={budget.name} className="flex items-center justify-between text-sm">
                      <span className="text-slate-600 dark:text-slate-400">{budget.name}:</span>
                      <Badge className={budget.status === 'pass' ? 'bg-green-500' : 'bg-red-500'}>
                        {budget.status === 'pass' ? 'Pass' : 'Fail'}
                      </Badge>
                    </div>
                  ))}
                  {performanceData.budgets.budgets.length === 0 && (
                    <p className="text-sm text-slate-500">No metrics collected yet. Refresh the page.</p>
                  )}
                </div>
              ) : (
                <p className="text-sm text-slate-500">Loading...</p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Summary</CardTitle>
            </CardHeader>
            <CardContent>
              {performanceData?.report?.summary ? (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600 dark:text-slate-400">✅ Good:</span>
                    <span className="font-semibold text-green-600">{performanceData.report.summary.good}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600 dark:text-slate-400">⚠️ Needs Improvement:</span>
                    <span className="font-semibold text-yellow-600">{performanceData.report.summary.needsImprovement}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600 dark:text-slate-400">❌ Poor:</span>
                    <span className="font-semibold text-red-600">{performanceData.report.summary.poor}</span>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-slate-500">Loading...</p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Core Web Vitals */}
        <Card>
          <CardHeader>
            <CardTitle>Core Web Vitals</CardTitle>
            <CardDescription>
              Real user experience metrics from Google's Core Web Vitals
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {performanceData?.metrics
                ?.filter((m: PerformanceMetric) => ['LCP', 'INP', 'CLS', 'FCP', 'TTFB'].includes(m.name))
                .map((metric: PerformanceMetric, index: number) => (
                  <Card key={index} className="border-l-4 border-l-blue-500">
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-semibold text-lg">{metric.name}</h3>
                        {getRatingBadge(metric.rating)}
                      </div>
                      <p className="text-3xl font-bold mb-2">{formatValue(metric.name, metric.value)}</p>
                      <p className="text-xs text-slate-500">
                        {new Date(metric.timestamp).toLocaleTimeString()}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              {(!performanceData?.metrics || performanceData.metrics.length === 0) && (
                <div className="col-span-full text-center py-8 text-slate-500">
                  <p>No metrics collected yet. Metrics appear after page interactions.</p>
                  <p className="text-sm mt-2">Try clicking on the page or scrolling to trigger metrics.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Navigation Timing */}
        <Card>
          <CardHeader>
            <CardTitle>Navigation Timing</CardTitle>
            <CardDescription>
              Detailed breakdown of page load performance
            </CardDescription>
          </CardHeader>
          <CardContent>
            {performanceData?.currentPerformance && Object.keys(performanceData.currentPerformance).length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.entries(performanceData.currentPerformance).map(([key, value]) => (
                  <div key={key} className="text-center p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                    <p className="text-xs text-slate-500 mb-1 capitalize">{key.replace(/([A-Z])/g, ' $1')}</p>
                    <p className="text-xl font-bold">{typeof value === 'number' ? `${value.toFixed(0)}ms` : '-'}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-slate-500 py-8">Navigation timing data not available yet.</p>
            )}
          </CardContent>
        </Card>

        {/* Resource Timing */}
        <Card>
          <CardHeader>
            <CardTitle>Top Resources by Load Time</CardTitle>
            <CardDescription>
              Slowest loading resources (scripts, stylesheets, images)
            </CardDescription>
          </CardHeader>
          <CardContent>
            {resourceTiming.length > 0 ? (
              <div className="space-y-2">
                {resourceTiming.map((resource, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{resource.name.split('/').pop()}</p>
                      <p className="text-xs text-slate-500">{resource.size} bytes</p>
                    </div>
                    <div className="ml-4">
                      <Badge variant="outline">{resource.duration.toFixed(0)}ms</Badge>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-slate-500 py-8">No resource timing data available yet.</p>
            )}
          </CardContent>
        </Card>

        {/* All Metrics Log */}
        <Card>
          <CardHeader>
            <CardTitle>All Metrics Log</CardTitle>
            <CardDescription>
              Complete history of collected performance metrics
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {performanceData?.metrics && performanceData.metrics.length > 0 ? (
                performanceData.metrics.map((metric: PerformanceMetric, index: number) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg text-sm">
                    <div className="flex items-center gap-3">
                      <span className="font-medium">{metric.name}</span>
                      <span className="text-slate-500">{formatValue(metric.name, metric.value)}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      {getRatingBadge(metric.rating)}
                      <span className="text-xs text-slate-500">
                        {new Date(metric.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center text-slate-500 py-8">No metrics collected yet.</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex justify-center gap-4">
          <Button onClick={loadData} variant="default">
            Refresh Data
          </Button>
          <Button onClick={handleClearMetrics} variant="outline">
            Clear Metrics
          </Button>
        </div>

        {/* Documentation */}
        <Card>
          <CardHeader>
            <CardTitle>Performance Monitoring Documentation</CardTitle>
          </CardHeader>
          <CardContent className="prose dark:prose-invert max-w-none">
            <h3 className="text-lg font-semibold mb-3">Core Web Vitals Explained</h3>
            <div className="space-y-4 text-sm">
              <div>
                <strong className="text-green-600">LCP (Largest Contentful Paint):</strong>
                <p className="text-slate-600 dark:text-slate-400">
                  Measures loading performance. Good: ≤2.5s, Needs Improvement: ≤4s, Poor: {'>'}4s
                </p>
              </div>
              <div>
                <strong className="text-green-600">INP (Interaction to Next Paint):</strong>
                <p className="text-slate-600 dark:text-slate-400">
                  Measures interactivity. Good: ≤200ms, Needs Improvement: ≤500ms, Poor: {'>'}500ms
                </p>
              </div>
              <div>
                <strong className="text-green-600">CLS (Cumulative Layout Shift):</strong>
                <p className="text-slate-600 dark:text-slate-400">
                  Measures visual stability. Good: ≤0.1, Needs Improvement: ≤0.25, Poor: {'>'}0.25
                </p>
              </div>
              <div>
                <strong className="text-blue-600">FCP (First Contentful Paint):</strong>
                <p className="text-slate-600 dark:text-slate-400">
                  Measures initial render. Good: ≤1.8s, Needs Improvement: ≤3s, Poor: {'>'}3s
                </p>
              </div>
              <div>
                <strong className="text-blue-600">TTFB (Time to First Byte):</strong>
                <p className="text-slate-600 dark:text-slate-400">
                  Measures server response time. Good: ≤800ms, Needs Improvement: ≤1.8s, Poor: {'>'}1.8s
                </p>
              </div>
            </div>

            <h3 className="text-lg font-semibold mt-6 mb-3">Integration Points</h3>
            <ul className="list-disc list-inside space-y-1 text-sm text-slate-600 dark:text-slate-400">
              <li>Metrics are automatically tracked via PerformanceTracker in root layout</li>
              <li>Metrics are sent to GA4 as custom events</li>
              <li>Metrics are stored in localStorage for debugging</li>
              <li>Performance budgets are checked automatically</li>
            </ul>

            <h3 className="text-lg font-semibold mt-6 mb-3">Testing Checklist</h3>
            <ul className="list-disc list-inside space-y-1 text-sm text-slate-600 dark:text-slate-400">
              <li>✅ Check that metrics appear after page load</li>
              <li>✅ Click on the page to trigger FID metric</li>
              <li>✅ Scroll the page to trigger CLS metric</li>
              <li>✅ Verify GA4 events are firing (check browser console)</li>
              <li>✅ Check localStorage for persisted metrics</li>
              <li>✅ Verify performance budgets are calculated correctly</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
