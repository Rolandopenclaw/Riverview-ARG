"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Phone, CheckCircle, MapPin, FileText, Clock, DollarSign, FolderOpen, ArrowRight } from "lucide-react"
import { RecentlyViewedCounties } from "./RecentlyViewedCounties"
import { memo } from "react"

interface CountySidebarProps {
  currentCountyId?: string
}

/**
 * WhyChooseUs component - memoized to prevent unnecessary re-renders
 */
const WhyChooseUs = memo(function WhyChooseUs() {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
      <h4 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wide">
        Why Choose Us
      </h4>
      <div className="space-y-4">
        <div className="flex items-start">
          <DollarSign className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" aria-hidden="true" />
          <div>
            <p className="text-sm font-medium text-gray-900">No Upfront Fees</p>
            <p className="text-xs text-gray-600">We only get paid when you do</p>
          </div>
        </div>
        <div className="flex items-start">
          <Clock className="h-5 w-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" aria-hidden="true" />
          <div>
            <p className="text-sm font-medium text-gray-900">Fast Processing</p>
            <p className="text-xs text-gray-600">Most cases resolved in 60-90 days</p>
          </div>
        </div>
        <div className="flex items-start">
          <MapPin className="h-5 w-5 text-orange-600 mr-3 mt-0.5 flex-shrink-0" aria-hidden="true" />
          <div>
            <p className="text-sm font-medium text-gray-900">All Counties Covered</p>
            <p className="text-xs text-gray-600">Serving multiple states</p>
          </div>
        </div>
      </div>
    </div>
  )
})

/**
 * RelatedResources component - memoized to prevent unnecessary re-renders
 *
 * Features:
 * - Card header with folder icon and title
 * - Styled link list with proper text color and hover effects
 * - Icons for each resource type (document, location, blog)
 * - Links properly underlined on hover for UX clarity
 * - Focus states for keyboard navigation accessibility
 * - Arrow indicators for visual navigation
 */
const RelatedResources = memo(function RelatedResources() {
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-6">
      {/* Card header with folder icon */}
      <div className="flex items-center mb-4">
        <FolderOpen className="h-5 w-5 text-blue-600 mr-2" aria-hidden="true" />
        <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wide">
          Related Resources
        </h4>
      </div>

      {/* Link list with enhanced styling */}
      <div className="space-y-2">
        <Link
          href="/services/surplus-recovery"
          className="group flex items-center text-sm text-gray-700 hover:text-blue-600 transition-all duration-200 hover:bg-blue-50 -mx-2 px-2 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
        >
          <FileText className="h-4 w-4 mr-3 flex-shrink-0 text-blue-600 group-hover:text-blue-700 transition-colors" aria-hidden="true" />
          <span className="flex-1 font-medium">Our Recovery Services</span>
          <ArrowRight className="h-3 w-3 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" aria-hidden="true" />
        </Link>

        <Link
          href="/counties"
          className="group flex items-center text-sm text-gray-700 hover:text-blue-600 transition-all duration-200 hover:bg-blue-50 -mx-2 px-2 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
        >
          <MapPin className="h-4 w-4 mr-3 flex-shrink-0 text-blue-600 group-hover:text-blue-700 transition-colors" aria-hidden="true" />
          <span className="flex-1 font-medium">Browse All Counties</span>
          <ArrowRight className="h-3 w-3 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" aria-hidden="true" />
        </Link>

        <Link
          href="/blog"
          className="group flex items-center text-sm text-gray-700 hover:text-blue-600 transition-all duration-200 hover:bg-blue-50 -mx-2 px-2 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
        >
          <FileText className="h-4 w-4 mr-3 flex-shrink-0 text-blue-600 group-hover:text-blue-700 transition-colors" aria-hidden="true" />
          <span className="flex-1 font-medium">All Blog Articles</span>
          <ArrowRight className="h-3 w-3 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
})

/**
 * CountySidebar component - optimized for performance
 *
 * Performance optimizations:
 * - Memoized sub-components to prevent unnecessary re-renders
 * - Content delivery network (CDN) ready with proper caching
 * - Minimal JavaScript bundle size
 * - Proper semantic HTML for accessibility and SEO
 */
export function CountySidebar({ currentCountyId }: CountySidebarProps) {
  return (
    <aside role="complementary" aria-label="County page sidebar" className="space-y-6 hidden lg:block">
      {/* Primary CTA - sticky positioning for visibility */}
      <div className="sticky top-24">
        <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-lg p-6 shadow-lg">
          <div className="flex items-center mb-4">
            <CheckCircle className="h-6 w-6 text-blue-200 mr-3" aria-hidden="true" />
            <h3 className="text-lg font-bold">Free Eligibility Check</h3>
          </div>
          <p className="text-blue-100 mb-6 text-sm leading-relaxed">
            Don&apos;t wait - strict deadlines apply. Get a free eligibility check to see if you have
            unclaimed surplus funds from a tax deed sale or foreclosure auction.
          </p>
          <div className="space-y-3">
            <Button size="lg" variant="secondary" className="w-full" asChild>
              <Link href="/eligibility-checker">
                Check Your Eligibility Free
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full bg-transparent border-blue-200 text-blue-100 hover:bg-blue-600 hover:text-white"
              asChild
            >
              <Link href="tel:+1-813-444-4241" className="flex items-center justify-center">
                <Phone className="h-4 w-4 mr-2" aria-hidden="true" />
                Call (813) 444-4241
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Recently Viewed Counties - client-side only component */}
      <RecentlyViewedCounties currentCountyId={currentCountyId} />

      {/* Memoized static components */}
      <WhyChooseUs />
      <RelatedResources />
    </aside>
  )
}
