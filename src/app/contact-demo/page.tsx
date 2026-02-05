import { Metadata } from "next"
import { generateSEO } from "@/lib/seo"
import { NativeContactForm } from "@/components/forms/native-contact-form"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

export const metadata: Metadata = generateSEO({
  title: "Contact Us (Demo) - Native Form with InputMode",
  description: "Demo contact page with native form featuring proper inputmode attributes for mobile keyboards",
  path: "/contact-demo",
})

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    details: "(813) 444-4241",
    description: "Call us for immediate assistance"
  },
  {
    icon: Mail,
    title: "Email",
    details: "contact@riverviewassetsrecoverygroup.com",
    description: "Send us your questions anytime"
  },
  {
    icon: MapPin,
    title: "Service Area",
    details: "All 67 Florida Counties",
    description: "We serve the entire state of Florida"
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: "Mon-Fri: 9AM-6PM EST",
    description: "Saturday consultations available"
  }
]

export default function ContactDemoPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Native Contact Form Demo
            </h1>
            <p className="mt-6 text-lg leading-8 text-blue-100">
              This page demonstrates a native React form with proper inputmode attributes
              for optimal mobile keyboard display. Try it on your mobile device!
            </p>
            <div className="mt-8 p-4 bg-blue-800/50 rounded-lg inline-block">
              <p className="text-sm text-blue-100">
                <strong>Feature #32:</strong> Input mode attributes for numeric inputs
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Get In Touch
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Multiple ways to reach us for your surplus funds recovery needs.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {contactInfo.map((info) => (
              <div key={info.title} className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                  <info.icon className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="mt-6 text-lg font-semibold text-gray-900">{info.title}</h3>
                <p className="mt-2 text-base font-medium text-blue-600">{info.details}</p>
                <p className="mt-1 text-sm text-gray-600">{info.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Native Form with InputMode Attributes
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              This form demonstrates the following inputmode attributes:
            </p>
            <ul className="mt-4 text-left text-gray-700 space-y-2 max-w-lg mx-auto">
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                <span><strong>Phone field:</strong> inputMode="numeric" - Shows numeric keypad</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                <span><strong>Estimated amount:</strong> inputMode="decimal" - Shows decimal keypad</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                <span><strong>Email field:</strong> inputMode="email" - Shows email keyboard</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                <span><strong>Pattern attributes:</strong> Added for validation</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <NativeContactForm />
          </div>
        </div>
      </section>

      {/* Technical Details Section */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Technical Implementation
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Code examples for inputmode attributes
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-gray-900 rounded-lg p-6">
              <p className="text-green-400 text-sm mb-2">// Phone input with numeric keypad</p>
              <pre className="text-gray-100 text-sm overflow-x-auto">
{`<input
  type="tel"
  inputMode="numeric"
  pattern="[0-9]{10}"
  placeholder="8134444241"
/>`}
              </pre>
            </div>

            <div className="bg-gray-900 rounded-lg p-6">
              <p className="text-green-400 text-sm mb-2">// Dollar amount input with decimal keypad</p>
              <pre className="text-gray-100 text-sm overflow-x-auto">
{`<input
  type="text"
  inputMode="decimal"
  pattern="^\\d+(\\.\\d{1,2})?$"
  placeholder="5000.00"
/>`}
              </pre>
            </div>

            <div className="bg-gray-900 rounded-lg p-6">
              <p className="text-green-400 text-sm mb-2">// Email input with email keyboard</p>
              <pre className="text-gray-100 text-sm overflow-x-auto">
{`<input
  type="email"
  inputMode="email"
  pattern="^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$"
  placeholder="john@example.com"
/>`}
              </pre>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
