"use client"

import { useState, useEffect, useRef, startTransition } from "react"
import { StateCard } from "@/components/states/state-card"
import { StateCardSkeleton } from "@/components/states/state-card-skeleton"
import { StateSearch } from "@/components/states/state-search"
import { StickyMobileSearch } from "@/components/states/sticky-mobile-search"
import { statesData, getStatesBySearch } from "@/lib/states-data"
import { AnnouncementBanner } from "@/components/sections/announcement-banner"
import { Button } from "@/components/ui/button"
import { ArrowRight, Shield, Users, DollarSign, MapPin, CheckCircle2 } from "lucide-react"

const benefits = [
  {
    icon: DollarSign,
    title: "No Upfront Fees",
    description: "We only get paid when you get paid. Our fees are contingency-based."
  },
  {
    icon: Shield,
    title: "Transparent Process",
    description: "You'll know exactly what's happening every step of the way."
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Our experienced team knows surplus recovery inside and out."
  }
]

export default function Home() {
  const [filteredStates, setFilteredStates] = useState(statesData)
  const [isLoading, setIsLoading] = useState(true)
  const [isFiltering, setIsFiltering] = useState(false)
  const isFilteringRef = useRef(false) // Use ref for immediate access
  const filterTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  // Simulate initial page load to show skeleton
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 800) // 800ms delay to demonstrate skeleton

    return () => clearTimeout(timer)
  }, [])

  // Cleanup filter timeout on unmount
  useEffect(() => {
    return () => {
      if (filterTimeoutRef.current) {
        clearTimeout(filterTimeoutRef.current)
      }
    }
  }, [])

  const handleSearch = (query: string) => {
    // Clear any existing timeout
    if (filterTimeoutRef.current) {
      clearTimeout(filterTimeoutRef.current)
    }

    console.log('[handleSearch] Called with query:', query)

    // Show shimmer immediately
    console.log('[handleSearch] Setting isFiltering to TRUE')
    setIsFiltering(true)

    // After 300ms, update results and hide shimmer
    filterTimeoutRef.current = setTimeout(() => {
      console.log('[handleSearch] Updating filteredStates and setting isFiltering to FALSE')
      if (!query.trim()) {
        setFilteredStates(statesData)
      } else {
        setFilteredStates(getStatesBySearch(query))
      }
      setIsFiltering(false)
    }, 300)
  }

  return (
    <div className="min-h-screen">
      {/* Announcement Banner */}
      <AnnouncementBanner />

      {/* Hero Section */}
      <section aria-labelledby="hero-heading" className="relative bg-gradient-to-r from-blue-900 to-blue-700 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 id="hero-heading" className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Surplus Funds Recovery Across the Nation
            </h1>
            <p className="mt-6 text-lg leading-8 text-blue-100">
              Professional surplus funds recovery services in multiple states. We help former property owners
              recover surplus funds from tax deed sales and foreclosures. Select your state to get started.
            </p>
            <div className="mt-8 flex items-center justify-center gap-x-4 flex-wrap">
              <Button size="lg" variant="cta" asChild>
                <a href="#select-state">
                  Find Your State
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button size="lg" variant="phone" asChild>
                <a href="tel:+1-813-444-4241">
                  <Shield className="mr-2 h-4 w-4" />
                  Call (813) 444-4241
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="bg-blue-50 border-y border-blue-200 py-8">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <div className="flex items-center justify-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-blue-600" />
              <span className="text-sm font-medium text-gray-700">Free Eligibility Check</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-blue-600" />
              <span className="text-sm font-medium text-gray-700">No Upfront Fees</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-blue-600" />
              <span className="text-sm font-medium text-gray-700">94% Success Rate</span>
            </div>
          </div>
        </div>
      </section>

      {/* State Selection Section */}
      <section id="select-state" aria-labelledby="state-selection-heading" className="py-16 sm:py-24 bg-white">
        {/* Sticky Mobile Search - Only visible on mobile */}
        <StickyMobileSearch
          onSearch={handleSearch}
          resultCount={filteredStates.length}
          totalCount={statesData.length}
        />

        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 id="state-selection-heading" className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Select Your State
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              We currently serve {statesData.length} states. Find yours to learn more about surplus recovery in your area.
            </p>
          </div>

          {/* Desktop Search - Only visible on desktop */}
          <div className="mb-12 hidden sm:block">
            <StateSearch
              onSearch={handleSearch}
              resultCount={filteredStates.length}
              totalCount={statesData.length}
            />
          </div>

          {/* State Cards Grid - Horizontal scroll on mobile, grid on desktop */}
          <div role="region" aria-live="polite" aria-atomic="true">
            {isLoading || isFiltering ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {/* Show skeleton cards during initial load or filtering */}
                {Array.from({ length: isLoading ? 8 : filteredStates.length || 4 }).map((_, i) => (
                  <StateCardSkeleton key={`skeleton-${i}`} />
                ))}
              </div>
            ) : filteredStates.length > 0 ? (
              <div className="relative">
                {/* Mobile: Horizontal scroll container with scroll snap */}
                <div className="sm:hidden -mx-6 px-6">
                  <div className="flex overflow-x-auto gap-4 pb-4 snap-x snap-mandatory scrollbar-hide">
                    {filteredStates.map((state, index) => (
                      <div
                        key={state.id}
                        className="flex-none w-[85vw] max-w-[340px] snap-center"
                      >
                        <StateCard state={state} index={index} />
                      </div>
                    ))}
                  </div>
                  {/* Scroll hint indicator */}
                  {filteredStates.length > 1 && (
                    <div className="flex justify-center mt-2">
                      <div className="flex gap-1.5">
                        {filteredStates.map((_, i) => (
                          <div
                            key={i}
                            className="h-1.5 rounded-full bg-blue-200"
                            style={{
                              width: i === 0 ? '24px' : '8px',
                              backgroundColor: i === 0 ? '#3b82f6' : '#bfdbfe'
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Desktop: Grid layout */}
                <div className="hidden sm:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 fade-in">
                  {filteredStates.map((state, index) => (
                    <StateCard key={state.id} state={state} index={index} />
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-12 fade-in">
                <MapPin className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No states found</h3>
                <p className="text-gray-600">Try adjusting your search terms</p>
              </div>
            )}
          </div>

          {/* CTA for Other States */}
          <div className="mt-16 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-8 text-center border border-blue-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              Don&apos;t See Your State?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              We&apos;re constantly expanding our services. Contact us to see if we can help with surplus recovery in your state,
              even if it&apos;s not listed above.
            </p>
            <Button size="lg" variant="outline" asChild>
              <a href="/contact">
                Contact Us
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section aria-labelledby="benefits-heading" className="py-16 sm:py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="benefits-heading" className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Why Choose Riverview Assets Recovery?
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              We&apos;re committed to recovering what&apos;s rightfully yours with complete transparency and professionalism.
            </p>
          </div>
          <div className="mx-auto mt-12 max-w-2xl sm:mt-16 lg:mt-20 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-12 lg:max-w-none lg:grid-cols-3">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="flex flex-col">
                  <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                    <benefit.icon className="h-6 w-6 flex-none text-blue-600" aria-hidden="true" />
                    {benefit.title}
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                    <p className="flex-auto">{benefit.description}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section aria-labelledby="cta-heading" className="bg-blue-900 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="cta-heading" className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to Check Your Eligibility?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-blue-100">
              Don&apos;t let your money sit unclaimed. Our free eligibility check takes just 2 minutes
              and could reveal thousands of dollars you&apos;re owed.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Button size="lg" variant="cta" asChild>
                <a href="#select-state">
                  Select Your State
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
