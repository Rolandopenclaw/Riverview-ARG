"use client"

import { useState, useMemo, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Search, ChevronRight, Home, FileText, HelpCircle, Shield, Scale } from "lucide-react"
import { statesData } from "@/lib/states-data"
import {
  floridaCounties,
  texasCounties,
  georgiaCounties,
  alabamaCounties,
  northCarolinaCounties,
  tennesseeCounties,
  californiaCounties,
  coloradoCounties,
  louisianaCounties,
  virginiaCounties,
  southCarolinaCounties,
  ohioCounties,
  type CountyData
} from "@/lib/counties-data"

// Group all counties by state
const allCountiesByState: Record<string, CountyData[]> = {
  florida: floridaCounties,
  texas: texasCounties,
  georgia: georgiaCounties,
  alabama: alabamaCounties,
  "north-carolina": northCarolinaCounties,
  tennessee: tennesseeCounties,
  california: californiaCounties,
  colorado: coloradoCounties,
  louisiana: louisianaCounties,
  virginia: virginiaCounties,
  "south-carolina": southCarolinaCounties,
  ohio: ohioCounties,
}

// Main site pages
const mainPages = [
  { name: "Home", href: "/", icon: Home, description: "Homepage and state selection" },
  { name: "About Us", href: "/about", icon: FileText, description: "Learn about our company" },
  { name: "How It Works", href: "/how-it-works", icon: HelpCircle, description: "Understand the recovery process" },
  { name: "FAQ", href: "/faq", icon: HelpCircle, description: "Frequently asked questions" },
  { name: "Contact", href: "/contact", icon: FileText, description: "Get in touch with us" },
  { name: "Privacy Policy", href: "/privacy", icon: Shield, description: "Your privacy matters" },
  { name: "Terms of Service", href: "/terms", icon: Scale, description: "Terms and conditions" },
]

// Service pages
const servicePages = [
  { name: "Services", href: "/services", description: "Our services overview" },
  { name: "Surplus Recovery", href: "/services/surplus-recovery", description: "General surplus fund recovery" },
  { name: "Tax Deed Surplus", href: "/services/tax-deed-surplus", description: "Tax deed sale surplus" },
  { name: "Foreclosure Surplus", href: "/services/foreclosure-surplus", description: "Foreclosure surplus funds" },
  { name: "Eligibility Checker", href: "/eligibility-checker", description: "Check if you qualify" },
]

export default function SitemapPage() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(["main", "states"]))
  const [hash, setHash] = useState(typeof window !== 'undefined' ? window.location.hash : '')
  const [highlightedState, setHighlightedState] = useState<string | null>(null)

  // Handle hash-based scrolling to specific state sections
  useEffect(() => {
    // Update hash state when it changes
    const handleHashChange = () => {
      setHash(window.location.hash)
    }

    window.addEventListener("hashchange", handleHashChange)
    return () => window.removeEventListener("hashchange", handleHashChange)
  }, [])

  // Scroll when hash changes
  useEffect(() => {
    if (!hash) return

    // Function to handle scrolling
    const scrollToHash = (attempt = 0) => {
      if (attempt > 5) return // Max 5 attempts

      setTimeout(() => {
        let element = null
        let stateId = null

        if (hash.startsWith("#state-")) {
          stateId = hash.substring(1) // Remove # but keep state-{id}
          element = document.getElementById(stateId)
        } else if (hash === "#states") {
          element = document.getElementById("states")
        }

        if (element) {
          console.log(`[Sitemap] Scrolling to ${hash} (attempt ${attempt + 1})`)
          element.scrollIntoView({ behavior: "smooth", block: "start" })

          // Trigger highlight for state sections
          if (stateId) {
            setHighlightedState(stateId)
            // Remove highlight after 1 second
            setTimeout(() => {
              setHighlightedState(null)
            }, 1000)
          }
        } else {
          console.log(`[Sitemap] Element ${hash} not found, retrying... (attempt ${attempt + 1})`)
          scrollToHash(attempt + 1)
        }
      }, 300 + (attempt * 200)) // 300ms, 500ms, 700ms, 900ms, 1100ms
    }

    // First expand the states section if needed
    if (hash.startsWith("#state-") || hash === "#states") {
      setExpandedSections(prev => new Set([...prev, "states"]))
    }

    // Then scroll
    scrollToHash()
  }, [hash]) // Re-run when hash changes

  // Filter states and counties based on search
  const filteredStates = useMemo(() => {
    if (!searchQuery.trim()) return statesData

    const query = searchQuery.toLowerCase()
    return statesData.filter(
      (state) =>
        state.name.toLowerCase().includes(query) ||
        state.abbreviation.toLowerCase().includes(query) ||
        allCountiesByState[state.id]?.some(
          (county) => county.name.toLowerCase().includes(query) || county.majorCities.some((city) => city.toLowerCase().includes(query))
        )
    )
  }, [searchQuery])

  const filteredStatesByRegion = useMemo(() => {
    const grouped = filteredStates.reduce((acc, state) => {
      if (!acc[state.region]) {
        acc[state.region] = []
      }
      acc[state.region].push(state)
      return acc
    }, {} as Record<string, typeof statesData>)

    return Object.entries(grouped).map(([region, states]) => ({ region, states }))
  }, [filteredStates])

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(section)) {
        newSet.delete(section)
      } else {
        newSet.add(section)
      }
      return newSet
    })
  }

  const isSectionExpanded = (section: string) => expandedSections.has(section)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:px-12">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Site Map
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Navigate through all pages of our website. Find information about states, counties, and services.
          </p>

          {/* Search Bar */}
          <div className="mt-8 max-w-xl">
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                <Search className="h-5 w-5 text-gray-400" aria-hidden="true" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for states or counties..."
                className="block w-full rounded-lg border-0 py-3 pl-12 pr-4 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                aria-label="Search sitemap"
              />
            </div>
            {searchQuery && (
              <p className="mt-2 text-sm text-gray-600">
                Found {filteredStates.length} {filteredStates.length === 1 ? "state" : "states"} matching &quot;{searchQuery}&quot;
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Sitemap Content */}
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:px-12">
        <div className="space-y-8">
          {/* Main Pages */}
          <SitemapSection
            title="Main Pages"
            sectionId="main"
            isExpanded={isSectionExpanded("main")}
            onToggle={() => toggleSection("main")}
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {mainPages.map((page) => (
                <SitemapLink
                  key={page.href}
                  href={page.href}
                  name={page.name}
                  description={page.description}
                  icon={page.icon}
                />
              ))}
            </div>
          </SitemapSection>

          {/* Services */}
          <SitemapSection
            title="Services"
            sectionId="services"
            isExpanded={isSectionExpanded("services")}
            onToggle={() => toggleSection("services")}
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {servicePages.map((page) => (
                <SitemapLink
                  key={page.href}
                  href={page.href}
                  name={page.name}
                  description={page.description}
                />
              ))}
            </div>
          </SitemapSection>

          {/* States and Counties */}
          <SitemapSection
            title="States and Counties"
            sectionId="states"
            isExpanded={isSectionExpanded("states")}
            onToggle={() => toggleSection("states")}
            badge={`${filteredStates.length} states`}
          >
            {filteredStatesByRegion.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
                <p className="text-gray-600">No states found matching &quot;{searchQuery}&quot;</p>
              </div>
            ) : (
              <div className="space-y-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">States by Region</h2>
                {filteredStatesByRegion.map(({ region, states }) => (
                  <div key={region}>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">{region} Region</h3>
                    <div className="grid gap-6 lg:grid-cols-2">
                      {states.map((state) => {
                        const counties = allCountiesByState[state.id] || []
                        const filteredCounties = searchQuery
                          ? counties.filter(
                              (county) =>
                                county.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                county.majorCities.some((city) => city.toLowerCase().includes(searchQuery.toLowerCase()))
                            )
                          : counties.slice(0, 10) // Show first 10 counties by default

                        return (
                          <div
                            key={state.id}
                            id={`state-${state.id}`}
                            className={`bg-white rounded-lg border border-gray-200 p-6 scroll-mt-8 transition-all duration-1000 ${
                              highlightedState === `state-${state.id}` ? 'bg-[#F8FF00]/20' : ''
                            }`}
                          >
                            <Link
                              href={`/states/${state.slug}`}
                              className="flex items-center justify-between group"
                            >
                              <div>
                                <h4 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                                  {state.name}
                                </h4>
                                <p className="text-sm text-gray-600 mt-1">
                                  {state.countiesCount} {state.id === "louisiana" ? "parishes" : "counties"} • Population: {state.population}
                                </p>
                              </div>
                              <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
                            </Link>

                            {counties.length > 0 && (
                              <div className="mt-4">
                                <p className="text-xs font-medium text-gray-700 mb-2">
                                  Top {state.id === "louisiana" ? "Parishes" : "Counties"}
                                  {searchQuery && ` (${filteredCounties.length} matching)`}
                                </p>
                                <div className="grid gap-2 sm:grid-cols-2">
                                  {filteredCounties.map((county) => (
                                    <Link
                                      key={county.id}
                                      href={`/counties/${county.slug}`}
                                      className="text-sm text-gray-600 hover:text-blue-600 transition-colors flex items-center"
                                    >
                                      <span className="truncate">{county.name}</span>
                                      <ChevronRight className="h-3 w-3 ml-1 flex-shrink-0" />
                                    </Link>
                                  ))}
                                </div>
                                {!searchQuery && counties.length > 10 && (
                                  <p className="text-xs text-gray-500 mt-2">
                                    + {counties.length - 10} more {state.id === "louisiana" ? "parishes" : "counties"}
                                  </p>
                                )}
                              </div>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </SitemapSection>
        </div>
      </div>
    </div>
  )
}

function SitemapSection({
  title,
  sectionId,
  isExpanded,
  onToggle,
  badge,
  children,
}: {
  title: string
  sectionId: string
  isExpanded: boolean
  onToggle: () => void
  badge?: string
  children: React.ReactNode
}) {
  return (
    <div id={sectionId} className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
        aria-expanded={isExpanded}
      >
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
          {badge && (
            <span className="inline-flex items-center rounded-md bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10">
              {badge}
            </span>
          )}
        </div>
        <ChevronRight
          className={`h-5 w-5 text-gray-400 transition-transform ${
            isExpanded ? "rotate-90" : ""
          }`}
          aria-hidden="true"
        />
      </button>
      {isExpanded && <div className="px-6 pb-6">{children}</div>}
    </div>
  )
}

function SitemapLink({
  href,
  name,
  description,
  icon: Icon,
}: {
  href: string
  name: string
  description: string
  icon?: React.ComponentType<{ className?: string }>
}) {
  return (
    <Link
      href={href}
      className="flex items-start gap-3 p-4 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50/50 transition-all group"
    >
      {Icon && (
        <Icon className="h-5 w-5 text-gray-400 group-hover:text-blue-600 transition-colors flex-shrink-0 mt-0.5" />
      )}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <h3 className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
            {name}
          </h3>
          <ChevronRight className="h-4 w-4 text-gray-400 group-hover:text-blue-600 transition-colors flex-shrink-0" />
        </div>
        <p className="text-sm text-gray-600 mt-0.5">{description}</p>
      </div>
    </Link>
  )
}
