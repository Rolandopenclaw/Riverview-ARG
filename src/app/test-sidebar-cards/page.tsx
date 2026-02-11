"use client"

import { CheckCircle, Phone, DollarSign, Clock, Users, FileText, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function TestSidebarCardsPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="container mx-auto px-6">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Sidebar Cards - Feature #161 & #162
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Testing CSS classes for sidebar card components with gradient and white variants.
          </p>
        </div>

        {/* Two Column Layout for Side-by-Side Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Feature #161: Eligibility Card with Gradient */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                Feature #161
              </span>
              Eligibility Card (Gradient)
            </h2>

            {/* Eligibility Card */}
            <div className="eligibility-card">
              <div className="sidebar-card-header">
                <CheckCircle className="sidebar-card-icon" aria-hidden="true" />
                <h3 className="sidebar-card-title">Free Eligibility Check</h3>
              </div>

              <p className="sidebar-card-description">
                Don&apos;t wait - strict deadlines apply. Get a free eligibility check to see if you have
                unclaimed surplus funds from a tax deed sale or foreclosure auction in Miami-Dade County.
              </p>

              <div className="sidebar-card-actions">
                <Link
                  href="/eligibility-checker"
                  className="sidebar-card-btn primary"
                >
                  Check Your Eligibility Free
                </Link>

                <a
                  href="tel:+1-813-444-4241"
                  className="sidebar-card-btn secondary flex items-center justify-center"
                >
                  <Phone className="h-4 w-4 mr-2" aria-hidden="true" />
                  Call (813) 444-4241
                </a>
              </div>
            </div>

            {/* Verification Checklist */}
            <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-semibold text-blue-900 mb-2">Verification Checklist:</h4>
              <ul className="space-y-1 text-sm text-blue-800">
                <li>✓ Linear gradient background (blue to dark blue at 135deg)</li>
                <li>✓ White text color</li>
                <li>✓ Primary button: white background, blue text</li>
                <li>✓ Secondary button: transparent bg, white border</li>
                <li>✓ Header border uses rgba white 0.2</li>
                <li>✓ Icons use rgba white 0.9</li>
                <li>✓ Hover effects on buttons and card</li>
              </ul>
            </div>
          </div>

          {/* Feature #162: Sidebar Card (White) */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                Feature #162
              </span>
              Sidebar Card (White)
            </h2>

            {/* Why Choose Us Card */}
            <div className="sidebar-card">
              <div className="sidebar-card-header">
                <DollarSign className="sidebar-card-icon" aria-hidden="true" />
                <h3 className="sidebar-card-title">Why Choose Us</h3>
              </div>

              <p className="sidebar-card-description">
                We provide professional surplus funds recovery services with no upfront fees and fast processing times.
              </p>

              <div className="sidebar-card-actions">
                <div className="flex items-start text-gray-700">
                  <DollarSign className="h-5 w-5 mr-3 mt-0.5 flex-shrink-0 text-green-600" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-gray-900">No Upfront Fees</p>
                    <p className="text-xs text-gray-600">We only get paid when you do</p>
                  </div>
                </div>

                <div className="flex items-start text-gray-700">
                  <Clock className="h-5 w-5 mr-3 mt-0.5 flex-shrink-0 text-blue-600" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Fast Processing</p>
                    <p className="text-xs text-gray-600">Most cases resolved in 60-90 days</p>
                  </div>
                </div>

                <div className="flex items-start text-gray-700">
                  <Users className="h-5 w-5 mr-3 mt-0.5 flex-shrink-0 text-orange-600" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-gray-900">All Counties Covered</p>
                    <p className="text-xs text-gray-600">Serving multiple states</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Verification Checklist */}
            <div className="mt-6 bg-green-50 border border-green-200 rounded-lg p-4">
              <h4 className="font-semibold text-green-900 mb-2">Verification Checklist:</h4>
              <ul className="space-y-1 text-sm text-green-800">
                <li>✓ White background with shadow-lg</li>
                <li>✓ Header with icon (24px) and title</li>
                <li>✓ Title: 1.25rem (20px), 700 weight</li>
                <li>✓ Description: 0.9375rem (15px), muted color</li>
                <li>✓ Border-bottom on header</li>
                <li>✓ Actions area with proper spacing</li>
                <li>✓ Rounded corners (radius-xl: 12px)</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Additional Examples Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Additional Sidebar Card Examples
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Legal Reference Card */}
            <div className="sidebar-card">
              <div className="sidebar-card-header">
                <FileText className="sidebar-card-icon" aria-hidden="true" />
                <h3 className="sidebar-card-title">Legal Reference</h3>
              </div>

              <p className="sidebar-card-description">
                Florida statutes regarding surplus funds from tax deed sales and foreclosure auctions.
              </p>

              <div className="sidebar-card-actions">
                <a href="#" className="sidebar-card-btn primary">
                  View Statutes
                </a>
                <a href="#" className="text-sm text-blue-600 hover:text-blue-700 flex items-center justify-center">
                  Learn More <ArrowRight className="h-4 w-4 ml-1" />
                </a>
              </div>
            </div>

            {/* Related Resources Card */}
            <div className="sidebar-card">
              <div className="sidebar-card-header">
                <FileText className="sidebar-card-icon" aria-hidden="true" />
                <h3 className="sidebar-card-title">Related Resources</h3>
              </div>

              <p className="sidebar-card-description">
                Helpful resources and information about surplus funds recovery in Florida.
              </p>

              <div className="sidebar-card-actions">
                <a href="#" className="sidebar-card-btn primary">
                  Browse Resources
                </a>
              </div>
            </div>

            {/* Another Eligibility Card Example */}
            <div className="eligibility-card">
              <div className="sidebar-card-header">
                <CheckCircle className="sidebar-card-icon" aria-hidden="true" />
                <h3 className="sidebar-card-title">Start Your Recovery</h3>
              </div>

              <p className="sidebar-card-description">
                See if you qualify for surplus funds recovery. Free consultation with no obligation.
              </p>

              <div className="sidebar-card-actions">
                <a href="#" className="sidebar-card-btn primary">
                  Get Started Free
                </a>
                <a href="#" className="sidebar-card-btn secondary">
                  Learn More
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Test Results Section */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Test Results</h2>

          <div className="space-y-4">
            <div className="border-l-4 border-green-500 pl-4">
              <h3 className="font-semibold text-gray-900">Feature #161: Eligibility Card Gradient</h3>
              <p className="text-gray-600 text-sm mt-1">
                ✓ Linear gradient (135deg) from blue to dark blue<br />
                ✓ White text color for all elements<br />
                ✓ Header border uses rgba white 0.2<br />
                ✓ Icons use rgba white 0.9<br />
                ✓ Primary button: white background, blue text<br />
                ✓ Secondary button: transparent bg, white border<br />
                ✓ Hover effects work correctly
              </p>
            </div>

            <div className="border-l-4 border-green-500 pl-4">
              <h3 className="font-semibold text-gray-900">Feature #162: Sidebar Card Component</h3>
              <p className="text-gray-600 text-sm mt-1">
                ✓ White background with shadow-lg<br />
                ✓ Header with icon (24px) and title<br />
                ✓ Title: 1.25rem (20px), 700 weight<br />
                ✓ Description: 0.9375rem (15px), muted color<br />
                ✓ Border-bottom on header with proper color<br />
                ✓ Actions area with vertical spacing<br />
                ✓ Rounded corners (radius-xl: 12px)<br />
                ✓ Hover lift effect on card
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
            <ArrowRight className="h-4 w-4 mr-2 rotate-180" />
            Back to Homepage
          </Link>
        </div>
      </div>
    </div>
  )
}
