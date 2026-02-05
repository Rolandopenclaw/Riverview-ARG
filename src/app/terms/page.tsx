import { Metadata } from "next"
import { generateSEO } from "@/lib/seo"
import Link from "next/link"
import { ReadMore } from "@/components/ui/read-more"

export const metadata: Metadata = generateSEO({
  title: "Terms of Service - Riverview Assets Recovery",
  description: "Terms of Service for Riverview Assets Recovery surplus funds recovery services. Important legal information about our services, fees, and client agreements.",
  path: "/terms",
  noIndex: true
})

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white py-16">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Terms of Service</h1>
          <p className="text-sm text-gray-600 mb-8">Last updated: January 18, 2025</p>
          
          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <p className="text-lg text-gray-700 mb-6">
                Please read these terms and conditions carefully before using our services. By accessing our website or engaging our services, you agree to be bound by these Terms of Service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Definitions</h2>
              <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
                <li><strong>&quot;Company,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;</strong> refers to Riverview Assets Recovery</li>
                <li><strong>&quot;You&quot; or &quot;Client&quot;</strong> refers to the individual or entity using our services</li>
                <li><strong>&quot;Services&quot;</strong> refers to surplus funds recovery services provided by our company</li>
                <li><strong>&quot;Website&quot;</strong> refers to riverviewassetsrecoverygroup.com</li>
                <li><strong>&quot;Surplus Funds&quot;</strong> refers to excess proceeds from property sales at tax deed sales or foreclosure auctions</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Service Description</h2>
              <p className="text-gray-700 mb-4">
                Riverview Assets Recovery provides professional surplus funds recovery services to help former property owners recover surplus funds from tax deed sales and foreclosure auctions in Florida.
              </p>
              <p className="text-gray-700 mb-6">
                Our services include but are not limited to:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
                <li>Eligibility assessment for surplus funds recovery</li>
                <li>Research and documentation retrieval</li>
                <li>Claim preparation and filing</li>
                <li>County coordination and follow-up</li>
                <li>Disbursement facilitation</li>
              </ul>
            </section>

            <section className="bg-red-50 p-6 rounded-lg">
              <h2 className="text-2xl font-bold text-red-900 mb-4">Important Legal Disclaimers</h2>
              
              <div className="space-y-4 text-red-800">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Not a Law Firm</h3>
                  <p>
                    <strong>IMPORTANT:</strong> Riverview Assets Recovery is NOT a law firm and does not provide legal advice. 
                    We are a professional service company that assists with surplus funds recovery procedures. 
                    If you need legal advice, please consult with a qualified attorney.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">No Guarantee of Results</h3>
                  <ReadMore
                    summary="Success depends on various factors beyond our control."
                    collapsedHeight={80}
                  >
                    <strong>RESULTS NOT GUARANTEED:</strong> While we work diligently to recover surplus funds for our clients,
                    we cannot guarantee specific results or outcomes. Success depends on various factors including
                    property records, county procedures, and eligibility requirements that are beyond our control.
                    Past results do not guarantee future outcomes. Each case is unique and must be evaluated on its own merits.
                    We make no representations or warranties, express or implied, regarding the likelihood of success or the
                    amount of surplus funds that may be recovered. You should carefully consider all factors before proceeding
                    with any surplus funds recovery claim.
                  </ReadMore>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">Independent Service Provider</h3>
                  <p>
                    We are an independent service provider and are not affiliated with any government agency, 
                    court system, or county office. We do not represent ourselves as government officials or employees.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Fees and Payment Terms</h2>
              
              <div className="bg-blue-50 p-6 rounded-lg mb-6">
                <h3 className="text-lg font-semibold text-blue-900 mb-3">Contingency-Based Pricing</h3>
                <p className="text-blue-800 mb-4">
                  Our services are provided on a <strong>contingency basis</strong> - you pay nothing upfront and 
                  our fee is only collected when we successfully recover your surplus funds.
                </p>
                <ul className="list-disc pl-6 text-blue-800 space-y-1">
                  <li>No upfront fees or costs</li>
                  <li>No payment required unless funds are recovered</li>
                  <li>Our fee is a percentage of the recovered amount</li>
                  <li>Specific fee percentage will be disclosed in your service agreement</li>
                </ul>
              </div>

              <p className="text-gray-700 mb-6">
                All fees and payment terms will be clearly outlined in your individual service agreement before we begin work on your case.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Client Responsibilities</h2>
              <p className="text-gray-700 mb-4">As a client, you agree to:</p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
                <li>Provide accurate and complete information about your property and situation</li>
                <li>Respond promptly to requests for information or documentation</li>
                <li>Notify us of any changes to your contact information</li>
                <li>Cooperate with the surplus funds recovery process</li>
                <li>Not engage other companies for the same surplus recovery matter</li>
                <li>Honor the terms of your service agreement</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Limitation of Liability</h2>
              <ReadMore
                summary="Our liability is limited to fees paid for services rendered."
                collapsedHeight={100}
              >
                To the maximum extent permitted by law, Riverview Assets Recovery&apos;s liability is limited to the amount of fees actually paid by you for our services. We are not liable for any indirect, incidental, consequential, or punitive damages arising from our services or any delays in the surplus recovery process. This limitation applies to all claims, whether based on warranty, contract, tort (including negligence), or any other legal theory. Some jurisdictions do not allow the exclusion of certain damages or the limitation of liability for consequential or incidental damages, so the above limitations may not apply to you. In no event shall our total liability to you for all claims exceed the amount of fees actually paid by you for the specific services giving rise to the claim.
              </ReadMore>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Termination</h2>
              <p className="text-gray-700 mb-6">
                Either party may terminate the service agreement with written notice. Upon termination, you remain responsible for any fees earned for services already provided. We reserve the right to terminate services if you fail to comply with these terms or provide false information.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Privacy and Confidentiality</h2>
              <p className="text-gray-700 mb-6">
                We maintain strict confidentiality regarding your personal information and case details. 
                Please refer to our <Link href="/privacy" className="text-blue-600 hover:underline">Privacy Policy</Link> for 
                detailed information about how we collect, use, and protect your information.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Governing Law</h2>
              <ReadMore
                summary="These terms are governed by Florida law."
                collapsedHeight={80}
              >
                These terms are governed by the laws of the State of Florida. Any disputes arising from these
                terms or our services will be resolved in the appropriate courts of Florida. You agree to submit
                to the personal jurisdiction of the courts located within Florida for the purpose of litigating
                all such claims or disputes. Florida law shall govern all matters relating to these terms and any
                disputes, whether sounding in contract, tort, or otherwise, without regard to its conflict of
                law provisions. In the event that any provision of these terms is determined to be unenforceable
                or invalid, the remaining provisions shall continue in full force and effect.
              </ReadMore>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Website Use</h2>
              <p className="text-gray-700 mb-4">By using our website, you agree to:</p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
                <li>Use the website for lawful purposes only</li>
                <li>Not attempt to gain unauthorized access to our systems</li>
                <li>Not transmit harmful or malicious content</li>
                <li>Respect our intellectual property rights</li>
                <li>Comply with all applicable laws and regulations</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Changes to Terms</h2>
              <p className="text-gray-700 mb-6">
                We reserve the right to modify these Terms of Service at any time. Changes will be effective 
                when posted on our website. Continued use of our services after changes constitutes acceptance 
                of the modified terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Severability</h2>
              <p className="text-gray-700 mb-6">
                If any provision of these terms is found to be unenforceable, the remaining provisions will 
                continue in full force and effect.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Information</h2>
              <p className="text-gray-700 mb-4">
                If you have questions about these Terms of Service, please contact us:
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-800 font-semibold mb-2">Riverview Assets Recovery</p>
                <p className="text-gray-700">Phone: <a href="tel:+1-813-444-4241" className="text-blue-600 hover:underline">(813) 444-4241</a></p>
                <p className="text-gray-700">Email: <a href="mailto:contact@riverviewassetsrecoverygroup.com" className="text-blue-600 hover:underline">contact@riverviewassetsrecoverygroup.com</a></p>
                <p className="text-gray-700 mt-2">
                  <Link href="/contact" className="text-blue-600 hover:underline">Contact Form</Link>
                </p>
              </div>
            </section>

            <section className="bg-yellow-50 p-6 rounded-lg">
              <h2 className="text-2xl font-bold text-yellow-900 mb-4">Acknowledgment</h2>
              <p className="text-yellow-800">
                By using our website or services, you acknowledge that you have read, understood, and agree 
                to be bound by these Terms of Service and our Privacy Policy.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}