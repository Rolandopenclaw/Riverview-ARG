"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Phone, CheckCircle, MapPin, FileText, Clock, DollarSign } from "lucide-react"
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
 */
const RelatedResources = memo(function RelatedResources() {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
      <h4 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wide">
        Related Resources
      </h4>
      <div className="space-y-3">
        <Link
          href="/services/surplus-recovery"
          className="flex items-center text-sm text-gray-600 hover:text-blue-600 transition-colors"
        >
          <FileText className="h-4 w-4 mr-3 flex-shrink-0" aria-hidden="true" />
          Our Recovery Services
        </Link>
        <Link
          href="/counties"
          className="flex items-center text-sm text-gray-600 hover:text-blue-600 transition-colors"
        >
          <MapPin className="h-4 w-4 mr-3 flex-shrink-0" aria-hidden="true" />
          Browse All Counties
        </Link>
        <Link
          href="/blog"
          className="flex items-center text-sm text-gray-600 hover:text-blue-600 transition-colors"
        >
          <FileText className="h-4 w-4 mr-3 flex-shrink-0" aria-hidden="true" />
          All Blog Articles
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
