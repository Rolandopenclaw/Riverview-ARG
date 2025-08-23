import { Metadata } from "next"
import { generateSEO } from "@/lib/seo"
import Link from "next/link"

export const metadata: Metadata = generateSEO({
  title: "Privacy Policy - Riverview Assets Recovery",
  description: "Privacy Policy for Riverview Assets Recovery. Learn how we collect, use, and protect your personal information in compliance with TCPA and privacy regulations.",
  path: "/privacy",
  noIndex: true
})

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white py-16">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Privacy Policy</h1>
          <p className="text-sm text-gray-600 mb-8">Last updated: January 18, 2025</p>
          
          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <p className="text-lg text-gray-700 mb-6">
                This Privacy Policy describes how Riverview Assets Recovery (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) collects, uses, and protects your information when you use our website and services. We are committed to protecting your privacy and complying with all applicable privacy laws and regulations.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Information We Collect</h2>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Personal Information</h3>
              <p className="text-gray-700 mb-4">
                When you use our services or contact us, we may collect the following personal information:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
                <li>First and last name</li>
                <li>Phone number</li>
                <li>Email address</li>
                <li>Property address and details</li>
                <li>Information about your surplus funds case</li>
                <li>Communication preferences</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">Automatically Collected Information</h3>
              <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
                <li>IP address and device information</li>
                <li>Browser type and version</li>
                <li>Pages visited and time spent on our website</li>
                <li>Referring website information</li>
                <li>Usage patterns and analytics data</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">How We Use Your Information</h2>
              <p className="text-gray-700 mb-4">We use your personal information to:</p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
                <li>Provide surplus funds recovery services</li>
                <li>Assess your eligibility for surplus funds</li>
                <li>Communicate with you about your case</li>
                <li>Send updates and important notifications</li>
                <li>Improve our website and services</li>
                <li>Comply with legal obligations</li>
                <li>Maintain records for business purposes</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">TCPA Compliance & Communication Consent</h2>
              <div className="bg-blue-50 p-6 rounded-lg mb-6">
                <h3 className="text-xl font-semibold text-blue-900 mb-3">Important: Your Consent to Contact</h3>
                <p className="text-blue-800 mb-4">
                  By providing your phone number and submitting any form on our website, you expressly consent to being contacted by Riverview Assets Recovery regarding surplus funds recovery services.
                </p>
                <div className="text-blue-800 space-y-2">
                  <p><strong>You consent to receive:</strong></p>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Phone calls (including automated/pre-recorded calls)</li>
                    <li>Text messages (SMS)</li>
                    <li>Email communications</li>
                  </ul>
                </div>
              </div>
              
              <p className="text-gray-700 mb-4">
                This consent applies even if your phone number is on a Do Not Call list. You may revoke this consent at any time by:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
                <li>Calling us at <a href="tel:+1-813-444-4241" className="text-blue-600 hover:underline">(813) 444-4241</a></li>
                <li>Emailing us at <a href="mailto:contact@florida.riverviewassetsrecoverygroup.com" className="text-blue-600 hover:underline">contact@florida.riverviewassetsrecoverygroup.com</a></li>
                <li>Replying &quot;STOP&quot; to any text message</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Information Sharing</h2>
              <p className="text-gray-700 mb-4">
                We do not sell, trade, or rent your personal information to third parties. We may share your information in the following limited circumstances:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
                <li>With service providers who assist us in operating our business</li>
                <li>When required by law or legal process</li>
                <li>To protect our rights, property, or safety</li>
                <li>In connection with a business transfer or merger</li>
                <li>With your explicit consent</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Data Security</h2>
              <p className="text-gray-700 mb-6">
                We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet or electronic storage is 100% secure.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Cookies and Tracking</h2>
              <p className="text-gray-700 mb-4">
                Our website uses cookies and similar tracking technologies to:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
                <li>Remember your preferences</li>
                <li>Analyze website traffic and usage</li>
                <li>Improve user experience</li>
                <li>Provide personalized content</li>
              </ul>
              <p className="text-gray-700 mb-6">
                You can control cookie settings through your browser preferences, though some features may not function properly if cookies are disabled.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Rights</h2>
              <p className="text-gray-700 mb-4">Depending on your location, you may have the right to:</p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
                <li>Access your personal information</li>
                <li>Correct inaccurate information</li>
                <li>Request deletion of your information</li>
                <li>Limit processing of your information</li>
                <li>Data portability</li>
                <li>Withdraw consent for communications</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Children&apos;s Privacy</h2>
              <p className="text-gray-700 mb-6">
                Our services are not intended for individuals under 18 years of age. We do not knowingly collect personal information from children under 18. If we become aware that we have collected such information, we will take steps to delete it promptly.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Changes to This Policy</h2>
              <p className="text-gray-700 mb-6">
                We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the &quot;Last updated&quot; date. We encourage you to review this Privacy Policy periodically.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Us</h2>
              <p className="text-gray-700 mb-4">
                If you have any questions about this Privacy Policy or our privacy practices, please contact us:
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-800 font-semibold mb-2">Riverview Assets Recovery</p>
                <p className="text-gray-700">Phone: <a href="tel:+1-813-444-4241" className="text-blue-600 hover:underline">(813) 444-4241</a></p>
                <p className="text-gray-700">Email: <a href="mailto:contact@florida.riverviewassetsrecoverygroup.com" className="text-blue-600 hover:underline">contact@florida.riverviewassetsrecoverygroup.com</a></p>
                <p className="text-gray-700 mt-2">
                  <Link href="/contact" className="text-blue-600 hover:underline">Contact Form</Link>
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}