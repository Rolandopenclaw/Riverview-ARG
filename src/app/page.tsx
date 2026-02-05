"use client"

import { useState, useEffect, useRef, startTransition } from "react"
import { StateCard } from "@/components/states/state-card"
import { StateCardSkeleton } from "@/components/states/state-card-skeleton"
import { StateSearch } from "@/components/states/state-search"
import { StickyMobileSearch } from "@/components/states/sticky-mobile-search"
import { GeoDetectionPrompt } from "@/components/states/geo-detection-prompt"
import { FilterPanel } from "@/components/states/filter-panel"
import { RegionSection } from "@/components/states/region-section"
import { NoResults } from "@/components/states/no-results"
import { statesData, getStatesBySearch, getStateById, getStatesByRegion, getStatesByRegionFiltered, getStatesByPopulationRange, getStatesByCountyCountRange, sortStates, SortOption, Region } from "@/lib/states-data"
import { AnnouncementBanner } from "@/components/sections/announcement-banner"
import { TrustBar } from "@/components/sections/trust-bar"
import { MediaLogos } from "@/components/sections/media-logos"
import { PartnerLogos } from "@/components/sections/partner-logos"
import { ReviewsWidget } from "@/components/sections/reviews-widget"
import { ActivityFeed } from "@/components/sections/activity-feed"
import { Testimonials } from "@/components/sections/testimonials"
import { CaseStudies } from "@/components/sections/case-studies"
import { Button } from "@/components/ui/button"
import { ArrowRight, Shield, Users, DollarSign, MapPin } from "lucide-react"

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
  const [highlightedStateId, setHighlightedStateId] = useState<string | null>(null)
  const [selectedRegion, setSelectedRegion] = useState<Region | 'All'>('All')
  const [collapsedRegions, setCollapsedRegions] = useState<Set<Region>>(new Set())
  const [searchQuery, setSearchQuery] = useState("")
  const [populationRange, setPopulationRange] = useState<[number | null, number | null]>([null, null])
  const [countyCountRange, setCountyCountRange] = useState<[number | null, number | null]>([null, null])
  const [isFilterPanelOpen, setIsFilterPanelOpen] = useState(true)
  const [sortBy, setSortBy] = useState<SortOption>('name-asc')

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

  // Load saved sort preference from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('stateSortPreference')
    if (saved && ['name-asc', 'name-desc', 'population-desc', 'population-asc', 'counties-desc', 'counties-asc'].includes(saved)) {
      setSortBy(saved as SortOption)
      setFilteredStates(sortStates(statesData, saved as SortOption))
    }
  }, [])

  const handleSearch = (query: string) => {
    // Clear any existing timeout to prevent stacking
    if (filterTimeoutRef.current) {
      clearTimeout(filterTimeoutRef.current)
    }

    // Store the search query for NoResults component
    setSearchQuery(query)

    // Show shimmer during filtering
    setIsFiltering(true)

    // Small delay to demonstrate the shimmer effect (simulating filter operation)
    filterTimeoutRef.current = setTimeout(() => {
      applyAllFilters(query, selectedRegion, populationRange, countyCountRange, sortBy)
      setIsFiltering(false)
      setHighlightedStateId(null) // Clear highlight when searching
    }, 300) // 300ms shimmer during filtering
  }

  const handleRegionChange = (region: Region | 'All') => {
    setSelectedRegion(region)
    applyAllFilters(searchQuery, region, populationRange, countyCountRange, sortBy)
    setHighlightedStateId(null)
  }

  const handlePopulationChange = (range: [number | null, number | null]) => {
    setPopulationRange(range)
    applyAllFilters(searchQuery, selectedRegion, range, countyCountRange, sortBy)
    setHighlightedStateId(null)
  }

  const handleCountyCountChange = (range: [number | null, number | null]) => {
    setCountyCountRange(range)
    applyAllFilters(searchQuery, selectedRegion, populationRange, range, sortBy)
    setHighlightedStateId(null)
  }

  const applyAllFilters = (
    query: string,
    region: Region | 'All',
    popRange: [number | null, number | null],
    countyRange: [number | null, number | null],
    sort: SortOption = sortBy
  ) => {
    let results: typeof statesData

    // Start with search filter
    if (!query.trim()) {
      results = statesData
    } else {
      results = getStatesBySearch(query)
    }

    // Apply region filter
    if (region !== 'All') {
      results = results.filter(state => state.region === region)
    }

    // Apply population range filter
    results = getStatesByPopulationRange(results, popRange[0], popRange[1])

    // Apply county count filter
    results = getStatesByCountyCountRange(results, countyRange[0], countyRange[1])

    // Apply sorting
    results = sortStates(results, sort)

    setFilteredStates(results)
  }

  const handleSortChange = (sort: SortOption) => {
    setSortBy(sort)
    applyAllFilters(searchQuery, selectedRegion, populationRange, countyCountRange, sort)
  }

  const handleClearFilters = () => {
    setSelectedRegion('All')
    setPopulationRange([null, null])
    setCountyCountRange([null, null])
    setSearchQuery("")
    setFilteredStates(sortStates(statesData, sortBy))
    setHighlightedStateId(null)
  }

  const getActiveFilterCount = () => {
    let count = 0
    if (selectedRegion !== 'All') count++
    if (populationRange[0] !== null || populationRange[1] !== null) count++
    if (countyCountRange[0] !== null || countyCountRange[1] !== null) count++
    if (searchQuery.trim()) count++
    return count
  }

  const toggleRegionCollapse = (region: Region) => {
    setCollapsedRegions(prev => {
      const newSet = new Set(prev)
      if (newSet.has(region)) {
        newSet.delete(region)
      } else {
        newSet.add(region)
      }
      return newSet
    })
  }

  const handleStateSelect = (stateId: string) => {
    const state = getStateById(stateId)
    if (state) {
      setFilteredStates([state])
      setHighlightedStateId(stateId)
    }
  }

  const handleBrowseAll = () => {
    setFilteredStates(sortStates(statesData, sortBy))
    setHighlightedStateId(null)
    setSearchQuery("")
    setSelectedRegion('All')
    setPopulationRange([null, null])
    setCountyCountRange([null, null])
  }

  const handleResetSearch = () => {
    setSearchQuery("")
    setFilteredStates(sortStates(statesData, sortBy))
  }

  const scrollToSearch = () => {
    // Scroll to the search section
    const searchSection = document.getElementById("select-state")
    if (searchSection) {
      searchSection.scrollIntoView({ behavior: "smooth" })
    }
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
              Recover Surplus Funds From Property Sales
            </h1>
            <p className="mt-6 text-lg leading-8 text-blue-100">
              Check if you have unclaimed funds from tax deed sales or foreclosures. Free eligibility check.
            </p>
            <div className="mt-8 flex items-center justify-center gap-x-4 flex-wrap">
              <Button size="lg" variant="cta" asChild>
                <a href="#select-state">
                  Find Your State
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <TrustBar />

      {/* Reviews Widget - Trustpilot/Google Reviews Integration */}
      <ReviewsWidget />

      {/* Activity Feed - Real-time Recovery Activities */}
      <ActivityFeed />

      {/* Media Logos Section */}
      <MediaLogos />

      {/* Partner Logos Section */}
      <PartnerLogos />

      {/* State Selection Section */}
      <section id="select-state" aria-labelledby="state-selection-heading" className="py-16 sm:py-24 bg-white">
        {/* Sticky Mobile Search - Only visible on mobile */}
        <StickyMobileSearch
          onSearch={handleSearch}
          resultCount={filteredStates.length}
          totalCount={statesData.length}
          onStateSelect={handleStateSelect}
        />

        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Geo-Detection Prompt */}
          <GeoDetectionPrompt
            onStateSelect={handleStateSelect}
            onBrowseAll={handleBrowseAll}
            onSearch={scrollToSearch}
          />

          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 id="state-selection-heading" className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Select Your State
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              We currently serve {statesData.length} states. Find yours to learn more about surplus recovery in your area.
            </p>
          </div>

          {/* Desktop Search - Only visible on desktop */}
          <div className="mb-8 hidden sm:block">
            <StateSearch
              onSearch={handleSearch}
              onSortChange={handleSortChange}
              resultCount={filteredStates.length}
              totalCount={statesData.length}
              onStateSelect={handleStateSelect}
              currentSort={sortBy}
            />
          </div>

          {/* Filter Panel */}
          <FilterPanel
            selectedRegion={selectedRegion}
            onRegionChange={handleRegionChange}
            populationRange={populationRange}
            onPopulationChange={handlePopulationChange}
            countyCountRange={countyCountRange}
            onCountyCountChange={handleCountyCountChange}
            onClearFilters={handleClearFilters}
            activeFilterCount={getActiveFilterCount()}
            isOpen={isFilterPanelOpen}
            onToggle={() => setIsFilterPanelOpen(!isFilterPanelOpen)}
          />

          {/* State Cards by Region - Grouped layout */}
          <div role="region" aria-live="polite" aria-atomic="true">
            {isLoading || isFiltering ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {/* Show skeleton cards during initial load or filtering */}
                {Array.from({ length: isLoading ? 8 : filteredStates.length || 4 }).map((_, i) => (
                  <StateCardSkeleton key={`skeleton-${i}`} />
                ))}
              </div>
            ) : filteredStates.length > 0 ? (
              <div className="fade-in">
                {(() => {
                  const groupedStates = getStatesByRegionFiltered(filteredStates)

                  return groupedStates.map((regionGroup) => {
                    const isCollapsed = collapsedRegions.has(regionGroup.region)

                    return (
                      <div key={regionGroup.region} className="mb-6">
                        <RegionSection
                          region={regionGroup.region}
                          stateCount={regionGroup.states.length}
                          isCollapsed={isCollapsed}
                          onToggle={() => toggleRegionCollapse(regionGroup.region)}
                        />

                        {!isCollapsed && (
                          <div
                            id={`region-${regionGroup.region.toLowerCase()}-content`}
                            className="mt-4"
                          >
                            {/* Mobile: Horizontal scroll container */}
                            <div className="sm:hidden -mx-6 px-6">
                              <div className="flex overflow-x-auto gap-4 pb-4 snap-x snap-mandatory scrollbar-hide">
                                {regionGroup.states.map((state, index) => (
                                  <div
                                    key={state.id}
                                    className="flex-none w-[85vw] max-w-[340px] snap-center"
                                  >
                                    <StateCard
                                      state={state}
                                      index={index}
                                      isHighlighted={highlightedStateId === state.id}
                                      searchQuery={searchQuery}
                                    />
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Desktop: Grid layout */}
                            <div className="hidden sm:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                              {regionGroup.states.map((state, index) => (
                                <StateCard
                                  key={state.id}
                                  state={state}
                                  index={index}
                                  isHighlighted={highlightedStateId === state.id}
                                  searchQuery={searchQuery}
                                />
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )
                  })
                })()}
              </div>
            ) : (
              <NoResults
                searchQuery={searchQuery}
                onResetSearch={handleResetSearch}
                onBrowseAll={handleBrowseAll}
              />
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

      {/* Testimonials Section */}
      <Testimonials />

      {/* Case Studies Section */}
      <CaseStudies />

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
