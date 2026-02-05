import { Metadata } from "next"
import { generateSEO } from "@/lib/seo"
import { NativeEligibilityForm } from "@/components/forms/native-eligibility-form"
import { CheckCircle, Clock, Shield, DollarSign } from "lucide-react"

export const metadata: Metadata = generateSEO({
  title: "Eligibility Demo - Native Form with InputMode",
  description: "Demo eligibility checker with native form featuring proper inputmode attributes",
  path: "/eligibility-demo",
})

const benefits = [
  {
    icon: CheckCircle,
    title: "100% Free Assessment",
    description: "No cost to check your eligibility - we only get paid when you get paid."
  },
  {
    icon: Clock,
    title: "Quick 2-Minute Check",
    description: "Simple form takes just minutes to complete and get immediate feedback."
  },
  {
    icon: Shield,
    title: "Secure & Confidential",
    description: "Your information is protected and will never be shared with third parties."
  },
  {
    icon: DollarSign,
    title: "No Hidden Fees",
    description: "Transparent contingency-based pricing - you pay nothing upfront."
  }
]

export default function EligibilityDemoPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Native Eligibility Form Demo
            </h1>
            <p className="mt-6 text-lg leading-8 text-blue-100">
              This page demonstrates a multi-step native React form with proper inputmode
              attributes for optimal mobile keyboard display.
            </p>
            <div className="mt-8 p-4 bg-blue-800/50 rounded-lg inline-block">
              <p className="text-sm text-blue-100">
                <strong>Feature #32:</strong> Input mode attributes for numeric inputs
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Why Check Your Eligibility?
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Many Florida property owners don&apos;t realize they may be entitled to surplus funds.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                  <benefit.icon className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="mt-6 text-lg font-semibold text-gray-900">{benefit.title}</h3>
                <p className="mt-2 text-base text-gray-600">{benefit.description}</p>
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
              Multi-Step Form with InputMode
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              This form demonstrates inputmode attributes in a multi-step wizard:
            </p>
            <ul className="mt-4 text-left text-gray-700 space-y-2 max-w-lg mx-auto">
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                <span><strong>Step 1:</strong> Property info (date picker, decimal input for amount)</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                <span><strong>Step 2:</strong> Contact info (numeric phone, email input)</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                <span><strong>Pattern validation:</strong> Regex patterns for all fields</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                <span><strong>Progress indicator:</strong> Visual step tracking</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <NativeEligibilityForm />
          </div>
        </div>
      </section>

      {/* Mobile Testing Instructions */}
      <section className="py-16 bg-blue-900">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Test on Mobile Device
            </h2>
            <p className="mt-6 text-lg leading-8 text-blue-100">
              Open this page on your phone to see the inputmode in action:
            </p>
            <div className="mt-8 grid grid-cols-1 gap-4 text-left">
              <div className="bg-blue-800 rounded-lg p-6">
                <h3 className="text-white font-semibold mb-2">📱 Phone Field</h3>
                <p className="text-blue-100 text-sm">
                  Tapping the phone field should show a numeric keypad (0-9) on iOS and Android
                </p>
              </div>
              <div className="bg-blue-800 rounded-lg p-6">
                <h3 className="text-white font-semibold mb-2">💰 Amount Field</h3>
                <p className="text-blue-100 text-sm">
                  Tapping the amount field should show a numeric keypad with decimal point
                </p>
              </div>
              <div className="bg-blue-800 rounded-lg p-6">
                <h3 className="text-white font-semibold mb-2">📧 Email Field</h3>
                <p className="text-blue-100 text-sm">
                  Tapping the email field should show an email-optimized keyboard with @ symbol
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
