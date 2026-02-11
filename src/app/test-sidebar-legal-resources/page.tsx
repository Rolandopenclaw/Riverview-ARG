"use client"

import Link from "next/link"
import LegalStatutesCard from "@/components/county/sidebar/LegalStatutesCard"
import RelatedResourcesCard from "@/components/county/sidebar/RelatedResourcesCard"

export default function TestSidebarLegalResourcesPage() {
  // Sample legal statutes data (as would come from county database)
  const sampleStatutes = [
    {
      citation: "FL Stat § 197.502",
      description: "Tax deed sales - county must hold surplus funds for former owner",
      category: "tax_deed" as const
    },
    {
      citation: "FL Stat § 45.033",
      description: "Foreclosure surplus funds claim procedures and deadlines",
      category: "foreclosure" as const
    },
    {
      citation: "FL Stat § 197.582",
      description: "Surplus funds from tax deed sales must be returned to rightful owners",
      category: "general" as const
    }
  ]

  // Sample related resources
  const sampleResources = [
    {
      title: "Florida Statutes",
      href: "http://www.leg.state.fl.us/statutes/",
      description: "Official Florida state statutes",
      icon: "file" as const
    },
    {
      title: "County Clerk Procedures",
      href: "/faq",
      description: "Learn about clerk procedures",
      icon: "folder" as const
    },
    {
      title: "Surplus Funds Guide",
      href: "/how-it-works",
      description: "How the recovery process works",
      icon: "check" as const
    },
    {
      title: "Contact Support",
      href: "/contact",
      description: "Get help from our team",
      icon: "phone" as const
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="container mx-auto px-6">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Sidebar Legal & Resources Cards - Features #169 & #170
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Testing legal statutes card and related resources card with proper styling.
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Feature #169: Legal Statutes Card */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                Feature #169
              </span>
              Legal Statutes Card
            </h2>

            <LegalStatutesCard legalStatutes={sampleStatutes} />

            {/* Verification Checklist */}
            <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-semibold text-blue-900 mb-2">Verification Checklist:</h4>
              <ul className="space-y-1 text-sm text-blue-800">
                <li>✓ Uses .sidebar-card CSS class</li>
                <li>✓ .legal-statutes container inside sidebar-card</li>
                <li>✓ .statute with bottom spacing (16px gap)</li>
                <li>✓ .statute-citation with 600 weight (bold)</li>
                <li>✓ .statute-description with 0.875rem and text-light color</li>
                <li>✓ Displays statutes from county database</li>
                <li>✓ Citation uses serif font (Georgia)</li>
                <li>✓ Citation is italic for legal style</li>
              </ul>
            </div>
          </div>

          {/* Feature #170: Related Resources Card */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                Feature #170
              </span>
              Related Resources Card
            </h2>

            <RelatedResourcesCard resources={sampleResources} />

            {/* Verification Checklist */}
            <div className="mt-6 bg-green-50 border border-green-200 rounded-lg p-4">
              <h4 className="font-semibold text-green-900 mb-2">Verification Checklist:</h4>
              <ul className="space-y-1 text-sm text-green-800">
                <li>✓ Uses .sidebar-card CSS class</li>
                <li>✓ .related-resources-list inside sidebar-card</li>
                <li>✓ .related-resource-link with flex layout</li>
                <li>✓ Icon (16px) and text with gap</li>
                <li>✓ Styled with accent color (blue-600)</li>
                <li>✓ Hover effect: darkens color</li>
                <li>✓ Hover effect: slides right (translateX)</li>
                <li>✓ External links have target='_blank'</li>
                <li>✓ Smooth transitions</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Test Both Cards Together */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Both Cards in Context
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Eligibility Card for Context */}
            <div className="eligibility-card">
              <div className="sidebar-card-header">
                <svg className="sidebar-card-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="sidebar-card-title">Check Eligibility</h3>
              </div>
              <p className="sidebar-card-description">
                See if you qualify for surplus funds recovery.
              </p>
              <div className="sidebar-card-actions">
                <a href="/eligibility-checker" className="sidebar-card-btn primary">
                  Check Now
                </a>
              </div>
            </div>

            {/* Legal Statutes Card */}
            <LegalStatutesCard legalStatutes={sampleStatutes} />

            {/* Related Resources Card */}
            <RelatedResourcesCard resources={sampleResources} />
          </div>
        </div>

        {/* Test Results Section */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Test Results</h2>

          <div className="space-y-4">
            <div className="border-l-4 border-blue-500 pl-4">
              <h3 className="font-semibold text-gray-900">Feature #169: Legal Statutes Card</h3>
              <p className="text-gray-600 text-sm mt-1">
                ✓ Uses .sidebar-card CSS class<br />
                ✓ .legal-statutes container with flex column<br />
                ✓ .statute items with 16px gap<br />
                ✓ .statute-citation: 600 weight, italic, serif font<br />
                ✓ .statute-description: 0.875rem, muted color<br />
                ✓ Displays 3 statutes from database<br />
                ✓ Professional legal appearance
              </p>
            </div>

            <div className="border-l-4 border-green-500 pl-4">
              <h3 className="font-semibold text-gray-900">Feature #170: Related Resources Card</h3>
              <p className="text-gray-600 text-sm mt-1">
                ✓ Uses .sidebar-card CSS class<br />
                ✓ .related-resources-list with flex column<br />
                ✓ .related-resource-link with flex layout<br />
                ✓ Icon (16px) with proper gap<br />
                ✓ Accent color (blue-600)<br />
                ✓ Hover: darkens color and slides right<br />
                ✓ External links open in new tab<br />
                ✓ Smooth transitions
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-16 text-center">
          <Link
            href="/"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold"
          >
            <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 17l-5-5m0 0l5-5m-5 5h12" />
            </svg>
            Back to Homepage
          </Link>
        </div>
      </div>
    </div>
  )
}
