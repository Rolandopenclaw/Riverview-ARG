"use client"

import { useState } from "react"
import { CheckCircle, AlertCircle } from "lucide-react"
import { FormSuccessAnimation, ButtonSuccessAnimation } from "../animations/success-microanimation"
import { trackFormSubmission, trackFormFieldInteraction, debugGA4Event } from "@/lib/ga4"

interface EligibilityFormData {
  propertyAddress: string
  saleDate: string
  estimatedSurplus: string
  yourName: string
  phone: string
  email: string
}

export function NativeEligibilityForm() {
  const [formData, setFormData] = useState<EligibilityFormData>({
    propertyAddress: "",
    saleDate: "",
    estimatedSurplus: "",
    yourName: "",
    phone: "",
    email: ""
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [currentStep, setCurrentStep] = useState<1 | 2>(1)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))

      // Track form submission success
      trackFormSubmission('eligibility', 'native-eligibility-form', true)
      debugGA4Event('riverview_form_submit', {
        form_type: 'eligibility',
        form_id: 'native-eligibility-form',
        success: true,
      })

      setSubmitStatus("success")
    } catch (error) {
      // Track form submission error
      trackFormSubmission('eligibility', 'native-eligibility-form', false)
      debugGA4Event('riverview_form_submit', {
        form_type: 'eligibility',
        form_id: 'native-eligibility-form',
        success: false,
      })

      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (field: keyof EligibilityFormData) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }))

    // Track form field interaction
    trackFormFieldInteraction('eligibility', field, 'change')
    debugGA4Event('riverview_form_field_interaction', {
      form_type: 'eligibility',
      field_name: field,
      interaction_type: 'change',
    })
  }

  const nextStep = () => {
    setCurrentStep(2)
  }

  const prevStep = () => {
    setCurrentStep(1)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      {/* Progress Indicator */}
      <div className="flex items-center justify-center space-x-4 mb-8">
        <div className={`flex items-center ${currentStep >= 1 ? "text-blue-600" : "text-gray-400"}`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
            currentStep >= 1 ? "border-blue-600 bg-blue-600 text-white" : "border-gray-300"
          }`}>
            {currentStep > 1 ? <CheckCircle className="w-5 h-5" /> : "1"}
          </div>
          <span className="ml-2 font-medium">Property Info</span>
        </div>
        <div className="w-12 h-0.5 bg-gray-300"></div>
        <div className={`flex items-center ${currentStep >= 2 ? "text-blue-600" : "text-gray-400"}`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
            currentStep >= 2 ? "border-blue-600 bg-blue-600 text-white" : "border-gray-300"
          }`}>
            2
          </div>
          <span className="ml-2 font-medium">Contact Info</span>
        </div>
      </div>

      {currentStep === 1 && (
        <div className="space-y-6">
          {/* Property Address */}
          <div>
            <label htmlFor="propertyAddress" className="block text-sm font-medium text-gray-700 mb-2">
              Property Address
            </label>
            <input
              type="text"
              id="propertyAddress"
              name="propertyAddress"
              value={formData.propertyAddress}
              onChange={handleChange("propertyAddress")}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              placeholder="123 Main St, Miami, FL"
              aria-describedby="address-hint"
            />
            <p id="address-hint" className="mt-1 text-sm text-gray-500">
              Enter the address of the property that was sold
            </p>
          </div>

          {/* Sale Date */}
          <div>
            <label htmlFor="saleDate" className="block text-sm font-medium text-gray-700 mb-2">
              Sale Date
            </label>
            <input
              type="date"
              id="saleDate"
              name="saleDate"
              value={formData.saleDate}
              onChange={handleChange("saleDate")}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              aria-describedby="date-hint"
            />
            <p id="date-hint" className="mt-1 text-sm text-gray-500">
              When was the tax deed sale or foreclosure?
            </p>
          </div>

          {/* Estimated Surplus - Decimal inputmode */}
          <div>
            <label htmlFor="estimatedSurplus" className="block text-sm font-medium text-gray-700 mb-2">
              Estimated Surplus Amount
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-semibold">$</span>
              <input
                type="text"
                id="estimatedSurplus"
                name="estimatedSurplus"
                inputMode="decimal"
                value={formData.estimatedSurplus}
                onChange={handleChange("estimatedSurplus")}
                required
                pattern="^\d+(\.\d{1,2})?$"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                placeholder="10000.00"
                aria-describedby="surplus-hint"
              />
            </div>
            <p id="surplus-hint" className="mt-1 text-sm text-gray-500">
              Best estimate of the surplus funds (if known)
            </p>
          </div>

          <button
            type="button"
            onClick={nextStep}
            disabled={!formData.propertyAddress || !formData.saleDate}
            className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg font-semibold hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next Step
          </button>
        </div>
      )}

      {currentStep === 2 && (
        <div className="space-y-6">
          {/* Your Name */}
          <div>
            <label htmlFor="yourName" className="block text-sm font-medium text-gray-700 mb-2">
              Your Full Name
            </label>
            <input
              type="text"
              id="yourName"
              name="yourName"
              value={formData.yourName}
              onChange={handleChange("yourName")}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              placeholder="John Doe"
              aria-describedby="name-hint"
            />
            <p id="name-hint" className="mt-1 text-sm text-gray-500">
              Legal name of the former property owner
            </p>
          </div>

          {/* Phone - Numeric inputmode */}
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              inputMode="numeric"
              value={formData.phone}
              onChange={handleChange("phone")}
              required
              pattern="[0-9]{10}"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              placeholder="8134444241"
              aria-describedby="phone-hint"
              {/* Feature #88: Mask phone number in heat map recordings for privacy */}
              data-clarity-mask="true"
            />
            <p id="phone-hint" className="mt-1 text-sm text-gray-500">
              10-digit phone number for contact
            </p>
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              inputMode="email"
              value={formData.email}
              onChange={handleChange("email")}
              required
              pattern="^[^\s@]+@[^\s@]+\.[^\s@]+$"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              placeholder="john@example.com"
              aria-describedby="email-hint"
              {/* Feature #88: Mask email in heat map recordings for privacy */}
              data-clarity-mask="true"
            />
            <p id="email-hint" className="mt-1 text-sm text-gray-500">
              For eligibility results and follow-up
            </p>
          </div>

          {/* Submit Status Messages */}
          {submitStatus === "success" && (
            <FormSuccessAnimation
              message="Eligibility Check Complete! Thank you! We've received your information and will review your case. A specialist will contact you within 24-48 hours with your eligibility results."
              variant="confetti"
            />
          )}

          {submitStatus === "error" && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg" role="alert">
              <div className="flex items-start">
                <AlertCircle className="h-5 w-5 text-red-600 mt-0.5 mr-3" aria-hidden="true" />
                <div>
                  <p className="text-red-800 font-medium">Submission Error</p>
                  <p className="text-red-700 text-sm mt-1">
                    Sorry, there was an error processing your request. Please try again or call us directly at (813) 444-4241.
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="flex space-x-4">
            <button
              type="button"
              onClick={prevStep}
              className="flex-1 bg-gray-200 text-gray-800 py-4 px-6 rounded-lg font-semibold hover:bg-gray-300 focus:ring-4 focus:ring-gray-200 transition-all"
            >
              Back
            </button>
            <ButtonSuccessAnimation isSubmitting={isSubmitting} variant="shimmer">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 bg-blue-600 text-white py-4 px-6 rounded-lg font-semibold hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Checking..." : "Check Eligibility"}
              </button>
            </ButtonSuccessAnimation>
          </div>

          <p className="text-xs text-gray-500 text-center">
            Free eligibility check. No obligation.{" "}
            <a href="/privacy/" className="text-blue-600 hover:underline">
              Privacy Policy
            </a>
          </p>
        </div>
      )}
    </form>
  )
}
