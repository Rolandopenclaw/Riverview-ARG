import { CountyCard } from "@/components/ui/county-card"

export default function TestCountyCardPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-4">Feature #172: County Card Component</h1>
        <p className="text-center text-gray-600 mb-12">Testing county card with hover lift effect</p>

        {/* Test with multiple county cards in a grid */}
        <div className="counties-grid">
          <CountyCard
            name="Miami-Dade County"
            slug="miami-dade-county"
            description="Florida's most populous county with over 2.7 million residents. Home to Miami and numerous unclaimed property cases."
          />
          <CountyCard
            name="Broward County"
            slug="broward-county"
            description="Located in South Florida, includes Fort Lauderdale and has a high volume of surplus funds cases."
          />
          <CountyCard
            name="Palm Beach County"
            slug="palm-beach-county"
            description="Known for significant tax deed sales and foreclosure surplus funds recovery opportunities."
          />
          <CountyCard
            name="Hillsborough County"
            slug="hillsborough-county"
            description="Home to Tampa, with over 1.4 million residents and active surplus funds programs."
          />
          <CountyCard
            name="Orange County"
            slug="orange-county"
            description="Central Florida county including Orlando, major hub for unclaimed property recovery."
          />
          <CountyCard
            name="Duval County"
            slug="duval-county"
            description="Jacksonville's county with significant foreclosure surplus fund opportunities."
          />
        </div>

        {/* Verification Checklist */}
        <div className="mt-16 bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold mb-4">Verification Checklist - Feature #172</h2>
          <ul className="space-y-2">
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>Create .county-card with white background and shadow-md</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>Implement hover effect with translateY(-4px) and shadow-xl</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>Add .county-card__name with flex layout and icon</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>Style location icon (18px) with accent color</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>Create .county-card__description with 0.9375rem and text-light color</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>Remove text-decoration (none) for link styling</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>Links to /counties/[slug]</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>Grid layout responsive (1/2/3 columns)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>Reduced motion support</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
