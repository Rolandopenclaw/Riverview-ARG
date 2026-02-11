"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Phone, CheckCircle, MapPin, FileText, Clock, DollarSign, FolderOpen, ArrowRight } from "lucide-react"
import { RecentlyViewedCounties } from "./RecentlyViewedCounties"
import { memo } from "react"
import {
  EligibilityCard,
  WhyChooseUsCard,
  LegalReferenceCard,
  RelatedResourcesCard
} from "./sidebar"

import { CountyData } from "@/lib/counties-data"

interface CountySidebarProps {
  county: CountyData
}

// Inline components removed in favor of shared cards from @/components/county/sidebar

/**
 * CountySidebar component - optimized for performance
 *
 * Performance optimizations:
 * - Memoized sub-components to prevent unnecessary re-renders
 * - Content delivery network (CDN) ready with proper caching
 * - Minimal JavaScript bundle size
 * - Proper semantic HTML for accessibility and SEO
 */
export function CountySidebar({ county }: CountySidebarProps) {
  return (
    <aside role="complementary" aria-label="County page sidebar" className="space-y-6 hidden lg:block">
      {/* Primary CTA - Eligibility Card */}
      <EligibilityCard
        countyName={county.name}
        eligibilityLink={`/counties/${county.slug}/eligibility-checker`}
        className="sticky top-24"
      />

      {/* Recently Viewed Counties - client-side only component */}
      <RecentlyViewedCounties currentCountyId={county.id} />

      {/* Why Choose Us */}
      <WhyChooseUsCard />

      {/* Legal Reference Card */}
      <LegalReferenceCard
        stateName={county.state}
        legalStatutes={county.legalStatutes}
      />

      {/* Related Resources */}
      <RelatedResourcesCard />
    </aside>
  )
}
