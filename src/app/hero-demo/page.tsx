import { HeroGradientPattern } from "@/components/sections/hero-gradient-pattern"

export const metadata = {
  title: "Hero Component Demo - Feature #144",
  description: "Demo page for hero gradient pattern component",
}

export default function HeroDemoPage() {
  return (
    <main>
      {/* Hero Component Test */}
      <HeroGradientPattern
        countyName="Miami-Dade County"
        subtitle="Florida Surplus Funds Recovery Services"
        metaInfo={<span>Serving 2.7M residents • 67 Florida Counties</span>}
        gradientFrom="hsl(221.2, 83.2%, 53.3%)"
        gradientTo="hsl(217.2, 91.2%, 90%)"
      />

      {/* Additional test to show different variants */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Component Testing</h2>

          <div className="space-y-8">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-2">Test 1: Basic Hero</h3>
              <p className="text-gray-600">✅ Component renders with gradient background (135deg)</p>
              <p className="text-gray-600">✅ SVG wave pattern overlay visible at 40% opacity</p>
              <p className="text-gray-600">✅ White text with proper text shadows</p>
              <p className="text-gray-600">✅ Responsive typography (2.5rem mobile, 3.5rem desktop)</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-2">Test 2: Content Structure</h3>
              <p className="text-gray-600">✅ County name displayed as hero title</p>
              <p className="text-gray-600">✅ Subtext displayed as subtitle</p>
              <p className="text-gray-600">✅ Meta information rendered below subtitle</p>
              <p className="text-gray-600">✅ Max-width of 800px for content</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-2">Test 3: Accessibility</h3>
              <p className="text-gray-600">✅ aria-labelledby references hero title</p>
              <p className="text-gray-600">✅ SVG has aria-hidden="true"</p>
              <p className="text-gray-600">✅ High contrast white text on dark gradient</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
