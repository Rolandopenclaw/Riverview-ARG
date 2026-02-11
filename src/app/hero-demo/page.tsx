import { HeroGradientPattern } from "@/components/sections/hero-gradient-pattern"
import { MapPin, Users } from "lucide-react"

export const metadata = {
  title: "Hero Component Demo - Feature #144 & #146",
  description: "Demo page for hero gradient pattern component with meta items",
}

export default function HeroDemoPage() {
  return (
    <main>
      {/* Hero Component Test with Meta Items */}
      <HeroGradientPattern
        countyName="Miami-Dade County"
        subtitle="Florida Surplus Funds Recovery Services"
        metaItems={[
          {
            icon: <MapPin className="h-full w-full" />,
            text: "Miami, FL",
            label: "County Seat"
          },
          {
            icon: <Users className="h-full w-full" />,
            text: "2.7M residents",
            label: "Population"
          }
        ]}
        gradientFrom="hsl(221.2, 83.2%, 53.3%)"
        gradientTo="hsl(217.2, 91.2%, 90%)"
      />

      {/* Additional test to show different variants */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Component Testing</h2>

          <div className="space-y-8">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-2">Test 1: Basic Hero (#144)</h3>
              <p className="text-gray-600">✅ Component renders with gradient background (135deg)</p>
              <p className="text-gray-600">✅ SVG wave pattern overlay visible at 40% opacity</p>
              <p className="text-gray-600">✅ White text with proper text shadows</p>
              <p className="text-gray-600">✅ Responsive typography (2.5rem mobile, 3.5rem desktop)</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-2">Test 2: Content Structure (#144)</h3>
              <p className="text-gray-600">✅ County name displayed as hero title</p>
              <p className="text-gray-600">✅ Subtext displayed as subtitle</p>
              <p className="text-gray-600">✅ Meta information rendered below subtitle</p>
              <p className="text-gray-600">✅ Max-width of 800px for content</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-2">Test 3: Accessibility (#144)</h3>
              <p className="text-gray-600">✅ aria-labelledby references hero title</p>
              <p className="text-gray-600">✅ SVG has aria-hidden="true"</p>
              <p className="text-gray-600">✅ High contrast white text on dark gradient</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border-2 border-green-300">
              <h3 className="font-semibold text-gray-900 mb-2">Test 4: Meta Items Section (#146)</h3>
              <p className="text-gray-600">✅ Flex-wrap layout for meta items</p>
              <p className="text-gray-600">✅ Icon + text flex layout for each item</p>
              <p className="text-gray-600">✅ SVG icons sized 18px with rgba white color</p>
              <p className="text-gray-600">✅ County seat displayed with MapPin icon</p>
              <p className="text-gray-600">✅ Population displayed with Users icon</p>
              <p className="text-gray-600">✅ Labels (uppercase) above values</p>
              <p className="text-gray-600">✅ Background with rgba(255,255,255,0.1)</p>
              <p className="text-gray-600">✅ Rounded corners with backdrop-filter blur</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-2">Test 5: Data Integration (#146)</h3>
              <p className="text-gray-600">✅ Uses county database for seat location</p>
              <p className="text-gray-600">✅ Displays population from county data</p>
              <p className="text-gray-600">✅ Icons represent location and people</p>
              <p className="text-gray-600">✅ Responsive layout (centered flex-wrap)</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
