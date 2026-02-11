"use client"

import { HeroBadge } from "@/components/ui/hero-badge"
import { StatCard } from "@/components/ui/stat-card"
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

        {/* Clerk card variant */}
        <h3 className="text-2xl font-bold text-center mb-8">
          Clerk Card Variant
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <StatCard
            value="John Smith"
            label="Clerk of Court"
            variant="clerk"
            animated
            animateIndex={0}
          />
          <StatCard
            value="Jane Doe"
            label="Deputy Clerk"
            variant="clerk"
            animated
            animateIndex={1}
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
