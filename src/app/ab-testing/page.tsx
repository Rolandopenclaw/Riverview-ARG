"use client"

import { useState } from "react"
import { ABTestedComponent, useABTest, ABTestDebug } from "@/components/ab-testing"
import { HeroABTested } from "@/components/sections/hero-ab-tested"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { setVariant, resetAllAssignments, getVariant } from "@/lib/ab-testing"
import { RefreshCw, RotateCcw } from "lucide-react"

/**
 * A/B Testing Demo Page
 *
 * This page demonstrates the A/B testing framework with multiple examples:
 * 1. Hero section with CTA text variants
 * 2. Simple component variants
 * 3. Interactive controls to override variants
 * 4. Conversion tracking demo
 */
export default function ABTestingPage() {
  const [conversionCount, setConversionCount] = useState(0)
  const [lastConversion, setLastConversion] = useState<string | null>(null)

  const handleConversion = (experimentName: string, type: string) => {
    setConversionCount(prev => prev + 1)
    setLastConversion(`${experimentName}: ${type}`)
  }

  const handleReset = () => {
    resetAllAssignments()
    window.location.reload()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Debug Panel (development only) */}
      <ABTestDebug />

      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            A/B Testing Framework Demo
          </h1>
          <p className="text-lg text-gray-600">
            This page demonstrates the A/B testing capabilities. Refresh to see different variants,
            or use the debug panel (bottom-right) to override.
          </p>
        </div>

        {/* Hero CTA Test */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Test 1: Hero CTA Text</h2>
          <Card>
            <CardHeader>
              <CardTitle className="sr-only">Test 1: Hero CTA Text</CardTitle>
              <CardDescription>
                Testing different CTA button text to see which gets more clicks.
                Variants: "Find Your State" vs "Check Your Eligibility" vs "Start Recovery Now"
              </CardDescription>
            </CardHeader>
            <CardContent>
              <HeroABTested />

              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-900 font-medium mb-2">
                  Conversion Tracking Demo:
                </p>
                <p className="text-sm text-blue-700">
                  Click the CTA button above. It will track a conversion event to GA4.
                  Check the browser console to see the tracking event.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Simple Component Test */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Test 2: Card Layout Variants</h2>
          <Card>
            <CardHeader>
              <CardTitle className="sr-only">Test 2: Card Layout Variants</CardTitle>
              <CardDescription>
                Testing different card layouts with different visual styles.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ABTestedComponent
                experimentName="card-layout"
                variants={{
                  control: (
                    <div className="p-6 bg-white border-2 border-gray-200 rounded-lg">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Control Variant</h3>
                      <p className="text-gray-600">This is the control layout with standard styling.</p>
                    </div>
                  ),
                  'variant-a': (
                    <div className="p-6 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg text-white">
                      <h3 className="text-xl font-bold mb-2">Variant A - Gradient</h3>
                      <p className="text-blue-100">This variant uses a gradient background.</p>
                    </div>
                  ),
                  'variant-b': (
                    <div className="p-6 bg-yellow-50 border-2 border-yellow-400 rounded-lg">
                      <h3 className="text-xl font-bold text-yellow-900 mb-2">Variant B - Highlighted</h3>
                      <p className="text-yellow-700">This variant uses a highlighted style.</p>
                    </div>
                  ),
                }}
              />
            </CardContent>
          </Card>
        </section>

        {/* Conversion Tracking Demo */}
        <section className="mb-16">
          <Card>
            <CardHeader>
              <CardTitle>Test 3: Conversion Tracking</CardTitle>
              <CardDescription>
                Click the button to simulate a conversion event. Watch the console and GA4 for the event.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ConversionTestDemo onConversion={handleConversion} />

              <div className="mt-6 p-4 bg-green-50 rounded-lg">
                <p className="text-sm font-semibold text-green-900">
                  Total Conversions: {conversionCount}
                </p>
                {lastConversion && (
                  <p className="text-sm text-green-700 mt-1">
                    Last: {lastConversion}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Manual Controls */}
        <section className="mb-16">
          <Card>
            <CardHeader>
              <CardTitle>Manual Controls (For Testing)</CardTitle>
              <CardDescription>
                Override A/B test assignments to preview different variants.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <VariantControl
                  experimentName="hero-cta-text"
                  variants={['control', 'variant-a', 'variant-b']}
                />

                <VariantControl
                  experimentName="card-layout"
                  variants={['control', 'variant-a', 'variant-b']}
                />

                <Button
                  onClick={handleReset}
                  variant="destructive"
                  className="w-full"
                >
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Reset All Assignments
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Information Section */}
        <section>
          <Card>
            <CardHeader>
              <CardTitle>About the A/B Testing Framework</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-sm max-w-none">
              <h3>Features</h3>
              <ul>
                <li><strong>Zero External Dependencies:</strong> Uses localStorage and crypto API</li>
                <li><strong>Consistent Assignment:</strong> Same user always sees the same variant</li>
                <li><strong>Analytics Integration:</strong> Tracks assignments and conversions in GA4</li>
                <li><strong>Privacy-First:</strong> No external tracking services required</li>
                <li><strong>Developer-Friendly:</strong> Simple React components and hooks</li>
              </ul>

              <h3>How It Works</h3>
              <ol>
                <li>User visits page → Framework generates unique user ID</li>
                <li>User is assigned to a variant based on hash of (userID + experimentName)</li>
                <li>Assignment stored in localStorage for persistence</li>
                <li>Assignment event sent to GA4 for reporting</li>
                <li>Conversions tracked with variant information</li>
              </ol>

              <h3>Usage</h3>
              <pre className="bg-gray-100 p-4 rounded-lg overflow-x-auto">
{`import { ABTestedComponent } from '@/components/ab-testing'

<ABTestedComponent
  experimentName="my-experiment"
  variants={{
    control: <ControlComponent />,
    'variant-a': <VariantA />,
    'variant-b': <VariantB />,
  }}
/>`}
              </pre>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  )
}

/**
 * Component to demonstrate conversion tracking
 */
function ConversionTestDemo({ onConversion }: { onConversion: (exp: string, type: string) => void }) {
  const { variant, isInExperiment, trackConversion } = useABTest('conversion-demo')

  const handleClick = () => {
    trackConversion('button-click', 100)
    onConversion('conversion-demo', 'button-click')
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-600">
        Current Variant: <strong>{variant || 'Not in experiment'}</strong>
      </p>

      <ABTestedComponent
        experimentName="conversion-demo"
        variants={{
          control: (
            <Button onClick={handleClick} variant="default">
              Control: Click to Convert
            </Button>
          ),
          'variant-a': (
            <Button onClick={handleClick} variant="cta">
              Variant A: Click Here!
            </Button>
          ),
          'variant-b': (
            <Button onClick={handleClick} variant="outline">
              Variant B: Please Click
            </Button>
          ),
        }}
      />
    </div>
  )
}

/**
 * Control to manually set variants for testing
 */
function VariantControl({
  experimentName,
  variants,
}: {
  experimentName: string
  variants: string[]
}) {
  const [current, setCurrent] = useState<string | null>(getVariant(experimentName))

  const handleSetVariant = (variant: string | null) => {
    setVariant(experimentName, variant)
    setCurrent(variant)
    window.location.reload()
  }

  return (
    <div className="border rounded-lg p-4">
      <h4 className="font-semibold mb-3">{experimentName}</h4>
      <p className="text-sm text-gray-600 mb-3">Current: {current || 'Not assigned'}</p>

      <div className="flex flex-wrap gap-2">
        {variants.map(variant => (
          <Button
            key={variant}
            size="sm"
            variant={current === variant ? "default" : "outline"}
            onClick={() => handleSetVariant(variant)}
          >
            {variant}
          </Button>
        ))}

        <Button
          size="sm"
          variant="ghost"
          onClick={() => handleSetVariant(null)}
        >
          Reset
        </Button>
      </div>
    </div>
  )
}
