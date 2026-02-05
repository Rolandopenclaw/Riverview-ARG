import { ReadMore } from "@/components/ui/read-more"
import { Callout } from "@/components/ui/callout"

export default function TestReadMorePage() {
  return (
    <div className="min-h-screen bg-white py-16">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            ReadMore Component Test
          </h1>
          <p className="text-gray-600 mb-8">
            Testing progressive disclosure for detailed legal information
          </p>

          <div className="space-y-12">
            {/* Test 1: Legal Disclaimer - Short */}
            <section className="border border-gray-200 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Test 1: Short Legal Disclaimer (No Collapse Needed)
              </h2>
              <ReadMore
                summary="This is a brief summary of the legal terms."
                collapsedHeight={120}
              >
                This is a short piece of detailed legal information that doesn't
                need to be collapsed because it fits within the default height.
                The component should automatically detect this not show the toggle button.
              </ReadMore>
            </section>

            {/* Test 2: Limitation of Liability */}
            <section className="border border-gray-200 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Test 2: Limitation of Liability (Long Content)
              </h2>
              <ReadMore
                summary="Our liability is limited to fees paid for services rendered."
                collapsedHeight={100}
              >
                To the maximum extent permitted by law, Riverview Assets Recovery's
                liability is limited to the amount of fees actually paid by you for our
                services. We are not liable for any indirect, incidental, consequential,
                or punitive damages arising from our services or any delays in the surplus
                recovery process. This limitation applies to all claims, whether based on
                warranty, contract, tort (including negligence), or any other legal theory.
                Some jurisdictions do not allow the exclusion of certain damages or the
                limitation of liability for consequential or incidental damages, so the
                above limitations may not apply to you. In no event shall our total liability
                to you for all claims exceed the amount of fees actually paid by you for
                the specific services giving rise to the claim.
              </ReadMore>
            </section>

            {/* Test 3: Governing Law */}
            <section className="border border-gray-200 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Test 3: Governing Law (Custom Button Text)
              </h2>
              <ReadMore
                summary="These terms are governed by Florida law."
                expandText="View full legal details"
                collapseText="Hide legal details"
                collapsedHeight={80}
              >
                These terms are governed by the laws of the State of Florida. Any disputes
                arising from these terms or our services will be resolved in the appropriate
                courts of Florida. You agree to submit to the personal jurisdiction of the
                courts located within Florida for the purpose of litigating all such claims
                or disputes. Florida law shall govern all matters relating to these terms
                and any disputes, whether sounding in contract, tort, or otherwise, without
                regard to its conflict of law provisions. In the event that any provision
                of these terms is determined to be unenforceable or invalid, the remaining
                provisions shall continue in full force and effect.
              </ReadMore>
            </section>

            {/* Test 4: No Guarantee of Results */}
            <section className="border border-gray-200 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Test 4: No Guarantee of Results
              </h2>
              <ReadMore
                summary="Success depends on various factors beyond our control."
                collapsedHeight={100}
              >
                While we work diligently to recover surplus funds for our clients, we cannot
                guarantee specific results or outcomes. Success depends on various factors
                including property records, county procedures, eligibility requirements,
                and other circumstances that are beyond our control. Past results do not
                guarantee future outcomes. Each case is unique and must be evaluated on its
                own merits. We make no representations or warranties, express or implied,
                regarding the likelihood of success or the amount of surplus funds that may
                be recovered. You should carefully consider all factors before proceeding
                with any surplus funds recovery claim.
              </ReadMore>
            </section>

            {/* Test 5: Integration with Callout */}
            <section className="border border-gray-200 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Test 5: Integration with Callout Component
              </h2>
              <Callout variant="warning" title="Important Legal Notice">
                <ReadMore
                  summary="We are not a law firm and do not provide legal advice."
                  collapsedHeight={80}
                >
                  Riverview Assets Recovery is NOT a law firm and does not provide legal
                  advice. We are a professional service company that assists with surplus
                  funds recovery procedures. The information provided on this website is
                  for general informational purposes only and does not constitute legal
                  advice. You should not rely on this information as a substitute for
                  professional legal advice. If you need legal advice, please consult with
                  a qualified attorney licensed in your jurisdiction. We strongly recommend
                  that you seek independent legal counsel before making any decisions based
                  on the information provided on this website.
                </ReadMore>
              </Callout>
            </section>

            {/* Test 6: Multiple ReadMore Components */}
            <section className="border border-gray-200 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Test 6: Multiple ReadMore Components
              </h2>
              <div className="space-y-6">
                <ReadMore summary="First disclosure section" collapsedHeight={60}>
                  This is the first section with detailed legal information that can be
                  expanded to show more content. Each ReadMore component operates independently.
                </ReadMore>
                <ReadMore summary="Second disclosure section" collapsedHeight={60}>
                  This is the second section with additional details. You can have multiple
                  ReadMore components on the same page, each with its own expand/collapse state.
                </ReadMore>
                <ReadMore summary="Third disclosure section" collapsedHeight={60}>
                  This is the third section demonstrating that the state management works
                  correctly for each component instance independently.
                </ReadMore>
              </div>
            </section>

            {/* Test 7: Accessibility Features */}
            <section className="border border-gray-200 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Test 7: Accessibility Features
              </h2>
              <div className="space-y-4">
                <p className="text-sm text-gray-700 mb-4">
                  <strong>Accessibility Features:</strong>
                </p>
                <ul className="list-disc pl-6 text-sm text-gray-600 space-y-2">
                  <li>Button has aria-expanded attribute (check with DevTools)</li>
                  <li>Keyboard accessible (Tab to focus, Enter/Space to toggle)</li>
                  <li>Focus visible ring for keyboard navigation</li>
                  <li>Smooth transition respects prefers-reduced-motion</li>
                  <li>Screen reader friendly with descriptive button text</li>
                </ul>
                <ReadMore
                  summary="Keyboard and screen reader accessible."
                  collapsedHeight={80}
                >
                  Test keyboard navigation: Tab to this button, press Enter or Space to
                  expand/collapse. Test with screen reader to ensure aria-expanded state
                  is announced correctly. The focus ring should be visible when navigating
                  with keyboard.
                </ReadMore>
              </div>
            </section>

            {/* Test 8: Smooth Animation */}
            <section className="border border-gray-200 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Test 8: Smooth Height Animation
              </h2>
              <p className="text-sm text-gray-600 mb-4">
                The expand/collapse should animate smoothly using the design system's
                animation tokens (--duration-base: 300ms).
              </p>
              <ReadMore
                summary="Click to see smooth animation."
                collapsedHeight={80}
              >
                Watch for the smooth height transition when expanding and collapsing.
                The animation uses CSS transitions with the design system's timing tokens
                for consistent motion throughout the application. The easing function
                provides a natural feel that starts fast and slows down at the end.
                The content should animate without any jarring movements or layout shifts.
              </ReadMore>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
