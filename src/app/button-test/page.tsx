"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export default function ButtonTestPage() {
  const [loading, setLoading] = useState(false)

  const handleLoadingClick = () => {
    setLoading(true)
    setTimeout(() => setLoading(false), 2000)
  }

  return (
    <div className="min-h-screen bg-white p-8">
      <div className="mx-auto max-w-4xl space-y-8">
        <h1 className="text-3xl font-bold">Button Microinteractions Test</h1>

        {/* Test all button variants */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Button Variants</h2>
          <div className="flex flex-wrap gap-4">
            <Button variant="default">Default Button</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Link</Button>
            <Button variant="cta">CTA Button</Button>
            <Button variant="phone">Phone Button</Button>
          </div>
        </section>

        {/* Test button sizes */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Button Sizes</h2>
          <div className="flex flex-wrap items-center gap-4">
            <Button size="sm">Small</Button>
            <Button size="default">Default</Button>
            <Button size="lg">Large</Button>
          </div>
        </section>

        {/* Test loading state */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Loading State</h2>
          <div className="flex flex-wrap gap-4">
            <Button loading={loading} onClick={handleLoadingClick}>
              Click to Test Loading
            </Button>
            <Button variant="outline" loading={loading} onClick={handleLoadingClick}>
              Loading Outline
            </Button>
            <Button variant="cta" loading={loading} onClick={handleLoadingClick}>
              Loading CTA
            </Button>
          </div>
        </section>

        {/* Test disabled state */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Disabled State</h2>
          <div className="flex flex-wrap gap-4">
            <Button disabled>Disabled Button</Button>
            <Button variant="outline" disabled>Disabled Outline</Button>
            <Button variant="cta" disabled>Disabled CTA</Button>
          </div>
        </section>

        {/* Test Instructions */}
        <section className="rounded-lg bg-blue-50 p-6">
          <h2 className="text-xl font-semibold">Test Instructions</h2>
          <ul className="mt-4 list-inside list-disc space-y-2">
            <li>Hover over buttons to see 2% scale effect with shadow (150ms transition)</li>
            <li>Click and hold to see 98% scale (active press effect)</li>
            <li>Click "Click to Test Loading" to see spinner animation</li>
            <li>Tab through buttons to test keyboard navigation</li>
            <li>Verify disabled buttons have no hover effect and show cursor: not-allowed</li>
          </ul>
        </section>

        {/* Verification checklist */}
        <section className="rounded-lg border border-green-200 bg-green-50 p-6">
          <h2 className="text-xl font-semibold text-green-800">Verification Checklist</h2>
          <ul className="mt-4 list-inside list-disc space-y-2 text-green-700">
            <li>✓ Hover scale effect (1-2%)</li>
            <li>✓ Active press effect (scale 98%)</li>
            <li>✓ Loading spinner displays</li>
            <li>✓ Disabled state styling</li>
            <li>✓ Smooth transitions (150ms)</li>
            <li>✓ Keyboard navigation works</li>
          </ul>
        </section>
      </div>
    </div>
  )
}
