"use client"

import { HeroBadge } from "@/components/ui/hero-badge"
import { StatCard } from "@/components/ui/stat-card"
import { DeadlineSection, DeadlineCard } from "@/components/ui/deadline-cards"
import { MapPin, Users, DollarSign, Building, Check, TrendingUp } from "lucide-react"

export default function TestComponentsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section with Badges */}
      <section className="hero relative">
        <div className="hero-content">
          <h1 className="hero-title">Component Test Page</h1>
          <p className="hero-subtitle">
            Testing Hero Badge and Stat Card components
          </p>

          {/* Hero Badges - Feature #145 */}
          <div className="flex flex-wrap gap-4 justify-center mt-8">
            <HeroBadge icon={<MapPin className="w-4 h-4" />}>
              Florida Asset Recovery
            </HeroBadge>
            <HeroBadge icon={<Check className="w-4 h-4" />}>
              Texas Surplus Recovery
            </HeroBadge>
            <HeroBadge icon={<Building className="w-4 h-4" />}>
              Georgia Clerk Services
            </HeroBadge>
          </div>

          {/* Hero Badges with variants */}
          <div className="flex flex-wrap gap-4 justify-center mt-6">
            <HeroBadge variant="default" icon={<MapPin className="w-4 h-4" />}>
              Default Badge
            </HeroBadge>
            <HeroBadge variant="primary" icon={<Users className="w-4 h-4" />}>
              Primary Badge
            </HeroBadge>
            <HeroBadge variant="secondary" icon={<DollarSign className="w-4 h-4" />}>
              Secondary Badge
            </HeroBadge>
          </div>
        </div>
      </section>

      {/* Stat Cards Section - Feature #147 */}
      <section className="container py-16">
        <h2 className="text-3xl font-bold text-center mb-12">
          Stat Card Components
        </h2>

        {/* Default stat cards with staggered animation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <StatCard
            value="$15M+"
            label="Recovered"
            description="Total surplus funds recovered across all states"
            animated
            animateIndex={0}
          />
          <StatCard
            value="2,500+"
            label="Cases"
            description="Successfully processed surplus funds cases"
            animated
            animateIndex={1}
          />
          <StatCard
            value="50"
            label="States"
            description="Serving all 50 states nationwide"
            animated
            animateIndex={2}
          />
          <StatCard
            value="98%"
            label="Success Rate"
            description="Client satisfaction and recovery success"
            animated
            animateIndex={3}
          />
        </div>

        {/* Default stat cards with staggered animation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <StatCard
            value="$15M+"
            label="Recovered"
            description="Total surplus funds recovered across all states"
            animated
            animateIndex={0}
          />
          <StatCard
            value="2,500+"
            label="Cases"
            description="Successfully processed surplus funds cases"
            animated
            animateIndex={1}
          />
          <StatCard
            value="50"
            label="States"
            description="Serving all 50 states nationwide"
            animated
            animateIndex={2}
          />
          <StatCard
            value="98%"
            label="Success Rate"
            description="Client satisfaction and recovery success"
            animated
            animateIndex={3}
          />
        </div>

        {/* Stat cards with icons */}
        <h3 className="text-2xl font-bold text-center mb-8">
          Stat Cards with Icons
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <StatCard
            icon={<MapPin className="w-8 h-8" />}
            value="Miami, FL"
            label="County Seat"
            description="Miami-Dade County"
            variant="bordered"
            animated
            animateIndex={0}
          />
          <StatCard
            icon={<Users className="w-8 h-8" />}
            value="2.7M"
            label="Residents"
            description="Estimated population count"
            variant="bordered"
            animated
            animateIndex={1}
          />
          <StatCard
            icon={<Building className="w-8 h-8" />}
            value="Historic"
            label="Courthouse"
            description="Built in 1928, renovated in 2015"
            variant="bordered"
            animated
            animateIndex={2}
          />
        </div>

        {/* Clerk card variant - Feature #148 */}
        <h3 className="text-2xl font-bold text-center mb-8">
          Clerk Card Variant (Feature #148)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <StatCard
            icon={<Building className="w-8 h-8" />}
            clerkName="John Smith"
            clerkNameDetail="Clerk of Court"
            phoneNumber="(305) 555-0123"
            variant="clerk"
            animated
            animateIndex={0}
          />
          <StatCard
            icon={<Building className="w-8 h-8" />}
            clerkName="Jane Doe"
            clerkNameDetail="Deputy Clerk"
            phoneNumber="(305) 555-0456"
            variant="clerk"
            animated
            animateIndex={1}
          />
          <StatCard
            icon={<Building className="w-8 h-8" />}
            clerkName="Robert Johnson"
            clerkNameDetail="Senior Clerk"
            phoneNumber="(305) 555-0789"
            variant="clerk"
            animated
            animateIndex={2}
          />
        </div>

        {/* Stat cards with trend indicators */}
        <h3 className="text-2xl font-bold text-center mb-8">
          Stat Cards with Trends
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <StatCard
            icon={<TrendingUp className="w-8 h-8 text-green-600" />}
            value="+23%"
            label="Growth"
            description="Increase in recovered funds this quarter"
            variant="bordered"
            animated
            animateIndex={0}
          />
          <StatCard
            icon={<DollarSign className="w-8 h-8" />}
            value="$4.2M"
            label="This Month"
            description="Total surplus funds recovered"
            variant="bordered"
            animated
            animateIndex={1}
          />
        </div>
      </section>

      {/* Deadline Section - Feature #151 */}
      <DeadlineSection
        title="Important Deadlines"
        subtitle="Don't miss these critical dates for your claim"
      >
        <DeadlineCard
          date="March 15, 2026"
          title="Initial Claim Deadline"
          description="Submit your initial claim paperwork before this date to be eligible for surplus funds recovery."
        />
        <DeadlineCard
          date="Tomorrow"
          title="Document Submission"
          description="Urgent: Submit all required documents immediately to avoid missing the deadline."
          urgent
        />
        <DeadlineCard
          date="April 30, 2026"
          title="Final Appeal Deadline"
          description="Last chance to appeal if your initial claim was denied. Contact us for assistance."
        />
      </DeadlineSection>

      {/* Feature verification checklist */}
      <section className="container py-16">
        <h2 className="text-3xl font-bold text-center mb-8">
          Feature Verification Checklist
        </h2>
        <div className="max-w-3xl mx-auto space-y-4">
          {/* Feature #145 Checklist */}
          <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-4 text-blue-900 dark:text-blue-100">
              Feature #145: Hero Badge Component
            </h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>Inline-flex layout with gap</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>Backdrop-filter blur(10px) and rgba white background</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>1px solid rgba white border with rounded-full</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>SVG icon sizing (16px) and font-weight 500</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>Displays &quot;Florida Asset Recovery&quot; or similar state-specific text</span>
              </li>
            </ul>
          </div>

          {/* Feature #147 Checklist */}
          <div className="bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-4 text-green-900 dark:text-green-100">
              Feature #147: Stat Card Component
            </h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>White card with rounded-xl corners</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>Shadow-lg elevation</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>Centered text alignment</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>Hover effect with translateY(-4px) and shadow-xl</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>Animated class with fadeInUp keyframe animation</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>data-animate attribute for staggered delays</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>Supports clerk-card variant</span>
              </li>
            </ul>
          </div>

          {/* Feature #148 Checklist */}
          <div className="bg-indigo-50 dark:bg-indigo-950 border border-indigo-200 dark:border-indigo-800 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-4 text-indigo-900 dark:text-indigo-100">
              Feature #148: Clerk Card Special Variant
            </h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>.clerk-card modifier class created</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>.stat-icon background uses --color-services-surface</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>Icon color uses --color-services-icon</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>.clerk-name with 1.5rem font size and bottom margin</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>.clerk-name-detail with 1.125rem size and primary color</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>.stat-trend in accent color with phone number</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>CSS variables for services theme defined</span>
              </li>
            </ul>
          </div>

          {/* Feature #151 Checklist */}
          <div className="bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-4 text-red-900 dark:text-red-100">
              Feature #151: Critical Deadline Warning Section
            </h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>.county-section--critical with red background (#FEF2F2) and borders</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>.deadline-icon with 64px size, critical background, rounded-full</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>Calendar SVG icon in white (32px)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>.deadline-cards-grid with 3-column layout at 640px</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>.deadline-card with white background and red border</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>.deadline-card--urgent variant with red background and white text</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Interactive Testing Section */}
      <section className="container py-16 mb-16">
        <h2 className="text-3xl font-bold text-center mb-8">
          Interactive Testing
        </h2>
        <p className="text-center text-muted-foreground mb-8">
          Hover over the cards and badges to see the hover effects. Click to test focus states.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h3 className="font-bold text-lg">Hover Effects Test</h3>
            <div className="flex flex-wrap gap-4">
              <HeroBadge icon={<MapPin className="w-4 h-4" />}>
                Hover Me
              </HeroBadge>
              <HeroBadge icon={<Users className="w-4 h-4" />}>
                And Me
              </HeroBadge>
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="font-bold text-lg">Card Hover Test</h3>
            <div className="grid grid-cols-2 gap-4">
              <StatCard value="Card 1" label="Hover" />
              <StatCard value="Card 2" label="Lift" />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
