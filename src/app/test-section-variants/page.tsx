"use client"

import { MapPin, Phone, Building2, Calendar, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function TestSectionVariantsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="hero relative">
        <div className="hero-content">
          <h1 className="hero-title">County Section Variants Test</h1>
          <p className="hero-subtitle">
            Testing .county-section--split and .county-section--grid-layout variants
          </p>
        </div>
      </section>

      {/* Feature #152: Split Layout Variant (Image/Map Grid - 1fr/1fr at 768px) */}
      <section className="county-section county-section--split">
        <div className="county-section__container">
          <header className="county-section__header">
            <h2 className="county-section__title">Courthouse Visit Section</h2>
            <p className="county-section__subtitle">
              Feature #152: Split layout with image on left, map on right
            </p>
          </header>
          <div className="county-section__content">
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-gray-900">Visit the Courthouse</h3>
              <p className="text-gray-600">
                When visiting the Alachua County Courthouse, bring proper identification,
                all relevant documentation, and plan to arrive during business hours.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li>• Valid photo ID required</li>
                <li>• Property documents needed</li>
                <li>• Office hours: 8AM - 5PM</li>
                <li>• Free parking available</li>
              </ul>
              <Button variant="outline" asChild>
                <Link href="/contact">
                  Get Directions
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="bg-gray-200 rounded-lg min-h-[300px] flex items-center justify-center">
              <div className="text-center text-gray-500">
                <MapPin className="h-12 w-12 mx-auto mb-2" />
                <p>Map Placeholder</p>
                <p className="text-sm">(Should show embedded map)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature #154: Grid Layout Variant (2-Column Grid at 1024px) */}
      <section className="county-section county-section--grid-layout">
        <div className="county-section__container">
          <header className="county-section__header">
            <h2 className="county-section__title">Combined Info Section</h2>
            <p className="county-section__subtitle">
              Feature #154: 2-column grid layout for courthouse info + cities
            </p>
          </header>
          <div className="county-section__content">
            {/* Left column: Courthouse info */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-gray-900">Courthouse Information</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Building2 className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Address</h4>
                    <p className="text-gray-600">201 E University Ave, Gainesville, FL 32601</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Phone</h4>
                    <p className="text-gray-600">(352) 374-3636</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Hours</h4>
                    <p className="text-gray-600">Monday - Friday: 8:00 AM - 5:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right column: Cities/Neighbors */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-gray-900">Major Cities</h3>
              <div className="grid grid-cols-2 gap-3">
                {["Gainesville", "High Springs", "Newberry", "Archer", "Hawthorne"].map((city) => (
                  <div key={city} className="flex items-center gap-2 text-gray-700">
                    <MapPin className="h-4 w-4 text-blue-600" />
                    <span>{city}</span>
                  </div>
                ))}
              </div>

              <h3 className="text-xl font-bold text-gray-900 mt-8">Neighboring Counties</h3>
              <div className="flex flex-wrap gap-2">
                {["Bradford", "Clay", "Putnam", "Marion", "Levy", "Gilchrist"].map((county) => (
                  <span
                    key={county}
                    className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800"
                  >
                    {county}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Verification Checklist */}
      <section className="container py-16">
        <div className="max-w-4xl mx-auto space-y-6">
          <h2 className="text-3xl font-bold text-center mb-8">
            Feature Verification Checklist
          </h2>

          {/* Feature #152 Checklist */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-4 text-blue-900">
              Feature #152: Split Layout Section Variant
            </h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">✓</span>
                <span>.county-section--split variant class created</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">✓</span>
                <span>grid-template-columns: 1fr on mobile, 1fr 1fr on desktop</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">✓</span>
                <span>Gap of var(--spacing-6) (24px)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">✓</span>
                <span>Align items to center</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">✓</span>
                <span>Full-width on mobile with stacked content</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">✓</span>
                <span>Special handling for images/maps with rounded corners</span>
              </li>
            </ul>
          </div>

          {/* Feature #154 Checklist */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-4 text-green-900">
              Feature #154: Grid Layout Section Variant
            </h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>.county-section--grid-layout variant created</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>County section content uses display: grid</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>grid-template-columns: 1fr on mobile, 1fr 1fr at 1024px</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>Gap of var(--spacing-8) (32px)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>Align items to start</span>
              </li>
            </ul>
          </div>

          {/* Responsive Breakpoints Test */}
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-4 text-purple-900">
              Responsive Behavior Verification
            </h3>
            <div className="space-y-4 text-sm">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Split Layout (Feature #152)</h4>
                <ul className="space-y-1 text-gray-600">
                  <li>• Mobile (&lt;768px): Stacked vertically (1fr)</li>
                  <li>• Tablet+ (≥768px): Side-by-side (1fr 1fr)</li>
                  <li>• Content vertically centered</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Grid Layout (Feature #154)</h4>
                <ul className="space-y-1 text-gray-600">
                  <li>• Mobile (&lt;1024px): Stacked vertically (1fr)</li>
                  <li>• Desktop+ (≥1024px): Side-by-side (1fr 1fr)</li>
                  <li>• Content aligned to start</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Resize Test Instructions */}
      <section className="container py-8 bg-gray-100 rounded-lg">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-lg font-bold mb-2">Browser Resize Test</h3>
          <p className="text-gray-600 text-sm">
            Resize your browser window to test responsive behavior. The split layout should switch
            to side-by-side at 768px, and the grid layout should switch at 1024px.
          </p>
        </div>
      </section>
    </div>
  )
}
