"use client"

import { useState } from "react"
import { MapPin, Loader2, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useGeoDetection } from "@/hooks/useGeoDetection"
import { LocationAwareMessage } from "@/components/sections/location-aware-message"
import { trackCTAClick, debugGA4Event } from "@/lib/ga4"
import { ABTestedComponent } from "@/components/ab-testing"
import { trackConversion } from "@/lib/ab-testing"

interface HeroABTestedProps {
  title?: string
  description?: string
  ctaHref?: string
}

/**
 * Hero section with A/B tested CTA text
 *
 * This component tests different CTA variations to see which performs better:
 * - Control: "Find Your State"
 * - Variant A: "Check Your Eligibility"
 * - Variant B: "Start Recovery Now"
 *
 * The A/B test framework automatically assigns users to one variant
 * and tracks conversions when they click.
 */
export function HeroABTested({
  title = "Recover Surplus Funds From Property Sales",
  description = "Check if you have unclaimed funds from tax deed sales or foreclosures. Free eligibility check.",
  ctaHref = "#select-state",
}: HeroABTestedProps) {
  const [dismissed, setDismissed] = useState(false)

  const { state, isLoading, isDetected, dismiss } = useGeoDetection({
    enabled: true,
    cacheDuration: 24 * 60 * 60 * 1000, // 24 hours
  })

  const handleDismiss = () => {
    setDismissed(true)
    dismiss()
  }

  const handleStateClick = () => {
    if (state) {
      // Track CTA click
      trackCTAClick('hero-geo-detection', state.abbreviation, `/states/${state.id}/`)
      debugGA4Event('riverview_cta_click', {
        cta_location: 'hero-geo-detection',
        cta_text: state.abbreviation,
        destination_url: `/states/${state.id}/`,
      })

      // Track conversion for A/B test
      trackConversion('hero-cta-text', 'state-detected-click')

      // Navigate to the detected state
      window.location.href = `/states/${state.id}/`
    }
  }

  const handleMainCTAClick = () => {
    // Track conversion for A/B test
    trackConversion('hero-cta-text', 'main-cta-click')
  }

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative bg-gradient-to-r from-blue-900 to-blue-700 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1
            id="hero-heading"
            className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            {title}
          </h1>
          <p className="mt-6 text-lg leading-8 text-blue-100">
            {description}
          </p>

          {/* Location-Aware Message - Subtle personalized messaging */}
          <div className="mt-4">
            <LocationAwareMessage
              detectedMessage="Helping {state} residents recover surplus funds"
              genericMessage="Helping residents nationwide recover surplus funds"
              variant="subtle"
              className="text-blue-100"
            />
          </div>

          {/* IP-based Geo-Detection Suggestion */}
          {!dismissed && isDetected && state && (
            <div className="mt-8 fade-in">
              <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg px-6 py-4 text-left">
                <MapPin className="h-5 w-5 text-green-400 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-white text-sm font-medium">
                    We detected you might be in {state.name}
                  </p>
                  <p className="text-blue-100 text-xs mt-0.5">
                    Is this your state? Learn more about surplus recovery there.
                  </p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <Button
                    size="sm"
                    variant="cta"
                    onClick={handleStateClick}
                    className="bg-white text-blue-900 hover:bg-blue-50"
                  >
                    {state.abbreviation}
                  </Button>
                  <button
                    onClick={handleDismiss}
                    className="text-white/70 hover:text-white transition-colors p-1"
                    aria-label="Dismiss state suggestion"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Loading state for geo-detection */}
          {!dismissed && isLoading && (
            <div className="mt-8">
              <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg px-6 py-4">
                <Loader2 className="h-5 w-5 text-white animate-spin flex-shrink-0" />
                <div className="text-left">
                  <p className="text-white text-sm font-medium">
                    Detecting your location...
                  </p>
                  <p className="text-blue-100 text-xs mt-0.5">
                    Checking which state you're in
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* A/B Tested CTA Button */}
          <div className="mt-8 flex items-center justify-center gap-x-4 flex-wrap">
            <ABTestedComponent
              experimentName="hero-cta-text"
              variants={{
                control: (
                  <Button size="lg" variant="cta" asChild onClick={handleMainCTAClick}>
                    <a href={ctaHref}>Find Your State</a>
                  </Button>
                ),
                'variant-a': (
                  <Button size="lg" variant="cta" asChild onClick={handleMainCTAClick}>
                    <a href={ctaHref}>Check Your Eligibility</a>
                  </Button>
                ),
                'variant-b': (
                  <Button size="lg" variant="cta" asChild onClick={handleMainCTAClick}>
                    <a href={ctaHref}>Start Recovery Now</a>
                  </Button>
                ),
              }}
              fallback={
                <Button size="lg" variant="cta" asChild onClick={handleMainCTAClick}>
                  <a href={ctaHref}>Find Your State</a>
                </Button>
              }
            />
          </div>
        </div>
      </div>
    </section>
  )
}
