import { MapPlaceholder } from "@/components/county"

export default function TestMapPlaceholderPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Feature #153: Map Placeholder Component
          </h1>
          <p className="text-lg text-gray-600">
            Testing map placeholder with blue gradient background and dashed border
          </p>
        </div>

        {/* Test 1: Default Map Placeholder */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Test 1: Broward County Map Placeholder
          </h2>
          <MapPlaceholder
            countyName="Broward County"
            address="201 SE 6th Street, Fort Lauderdale, FL 33301"
          />
        </div>

        {/* Test 2: Custom className */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Test 2: Miami-Dade County with custom width
          </h2>
          <div className="max-w-2xl">
            <MapPlaceholder
              countyName="Miami-Dade County"
              address="73 West Flagler Street, Miami, FL 33130"
              className="w-full"
            />
          </div>
        </div>

        {/* Test 3: Different county */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Test 3: Palm Beach County
          </h2>
          <MapPlaceholder
            countyName="Palm Beach County"
            address="205 North Dixie Highway, West Palm Beach, FL 33401"
          />
        </div>

        {/* Verification Checklist */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Verification Checklist
          </h2>
          <ul className="space-y-2">
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span className="text-gray-700">320px height container</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span className="text-gray-700">Blue gradient background (from-blue-50 to-blue-100)</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span className="text-gray-700">Dashed border (border-dashed) with accent color</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span className="text-gray-700">Location icon (48px / h-12 w-12) centered at top</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span className="text-gray-700">"Interactive Map" heading displayed</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span className="text-gray-700">Address shown in smaller text (0.875rem / text-sm)</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
