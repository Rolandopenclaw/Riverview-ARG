import { Metadata } from "next"
import { generateSEO } from "@/lib/seo"
import { generateCountyLocalBusinessSchema } from "@/lib/schema"
import { generateHreflangTags, hreflangToMetadata } from "@/lib/hreflang"
import { Breadcrumbs, NeighboringCounties, PopularCounties } from "@/components/seo"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Callout } from "@/components/ui/callout"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { CourthouseImage, GoogleMapsEmbed, CountyBoundaryMap, MobileFloatingCTA, CountyPageWithSidebar } from "@/components/county"
import TwoColumnLayout from "@/components/layout/TwoColumnLayout"
import RecoveryProcessLayout from "@/components/layout/RecoveryProcessLayout"
import FAQLayout from "@/components/layout/FAQLayout"
import EligibilityCard from "@/components/county/sidebar/EligibilityCard"
import WhyChooseUsCard from "@/components/county/sidebar/WhyChooseUsCard"
import LegalReferenceCard from "@/components/county/sidebar/LegalReferenceCard"
import RelatedResourcesCard from "@/components/county/sidebar/RelatedResourcesCard"
import {
  ArrowRight,
  MapPin,
  Phone,
  Clock,
  Building2,
  Scale,
  CheckCircle,
  Users,
  DollarSign,
  Calendar
} from "lucide-react"
import { CountyData, calculateRecoveryStats, getSafeFieldValue, getMissingCountyFields } from "@/lib/counties-data"

interface CountyPageTemplateProps {
  county: CountyData
  baseUrl: string
  statePath?: string // For multi-state routing (e.g., "/fl" for Florida subdomain)
}

/**
 * Generates metadata for a county page
 */
export function generateCountyMetadata(
  county: CountyData,
  baseUrl: string,
  statePath?: string
): Metadata {
  const currentPath = statePath
    ? `${statePath}/counties/${county.slug}`
    : `/counties/${county.slug}`

  const keywords = [
    `${county.name} surplus funds`,
    `${county.majorCities[0]} surplus recovery`,
    `${county.name} tax deed surplus`,
    `foreclosure surplus ${county.name}`,
    `surplus funds recovery ${county.majorCities[0]} ${county.stateCode}`,
    `${county.name} courthouse surplus`,
    ...county.majorCities.slice(0, 3).map(city => `${city} surplus funds`)
  ]

  return {
    ...generateSEO({
      title: `Recover Surplus Funds in ${county.name}, ${county.stateCode} - Expert Recovery Services`,
      description: `Professional surplus funds recovery in ${county.name}, ${county.state}. Expert assistance with tax deed sales, foreclosure surplus, and county-specific procedures. Free consultation available.`,
      path: currentPath,
      keywords
    }),
    alternates: {
      canonical: `${baseUrl}${currentPath}`,
      ...hreflangToMetadata(generateHreflangTags(currentPath, county.stateCode.toLowerCase())).languages,
    },
  }
}

/**
 * Generates FAQ content specific to a county
 */
function generateCountyFAQs(county: CountyData): Array<{ question: string; answer: string }> {
  const faqs: Array<{ question: string; answer: string }> = [
    {
      question: `How long do I have to claim surplus funds in ${county.name}?`,
      answer: `For tax deed sales, you have ${county.deadlines.taxDeedSurplus}. For foreclosure surplus, ${county.deadlines.foreclosureSurplus}. ${county.name} strictly enforces these deadlines. Missing a deadline means permanent loss of your funds.`
    },
    {
      question: `Where is the ${county.name} Courthouse located?`,
      answer: `The ${county.name} Courthouse is located at ${getSafeFieldValue(county.courthouse?.address, "the courthouse", "courthouse.address")}, ${getSafeFieldValue(county.courthouse?.city, "N/A", "courthouse.city")}, ${county.stateCode} ${getSafeFieldValue(county.courthouse?.zip, "", "courthouse.zip")}. The Clerk's office handles surplus fund claims and can be reached at ${getSafeFieldValue(county.courthouse?.phone, "see clerk information", "courthouse.phone")}.`
    },
    {
      question: `What makes ${county.name} surplus recovery unique?`,
      answer: `${county.name} has specific procedures for surplus fund claims governed by ${county.laws.stateStatute}. With a population of ${county.population.toLocaleString()} and major cities like ${county.majorCities.slice(0, 3).join(", ")}, the county processes numerous surplus claims annually.`
    },
    {
      question: `How much are surplus funds typically worth in ${county.name}?`,
      answer: county.surplusStats
        ? `Surplus funds in ${county.name} typically range ${county.surplusStats.avgRecovery}. The median home value is ${getSafeFieldValue(county.demographics?.medianHomeValue, "N/A", "demographics.medianHomeValue")}, which influences surplus amounts.`
        : `Surplus funds in ${county.name} vary based on property value and sale type. With median home values of ${getSafeFieldValue(county.demographics?.medianHomeValue, "N/A", "demographics.medianHomeValue")}, claims can range from thousands to tens of thousands of dollars.`
    },
    {
      question: `Can I claim surplus funds if I live outside ${county.name} or ${county.state}?`,
      answer: `Yes, you can claim surplus funds regardless of where you currently live, including out-of-state and international residents. Many ${county.name} property owners have moved or are investors. We assist clients worldwide in recovering their ${county.name} surplus funds.`
    }
  ]

  // Add state-specific FAQ
  if (county.stateCode === "FL") {
    faqs.push({
      question: `What is Florida's specific law for surplus funds in ${county.name}?`,
      answer: `${county.laws.stateStatute} governs surplus funds in ${county.name}. Florida law requires the county to hold surplus funds for former owners, but imposes strict deadlines. The county earns ${county.laws.interestRate || "statutory interest"} on held funds, creating incentive to return funds promptly when properly claimed.`
    })
  }

  return faqs
}

/**
 * Generates process steps for a county
 */
function generateProcessSteps(county: CountyData): Array<{ step: number; title: string; description: string }> {
  return [
    {
      step: 1,
      title: "Property Research",
      description: `We search ${county.name} records to identify surplus funds tied to your former property, including all eligible claim types.`
    },
    {
      step: 2,
      title: "Documentation Preparation",
      description: `We prepare all required forms and gather necessary supporting documents specific to ${county.name}'s procedures.`
    },
    {
      step: 3,
      title: `${county.courthouse.city} Filing`,
      description: `We file your claim with the ${county.name} County Clerk's office and navigate the processing system for timely results.`
    },
    {
      step: 4,
      title: "Fund Recovery",
      description: `Once approved, we ensure you receive your surplus funds promptly and securely.`
    }
  ]
}

/**
 * Main page content component (server component)
 * This is rendered inside the CountyPageWithSidebar client wrapper
 */
export function CountyPageContent({ county, statePath }: CountyPageTemplateProps) {
  const faqs = generateCountyFAQs(county)
  const processSteps = generateProcessSteps(county)
  const countySchema = generateCountyLocalBusinessSchema(county.stateCode.toLowerCase(), county.name)
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  }

  return (
    <>
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(countySchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="min-h-screen bg-white">
        {/* Breadcrumbs Navigation */}
        {/* Align breadcrumbs with main content by removing max-width and padding constraints */}
        {/* The CountyPageWithSidebar wrapper provides the proper max-width and padding */}
        <div className="bg-white border-b border-gray-200">
          <div className="mx-auto px-4 lg:px-6 xl:px-8">
            <Breadcrumbs items={[
              { name: "Home", href: "/" },
              { name: "Counties", href: "/counties" },
              { name: county.name, href: `/counties/${county.slug}`, current: true }
            ]} />
          </div>
        </div>

        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-900 to-blue-700 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
                Recover Surplus Funds in {county.name}, {county.stateCode}
              </h1>
              <p className="mt-6 text-lg leading-8 text-blue-100">
                By Feb 2026, {calculateRecoveryStats(county).residentsCount.toLocaleString()} {county.name} residents reclaim about ${calculateRecoveryStats(county).recoveredAmount.toLocaleString()} in assets.
                Expert surplus funds recovery services in {county.name}, {county.state}.
              </p>
              <div className="mt-10 flex items-center justify-center gap-x-6 flex-wrap">
                <Button size="lg" variant="cta" asChild>
                  <Link href={statePath ? `${statePath}/eligibility-checker` : "/eligibility-checker"}>
                    Check Your Eligibility
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="phone" asChild>
                  <Link href="tel:+1-813-444-4241">
                    <Phone className="mr-2 h-4 w-4" />
                    Call (813) 444-4241
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* County Quick Facts */}
        <section className="py-16 sm:py-20 bg-blue-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                {county.name} Quick Facts
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Essential information for surplus funds recovery in {county.name}, {county.state}.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div className="text-center">
                <div className="bg-white rounded-lg p-6 shadow-sm border-2 border-blue-200">
                  <MapPin className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                  <h3 className="text-lg font-semibold text-gray-900">County Seat</h3>
                  <p className="text-gray-600">{getSafeFieldValue(county.courthouse?.city, "N/A", "courthouse.city")}</p>
                  <p className="text-sm text-gray-500">Population: {county.population ? `${(county.population / 1000000).toFixed(1)}M` : "N/A"}</p>
                </div>
              </div>

              <div className="text-center lg:col-span-1">
                <div className="clerk-card bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 shadow-md border-2 border-blue-400 ring-2 ring-blue-200">
                  <Users className="h-8 w-8 text-blue-700 mx-auto mb-3" aria-hidden="true" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">County Clerk</h3>
                  <p className="clerk-name text-gray-900 font-bold text-xl md:text-2xl mb-1">
                    {getSafeFieldValue(county.clerk?.name, "Clerk of Court", "clerk.name")}
                  </p>
                  <p className="clerk-detail text-gray-700 font-semibold text-base md:text-lg mb-3">
                    {getSafeFieldValue(county.clerk?.title, "Clerk Office", "clerk.title")}
                  </p>
                  <a
                    href={`tel:${getSafeFieldValue(county.clerk?.phone || county.courthouse?.phone, "", "phone").replace(/\D/g, '')}`}
                    className="inline-flex items-center text-blue-700 hover:text-blue-900 font-semibold transition-colors duration-200"
                  >
                    <Phone className="h-4 w-4 mr-1.5" aria-hidden="true" />
                    <span>{getSafeFieldValue(county.clerk?.phone || county.courthouse?.phone, "Contact for details", "phone")}</span>
                  </a>
                </div>
              </div>

              <div className="text-center">
                <div className="bg-white rounded-lg p-6 shadow-sm border-2 border-orange-300">
                  <Clock className="h-8 w-8 text-orange-600 mx-auto mb-3" />
                  <h3 className="text-lg font-semibold text-gray-900">Tax Deed Deadline</h3>
                  <p className="text-gray-600 font-semibold">{county.deadlines.taxDeedSurplus}</p>
                  <p className="text-sm text-gray-500">From sale date</p>
                </div>
              </div>

              <div className="text-center">
                <div className="bg-white rounded-lg p-6 shadow-sm border-2 border-blue-200">
                  <Scale className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                  <h3 className="text-lg font-semibold text-gray-900">Area</h3>
                  <p className="text-gray-600">{getSafeFieldValue(county.geography?.area, "N/A", "geography.area")}</p>
                  <p className="text-sm text-gray-500">{county.geography?.neighbors?.length || 0} neighboring counties</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Critical Deadlines Warning - MOVED UP for better visibility */}
        <section className="py-12 sm:py-16 bg-gradient-to-r from-red-50 to-orange-50 border-y-2 border-red-200">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="bg-red-100 rounded-full p-3 w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                <Calendar className="h-8 w-8 text-red-600" />
              </div>
              <h2 className="text-3xl font-bold text-red-900 mb-4">
                ⚠️ Critical Deadline Warning
              </h2>
              <p className="text-lg text-red-800 mb-8">
                {county.name} surplus fund deadlines are strictly enforced. Missing a deadline means
                permanent loss of your money to the county. Don&apos;t lose your {county.majorCities[0]} surplus!
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 mb-8">
                <div className="bg-white rounded-lg p-4 border-2 border-red-300 shadow-sm">
                  <h3 className="font-semibold text-red-900 mb-2">Tax Deed Sales</h3>
                  <p className="text-red-700 font-bold text-lg">{county.deadlines.taxDeedSurplus}</p>
                </div>
                <div className="bg-white rounded-lg p-4 border-2 border-red-300 shadow-sm">
                  <h3 className="font-semibold text-red-900 mb-2">Foreclosure Sales</h3>
                  <p className="text-red-700 font-bold text-lg">{county.deadlines.foreclosureSurplus}</p>
                </div>
                <div className="bg-white rounded-lg p-4 border-2 border-red-300 shadow-sm">
                  <h3 className="font-semibold text-red-900 mb-2">Claim Window</h3>
                  <p className="text-red-700 font-bold text-lg">{county.deadlines.claimWindow}</p>
                </div>
              </div>

              <Button size="lg" variant="cta" asChild className="bg-red-600 hover:bg-red-700 shadow-lg">
                <Link href={statePath ? `${statePath}/eligibility-checker` : "/eligibility-checker"}>
                  Check Your Eligibility Today
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Courthouse Visuals - Image & Map */}
        <section className="py-16 sm:py-20 bg-white border-b border-gray-200">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Visit the {county.name} Courthouse
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                View the courthouse and get interactive directions to the {county.name} County Clerk&apos;s office.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              {/* Courthouse Image */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{county.name} Courthouse</h3>
                <CourthouseImage
                  src={county.courthouse.imageUrl}
                  alt={`${county.name} Courthouse building located at ${getSafeFieldValue(county.courthouse?.address, "", "courthouse.address")}, ${getSafeFieldValue(county.courthouse?.city, "N/A", "courthouse.city")}, ${county.stateCode}`}
                  countyName={county.name}
                  className="w-full h-80"
                  priority={true}
                />
                <p className="mt-4 text-sm text-gray-600">
                  The {county.name} Courthouse in {county.courthouse.city} handles all surplus fund claims and county court proceedings.
                </p>
              </div>

              {/* Interactive Map */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Interactive Location Map</h3>
                <GoogleMapsEmbed
                  countyName={county.name}
                  courthouseAddress={`${getSafeFieldValue(county.courthouse?.address, "", "courthouse.address")}, ${getSafeFieldValue(county.courthouse?.city, "N/A", "courthouse.city")}, ${county.stateCode} ${getSafeFieldValue(county.courthouse?.zip, "", "courthouse.zip")}`}
                  coordinates={county.geography?.coordinates || { lat: 0, lng: 0 }}
                  className="h-80"
                />
              </div>
            </div>
          </div>
        </section>

        {/* County Boundary Map - MOVED next to Courthouse for context */}
        <section className="py-12 sm:py-20 bg-gray-50 border-b border-gray-200">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                {county.name} County Boundary Map
              </h2>
              <p className="mt-4 text-lg leading-8 text-gray-600">
                Interactive map showing the geographical boundaries of {county.name} County, {county.stateCode}.
              </p>
            </div>
            <div className="max-w-4xl mx-auto">
              <CountyBoundaryMap
                countyName={county.name}
                stateCode={county.stateCode}
                className="w-full h-[400px]"
              />
            </div>
          </div>
        </section>

        {/* County Specifics - MOVED UP for better flow */}
        <section className="py-16 sm:py-24 lg:py-28 bg-white border-b border-gray-200">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Why {county.name} Expertise Matters
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                With {county.population.toLocaleString()} residents and major cities like {county.majorCities.slice(0, 3).join(", ")}, {county.name} has unique surplus fund opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  {county.name} Market Dynamics
                </h3>
                <div className="space-y-4">
                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">High Property Values</h4>
                      <p className="text-gray-600">Median home value of {getSafeFieldValue(county.demographics?.medianHomeValue, "N/A", "demographics.medianHomeValue")} leads to substantial surplus amounts.</p>
                    </div>
                  </div>

                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Major Population Center</h4>
                      <p className="text-gray-600">{county.population.toLocaleString()} residents create active real estate market and frequent surplus opportunities.</p>
                    </div>
                  </div>

                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Diverse Property Types</h4>
                      <p className="text-gray-600">From residential homes in {county.majorCities[0]} to commercial properties, various property types generate surplus.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Local Recovery Process
                </h3>
                <div className="space-y-6">
                  {processSteps.map((step) => (
                    <div key={step.step} className="flex">
                      <div className="flex-shrink-0">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                          <span className="text-blue-600 font-semibold">{step.step}</span>
                        </div>
                      </div>
                      <div className="ml-4">
                        <h4 className="text-lg font-semibold text-gray-900">{step.title}</h4>
                        <p className="text-gray-600">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Recovery Process Section - Two Column Layout (65/35) */}
        <section className="py-16 sm:py-24 bg-gradient-to-br from-gray-50 to-blue-50 border-b border-gray-200">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                {county.name} Recovery Process
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Our proven 5-step process for recovering surplus funds in {county.name}. We handle everything from research to final payment.
              </p>
            </div>

            {/* Two Column Layout - Main Timeline (65%) + Sidebar (35%) */}
            <RecoveryProcessLayout
              mainContent={
                <div className="bg-white rounded-xl shadow-lg p-8 lg:p-12">
                  <h3 className="text-2xl font-bold text-gray-900 mb-8">5-Step Recovery Timeline</h3>
                  <div className="space-y-12">
                    {processSteps.map((step, index) => (
                      <div key={step.step} className="relative">
                        {/* Connector line */}
                        {index < processSteps.length - 1 && (
                          <div className="absolute left-5 top-12 bottom-0 w-0.5 bg-gradient-to-b from-blue-200 to-blue-100" />
                        )}
                        <div className="flex items-start">
                          <div className="flex-shrink-0">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-blue-700 shadow-lg">
                              <span className="text-white font-bold text-lg">{step.step}</span>
                            </div>
                          </div>
                          <div className="ml-6 flex-1">
                            <h4 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h4>
                            <p className="text-gray-700 leading-relaxed">{step.description}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              }
              sidebar={
                <div className="space-y-6">
                  <EligibilityCard
                    countyName={county.name}
                    eligibilityLink={statePath ? `${statePath}/eligibility-checker` : "/eligibility-checker"}
                  />
                  <WhyChooseUsCard />
                </div>
              }
            />
          </div>
        </section>

        {/* Courthouse & Contact Information */}
        <section className="py-16 sm:py-20 bg-gray-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  {county.name} Courthouse Information
                </h3>
                <div className="bg-white rounded-lg p-6 shadow-sm space-y-4">
                  <div className="flex items-start">
                    <Building2 className="h-5 w-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900">Address</h4>
                      <p className="text-gray-600">{getSafeFieldValue(county.courthouse?.address, "Contact for details", "courthouse.address")}, {getSafeFieldValue(county.courthouse?.city, "N/A", "courthouse.city")}, {county.stateCode} {getSafeFieldValue(county.courthouse?.zip, "", "courthouse.zip")}</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <Phone className="h-5 w-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900">Clerk&apos;s Office</h4>
                      <p className="text-gray-600">{county.courthouse.phone}</p>
                    </div>
                  </div>

                  {county.clerk.name && (
                    <div className="flex items-start">
                      <Users className="h-5 w-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-gray-900">County Clerk</h4>
                        <p className="text-gray-600">{county.clerk.name}</p>
                        <p className="text-sm text-gray-500">{county.clerk.title}</p>
                      </div>
                    </div>
                  )}

                  {county.courthouse.hours && (
                    <div className="flex items-start">
                      <Clock className="h-5 w-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-gray-900">Office Hours</h4>
                        <p className="text-gray-600">{county.courthouse.hours}</p>
                      </div>
                    </div>
                  )}

                  {county.courthouse.website && (
                    <div className="flex items-start">
                      <Building2 className="h-5 w-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-gray-900">Website</h4>
                        <a
                          href={county.courthouse.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          {county.courthouse.website.replace(/^https?:\/\//, '')}
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Major Cities in {county.name}
                </h3>
                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <div className="grid grid-cols-2 gap-4">
                    {county.majorCities.map((city) => (
                      <div key={city} className="flex items-center">
                        <MapPin className="h-4 w-4 text-blue-600 mr-2" />
                        <span className="text-gray-700">{city}</span>
                      </div>
                    ))}
                  </div>

                  {county.geography.neighbors.length > 0 && (
                    <div className="mt-6 pt-6 border-t border-gray-200">
                      <h4 className="font-semibold text-gray-900 mb-3">Neighboring Counties</h4>
                      <div className="flex flex-wrap gap-2">
                        {county.geography.neighbors.map((neighbor) => (
                          <span
                            key={neighbor}
                            className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800"
                          >
                            {neighbor}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* State-Specific Law Section */}
        <section className="py-16 sm:py-24 bg-white border-b border-gray-200">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                {county.state} Surplus Fund Laws
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Understanding {county.laws.stateStatute} and how it protects your right to surplus funds in {county.name}.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Key Legal Requirements</h3>
                <div className="space-y-4">
                  <div className="border-l-4 border-blue-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">{county.laws.stateStatute}</h4>
                    <p className="text-gray-600">
                      {county.name} follows {county.state} law for {county.laws.claimType}. This statute governs how surplus funds are calculated, held, and disbursed.
                    </p>
                  </div>

                  {county.laws.interestRate && (
                    <div className="border-l-4 border-blue-500 pl-4">
                      <h4 className="font-semibold text-gray-900 mb-2">Interest on Held Funds</h4>
                      <p className="text-gray-600">
                        The county earns {county.laws.interestRate} on surplus funds held in custody, creating incentive to return funds promptly when properly claimed.
                      </p>
                    </div>
                  )}

                  <div className="border-l-4 border-blue-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Proof of Ownership Required</h4>
                    <p className="text-gray-600">
                      Claimants must provide documented proof of ownership or interest in the property at the time of sale. Proper documentation is critical for success.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">{county.name} Statistics</h3>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="bg-blue-50 rounded-lg p-6">
                    <p className="text-3xl font-bold text-blue-600 mb-2">
                      {getSafeFieldValue(county.demographics?.medianIncome, "N/A", "demographics.medianIncome")}
                    </p>
                    <p className="text-gray-700 font-medium">Median Income</p>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-6">
                    <p className="text-3xl font-bold text-blue-600 mb-2">
                      {getSafeFieldValue(county.demographics?.medianHomeValue, "N/A", "demographics.medianHomeValue")}
                    </p>
                    <p className="text-gray-700 font-medium">Median Home Value</p>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-6">
                    <p className="text-3xl font-bold text-blue-600 mb-2">
                      {county.population?.toLocaleString() || "N/A"}
                    </p>
                    <p className="text-gray-700 font-medium">County Population</p>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-6">
                    <p className="text-3xl font-bold text-blue-600 mb-2">
                      {getSafeFieldValue(county.geography?.area, "N/A", "geography.area")}
                    </p>
                    <p className="text-gray-700 font-medium">County Area</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section - Two Column Layout */}
        <section className="py-16 sm:py-24 lg:py-32 bg-white border-b border-gray-200">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                {county.name} Surplus Funds FAQ
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Common questions about surplus fund recovery in {county.name}, {county.state}.
              </p>
            </div>

            {/* Two Column Layout - FAQ Accordion (65%) + Sidebar (35%) */}
            <FAQLayout
              mainContent={
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((faq, index) => (
                    <AccordionItem key={index} value={`item-${index}`}>
                      <AccordionTrigger className="text-left hover:text-blue-600 hover:no-underline px-4">
                        <span className="text-lg font-semibold text-gray-900">{faq.question}</span>
                      </AccordionTrigger>
                      <AccordionContent className="px-4">
                        <p className="text-gray-600 leading-relaxed pt-2 pb-4">
                          {faq.answer}
                        </p>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              }
              sidebar={
                <div className="space-y-6">
                  <LegalReferenceCard
                    legalStatutes={[
                      {
                        citation: county.laws.stateStatute,
                        description: `${county.name} follows ${county.state} law for ${county.laws.claimType}. This statute governs how surplus funds are calculated, held, and disbursed.`,
                        category: 'tax_deed'
                      },
                      county.laws.interestRate ? {
                        citation: 'Interest on Held Funds',
                        description: `The county earns ${county.laws.interestRate} on surplus funds held in custody, creating incentive to return funds promptly when properly claimed.`,
                        category: 'general'
                      } : null,
                      {
                        citation: 'Proof of Ownership Required',
                        description: 'Claimants must provide documented proof of ownership or interest in property at time of sale. Proper documentation is critical for success.',
                        category: 'general'
                      }
                    ].filter(Boolean)}
                  />
                  <RelatedResourcesCard />
                </div>
              }
            />
          </div>
        </section>

        {/* Services Links */}
        <section className="py-16 sm:py-20 bg-blue-50 border-b border-gray-200">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Our {county.name} Services
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Specialized surplus recovery services for all types of property sales in {county.name}.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <DollarSign className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Tax Deed Surplus Recovery</h3>
                <p className="text-gray-600 mb-4">
                  Recover surplus funds from {county.name} tax deed sales. We handle all paperwork and county procedures.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href={statePath ? `${statePath}/services/tax-deed-surplus` : "/services/tax-deed-surplus"}>
                    Learn More
                  </Link>
                </Button>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Scale className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Foreclosure Surplus Recovery</h3>
                <p className="text-gray-600 mb-4">
                  Professional assistance with foreclosure surplus claims in {county.name} courts and clerk offices.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href={statePath ? `${statePath}/services/foreclosure-surplus` : "/services/foreclosure-surplus"}>
                    Learn More
                  </Link>
                </Button>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Users className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Full Recovery Service</h3>
                <p className="text-gray-600 mb-4">
                  Complete surplus fund recovery service covering all types of sales and procedures in {county.name}.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href={statePath ? `${statePath}/services/surplus-recovery` : "/services/surplus-recovery"}>
                    Learn More
                  </Link>
                </Button>
              </div>
            </div>

            {/* Callout Examples - Feature #52 */}
            <div className="mt-12 space-y-6">
              <Callout variant="info" title="Important Information">
                We specialize in {county.name} surplus fund recovery with deep knowledge of local procedures and deadlines.
                Our team has successfully recovered funds for hundreds of former property owners throughout {county.state}.
              </Callout>

              <Callout variant="success" title="No Upfront Fees">
                We work on a contingency basis - you only pay if we successfully recover your surplus funds.
                This means zero financial risk to you when you work with our experienced team.
              </Callout>

              <Callout variant="warning" title="Act Quickly">
                {county.name} has strict deadlines for surplus fund claims. Waiting too long could mean permanent loss
                of your entitled funds. Contact us today for a free eligibility check before time runs out.
              </Callout>
            </div>
          </div>
        </section>

        {/* Related Counties - Neighboring Counties */}
        {county.geography.neighbors.length > 0 && (
          <section className="py-16 sm:py-20 bg-white border-b border-gray-200">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
              <NeighboringCounties
                currentCounty={county.name}
                neighboringCounties={county.geography.neighbors}
                currentState={county.state}
              />
            </div>
          </section>
        )}

        {/* Related Counties - Popular Counties */}
        <section className="py-16 sm:py-20 bg-gray-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <PopularCounties
              limit={6}
              currentStateCode={county.stateCode}
              currentCountySlug={county.slug}
            />
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 sm:py-32 bg-blue-900">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold text-white mb-6">
                Don&apos;t Let {county.name} Keep Your Money
              </h2>
              <p className="text-blue-100 mb-8 text-lg">
                If you lost property to tax sale or foreclosure in {county.name}, you may be entitled to substantial surplus funds.
                Our experts know the county&apos;s procedures and can help you recover what&apos;s rightfully yours.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="cta" asChild>
                  <Link href={statePath ? `${statePath}/eligibility-checker` : "/eligibility-checker"}>
                    Free Eligibility Check
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="phone" asChild>
                  <Link href={statePath ? `${statePath}/contact` : "/contact"}>
                    Contact Our Experts
                  </Link>
                </Button>
              </div>

              <div className="mt-8 text-sm text-blue-200 space-y-2">
                <p>✓ No upfront fees - we only get paid when you do</p>
                <p>✓ {county.name} procedure experts</p>
                <p>✓ {county.laws.stateStatute} specialists</p>
              </div>
            </div>
          </div>
        </section>

        {/* Mobile Floating CTA - Thumb Zone Optimized */}
        <MobileFloatingCTA countyName={county.name} statePath={statePath} />
      </div>
    </>
  )
}
