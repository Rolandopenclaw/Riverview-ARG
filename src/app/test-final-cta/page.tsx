import { FinalCTASection } from "@/components/ui/final-cta-section"

export default function TestFinalCTASectionPage() {
  return (
    <div>
      {/* Hero section for context */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-center mb-4">Feature #173: Final CTA Dark Section</h1>
          <p className="text-center text-gray-600 mb-8">Testing dark-themed call-to-action section with trust indicators</p>
        </div>
      </section>

      {/* The Final CTA Section */}
      <FinalCTASection />

      {/* Verification Checklist */}
      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-gray-50 rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-6">Verification Checklist - Feature #173</h2>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-green-600 font-bold text-xl">✓</span>
                <span>Apply .county-section--cta with dark navy background (#0F172A)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-600 font-bold text-xl">✓</span>
                <span>Create .cta-content with centered text and max-width 800px</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-600 font-bold text-xl">✓</span>
                <span>Implement .cta-buttons with flex layout (column mobile, row desktop)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-600 font-bold text-xl">✓</span>
                <span>Add .btn--primary with blue background for eligibility</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-600 font-bold text-xl">✓</span>
                <span>Create .btn--success with green background for phone</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-600 font-bold text-xl">✓</span>
                <span>Implement .cta-trust-indicators with flex-wrap at top</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-600 font-bold text-xl">✓</span>
                <span>Checkmark icons with success color</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-600 font-bold text-xl">✓</span>
                <span>Centered content with proper spacing</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-600 font-bold text-xl">✓</span>
                <span>Responsive: Stack on mobile, side-by-side on desktop</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-600 font-bold text-xl">✓</span>
                <span>Reduced motion support</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
