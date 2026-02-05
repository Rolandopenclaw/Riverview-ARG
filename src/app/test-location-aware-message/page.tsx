import { Metadata } from "next"
import { LocationAwareMessage } from "@/components/sections/location-aware-message"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Location-Aware Message Test",
  description: "Testing location-based personalized messaging",
}

export default function TestLocationAwareMessagePage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="mx-auto max-w-4xl px-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Location-Aware Message Component Test
          </h1>
          <p className="text-gray-600">
            This page tests the LocationAwareMessage component in various contexts
          </p>
        </div>

        {/* Navigation */}
        <div className="mb-8 flex gap-4">
          <Button variant="outline" asChild>
            <Link href="/">Back to Homepage</Link>
          </Button>
        </div>

        {/* Test Section 1: All Variants */}
        <section className="bg-white rounded-lg shadow p-8 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            All Component Variants
          </h2>
          <p className="text-gray-600 mb-6">
            Testing the three variant styles (subtle, prominent, compact)
          </p>

          <div className="space-y-6">
            {/* Subtle Variant */}
            <div className="p-4 bg-blue-50 rounded-lg">
              <h3 className="text-sm font-medium text-gray-700 mb-2">
                Variant: subtle (default)
              </h3>
              <LocationAwareMessage
                detectedMessage="Serving {state} residents"
                genericMessage="Serving residents nationwide"
                variant="subtle"
              />
            </div>

            {/* Prominent Variant */}
            <div className="p-4 bg-green-50 rounded-lg">
              <h3 className="text-sm font-medium text-gray-700 mb-2">
                Variant: prominent
              </h3>
              <LocationAwareMessage
                detectedMessage="Serving {state} residents"
                genericMessage="Serving residents nationwide"
                variant="prominent"
              />
            </div>

            {/* Compact Variant */}
            <div className="p-4 bg-purple-50 rounded-lg">
              <h3 className="text-sm font-medium text-gray-700 mb-2">
                Variant: compact
              </h3>
              <LocationAwareMessage
                detectedMessage="Serving {state} residents"
                genericMessage="Serving residents nationwide"
                variant="compact"
              />
            </div>
          </div>
        </section>

        {/* Test Section 2: Custom Messages */}
        <section className="bg-white rounded-lg shadow p-8 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Custom Message Examples
          </h2>
          <p className="text-gray-600 mb-6">
            Different ways to use the component with custom messaging
          </p>

          <div className="space-y-6">
            {/* Example 1 */}
            <div className="p-4 border-b">
              <h3 className="text-sm font-medium text-gray-700 mb-2">
                Example 1: Hero-style messaging
              </h3>
              <LocationAwareMessage
                detectedMessage="Helping {state} residents recover surplus funds"
                genericMessage="Helping residents nationwide recover surplus funds"
                variant="subtle"
              />
            </div>

            {/* Example 2 */}
            <div className="p-4 border-b">
              <h3 className="text-sm font-medium text-gray-700 mb-2">
                Example 2: Trust messaging
              </h3>
              <LocationAwareMessage
                detectedMessage="Trusted by {state} residents"
                genericMessage="Trusted by residents nationwide"
                variant="subtle"
              />
            </div>

            {/* Example 3 */}
            <div className="p-4">
              <h3 className="text-sm font-medium text-gray-700 mb-2">
                Example 3: Service availability
              </h3>
              <LocationAwareMessage
                detectedMessage="Now available in {state}"
                genericMessage="Available nationwide"
                variant="subtle"
              />
            </div>
          </div>
        </section>

        {/* Test Section 3: With and Without Icon */}
        <section className="bg-white rounded-lg shadow p-8 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Icon Display Test
          </h2>
          <p className="text-gray-600 mb-6">
            Testing component with and without the location icon
          </p>

          <div className="space-y-6">
            <div className="p-4 border-b">
              <h3 className="text-sm font-medium text-gray-700 mb-2">
                With Icon (default)
              </h3>
              <LocationAwareMessage
                detectedMessage="Serving {state} residents"
                genericMessage="Serving residents nationwide"
                showIcon={true}
              />
            </div>

            <div className="p-4">
              <h3 className="text-sm font-medium text-gray-700 mb-2">
                Without Icon
              </h3>
              <LocationAwareMessage
                detectedMessage="Serving {state} residents"
                genericMessage="Serving residents nationwide"
                showIcon={false}
              />
            </div>
          </div>
        </section>

        {/* Test Section 4: Integration Examples */}
        <section className="bg-white rounded-lg shadow p-8 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Integration Examples
          </h2>
          <p className="text-gray-600 mb-6">
            How the component looks in different page contexts
          </p>

          <div className="space-y-6">
            {/* Hero Context */}
            <div className="p-6 bg-gradient-to-r from-blue-900 to-blue-700 rounded-lg">
              <h3 className="text-white text-sm font-medium mb-3">
                Hero Section Context
              </h3>
              <LocationAwareMessage
                detectedMessage="Helping {state} residents recover surplus funds"
                genericMessage="Helping residents nationwide recover surplus funds"
                variant="subtle"
                className="text-blue-100"
              />
            </div>

            {/* Trust Bar Context */}
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h3 className="text-gray-900 text-sm font-medium mb-3">
                Trust Bar Context
              </h3>
              <LocationAwareMessage
                detectedMessage="Serving {state} residents"
                genericMessage="Serving residents nationwide"
                variant="subtle"
              />
            </div>

            {/* Footer Context */}
            <div className="p-4 bg-gray-900 rounded-lg">
              <h3 className="text-white text-sm font-medium mb-3">
                Footer Context
              </h3>
              <LocationAwareMessage
                detectedMessage="Trusted by {state} residents"
                genericMessage="Trusted by residents nationwide"
                variant="compact"
                className="text-gray-400"
              />
            </div>
          </div>
        </section>

        {/* Test Section 5: Verification Checklist */}
        <section className="bg-white rounded-lg shadow p-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Verification Checklist
          </h2>
          <p className="text-gray-600 mb-6">
            Check the following items to verify the component is working correctly:
          </p>

          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <input
                type="checkbox"
                id="check1"
                className="mt-1 h-4 w-4 text-blue-600 rounded border-gray-300"
              />
              <label htmlFor="check1" className="text-gray-700">
                <strong>Location detected:</strong> If your state was detected, you should see
                personalized messaging like "Serving Florida residents" (or your actual state)
              </label>
            </li>
            <li className="flex items-start gap-3">
              <input
                type="checkbox"
                id="check2"
                className="mt-1 h-4 w-4 text-blue-600 rounded border-gray-300"
              />
              <label htmlFor="check2" className="text-gray-700">
                <strong>Generic fallback:</strong> If location could not be detected, you should
                see "Serving residents nationwide" or the generic message
              </label>
            </li>
            <li className="flex items-start gap-3">
              <input
                type="checkbox"
                id="check3"
                className="mt-1 h-4 w-4 text-blue-600 rounded border-gray-300"
              />
              <label htmlFor="check3" className="text-gray-700">
                <strong>No console errors:</strong> Check browser console (F12) - there should be
                no errors related to the LocationAwareMessage component
              </label>
            </li>
            <li className="flex items-start gap-3">
              <input
                type="checkbox"
                id="check4"
                className="mt-1 h-4 w-4 text-blue-600 rounded border-gray-300"
              />
              <label htmlFor="check4" className="text-gray-700">
                <strong>Visual appearance:</strong> The message should be subtle and not
                intrusive - small text with an optional icon
              </label>
            </li>
            <li className="flex items-start gap-3">
              <input
                type="checkbox"
                id="check5"
                className="mt-1 h-4 w-4 text-blue-600 rounded border-gray-300"
              />
              <label htmlFor="check5" className="text-gray-700">
                <strong>All variants work:</strong> Scroll through the variants section above -
                subtle, prominent, and compact should all display correctly
              </label>
            </li>
            <li className="flex items-start gap-3">
              <input
                type="checkbox"
                id="check6"
                className="mt-1 h-4 w-4 text-blue-600 rounded border-gray-300"
              />
              <label htmlFor="check6" className="text-gray-700">
                <strong>Icon toggle works:</strong> Compare "With Icon" and "Without Icon"
                examples - the MapPin icon should appear/disappear
              </label>
            </li>
            <li className="flex items-start gap-3">
              <input
                type="checkbox"
                id="check7"
                className="mt-1 h-4 w-4 text-blue-600 rounded border-gray-300"
              />
              <label htmlFor="check7" className="text-gray-700">
                <strong>Integration examples look good:</strong> The hero, trust bar, and footer
                examples should look natural and appropriate for their context
              </label>
            </li>
          </ul>

          <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <h3 className="font-semibold text-yellow-900 mb-2">
              💡 Testing Tip
            </h3>
            <p className="text-sm text-yellow-800">
              The component uses IP-based geolocation, which is cached for 24 hours. To test
              different states, you can clear localStorage or wait for the cache to expire.
              The generic message will show if location cannot be determined.
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-12 text-center text-sm text-gray-500">
          <p>Feature #83: Location-based messaging</p>
          <p className="mt-1">
            <Link href="/" className="text-blue-600 hover:text-blue-800">
              Return to Homepage
            </Link>
          </p>
        </footer>
      </div>
    </div>
  )
}
