import { generateCountyLocalBusinessSchema } from "@/lib/schema"
import { Breadcrumbs } from "@/components/seo"
import { CountyPageWithSidebar, MobileFloatingCTA } from "@/components/county"
import { CountyData } from "@/lib/counties-data"
import { getStateByAbbreviation } from "@/lib/states-data"

// New section components
import { CountyHero } from "./sections/CountyHero"
import { QuickStats } from "./sections/QuickStats"
import { DeadlineWarningSection } from "./sections/DeadlineWarningSection"
import { CourthouseVisitSection } from "./sections/CourthouseVisitSection"
import { EssentialInfoGrid } from "./sections/EssentialInfoGrid"
import { RecoveryProcessTimeline } from "./sections/RecoveryProcessTimeline"
import { ServicesSection } from "./sections/ServicesSection"
import { FAQAccordionSection } from "./sections/FAQAccordionSection"
import { PopularCountiesSection } from "./sections/PopularCountiesSection"
import { FinalCTASection } from "./sections/FinalCTASection"

interface CountyPageTemplateProps {
  county: CountyData
  baseUrl: string
  statePath?: string // For multi-state routing (e.g., "/fl" for Florida subdomain)
}

/**
 * Main page content component (server component)
 * This is rendered inside CountyPageWithSidebar client wrapper
 *
 * Redesigned to match reference HTML structure with modular section components
 */
export function CountyPageContent({ county, statePath }: CountyPageTemplateProps) {
  const countySchema = generateCountyLocalBusinessSchema(county.stateCode.toLowerCase(), county.name)

  // Get the state data to find the state ID for sitemap scrolling
  const stateData = getStateByAbbreviation(county.stateCode)
  const stateId = stateData?.id || county.stateCode.toLowerCase()
  const stateSlug = stateData?.slug || county.stateCode.toLowerCase()

  return (
    <>
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(countySchema) }}
      />

      <div className="min-h-screen bg-white">
        {/* Breadcrumbs Navigation - 5-level path: Home > States > [State] > Counties > [County] */}
        <div className="bg-white border-b border-slate-200">
          <div className="mx-auto px-4 lg:px-6 xl:px-8">
            <Breadcrumbs items={[
              { name: "Home", href: "/" },
              { name: "States", href: "/states" },
              { name: county.state, href: `/states/${stateSlug}`, current: false },
              { name: "Counties", href: `/site-map#state-${stateId}`, current: false },
              { name: county.name, href: `/states/${stateSlug}/counties/${county.slug}`, current: true }
            ]} />
          </div>
        </div>

        {/* NEW SECTION ORDER - Redesigned to match reference HTML */}

        {/* 1. Hero Section with 2 CTA Buttons (Design Addition) */}
        <CountyHero county={county} />

        {/* 2. Quick Stats (overlaps hero) */}
        <QuickStats county={county} />

        {/* 3. Critical Deadline Warning Section */}
        <DeadlineWarningSection county={county} />

        {/* 4. Courthouse Visit Section (Image + Map) */}
        <CourthouseVisitSection county={county} />

        {/* 5. Essential Info Grid (Courthouse + Cities & Neighbors) */}
        <EssentialInfoGrid county={county} />

        {/* 6. Recovery Process Timeline (65/35 layout) */}
        <RecoveryProcessTimeline county={county} />

        {/* 7. Services Section (blue background) */}
        <ServicesSection county={county} />

        {/* 8. FAQ Accordion Section (65/35 layout) */}
        <FAQAccordionSection county={county} />

        {/* 9. Popular Counties Section */}
        <PopularCountiesSection stateCode={county.stateCode} />

        {/* 10. Final CTA Section (dark background) */}
        <FinalCTASection county={county} />

        {/* Mobile Floating CTA - preserved from original */}
        <MobileFloatingCTA countyName={county.name} statePath={statePath} />
      </div>
    </>
  )
}
