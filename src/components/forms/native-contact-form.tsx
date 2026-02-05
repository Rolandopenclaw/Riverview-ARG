"use client"

import { useState } from "react"
import { Phone, Mail, User, DollarSign } from "lucide-react"
import { FormSuccessAnimation, ButtonSuccessAnimation } from "../animations/success-microanimation"

interface FormData {
  name: string
  email: string
  phone: string
  estimatedAmount: string
  message: string
}

export function NativeContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    estimatedAmount: "",
    message: ""
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // In a real implementation, this would send to your backend/API
      // For now, we'll simulate a successful submission
      await new Promise(resolve => setTimeout(resolve, 1000))
      setSubmitStatus("success")
      setFormData({
        name: "",
        email: "",
        phone: "",
        estimatedAmount: "",
        message: ""
      })
    } catch (error) {
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }))
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      {/* Name Field */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
          Full Name
        </label>
        <div className="relative">
          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" aria-hidden="true" />
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange("name")}
            required
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            placeholder="John Doe"
            aria-describedby="name-hint"
          />
        </div>
        <p id="name-hint" className="mt-1 text-sm text-gray-500">
          Enter your full legal name
        </p>
      </div>

      {/* Email Field */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
          Email Address
        </label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" aria-hidden="true" />
          <input
            type="email"
            id="email"
            name="email"
            inputMode="email"
            value={formData.email}
            onChange={handleChange("email")}
            required
            pattern="^[^\s@]+@[^\s@]+\.[^\s@]+$"
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            placeholder="john@example.com"
            aria-describedby="email-hint"
            {/* Feature #88: Mask email in heat map recordings for privacy */}
            data-clarity-mask="true"
          />
        </div>
        <p id="email-hint" className="mt-1 text-sm text-gray-500">
          We'll never share your email with anyone else
        </p>
      </div>

      {/* Phone Field - Numeric inputmode */}
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
          Phone Number
        </label>
        <div className="relative">
          <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" aria-hidden="true" />
          <input
            type="tel"
            id="phone"
            name="phone"
            inputMode="numeric"
            value={formData.phone}
            onChange={handleChange("phone")}
            required
            pattern="[0-9]{10}"
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            placeholder="8134444241"
            aria-describedby="phone-hint"
            {/* Feature #88: Mask phone in heat map recordings for privacy */}
            data-clarity-mask="true"
          />
        </div>
        <p id="phone-hint" className="mt-1 text-sm text-gray-500">
          10-digit phone number (no spaces or dashes)
        </p>
      </div>

      {/* Estimated Amount - Decimal inputmode */}
      <div>
        <label htmlFor="estimatedAmount" className="block text-sm font-medium text-gray-700 mb-2">
          Estimated Surplus Amount (optional)
        </label>
        <div className="relative">
          <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" aria-hidden="true" />
          <input
            type="text"
            id="estimatedAmount"
            name="estimatedAmount"
            inputMode="decimal"
            value={formData.estimatedAmount}
            onChange={handleChange("estimatedAmount")}
            pattern="^\d+(\.\d{1,2})?$"
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            placeholder="5000.00"
            aria-describedby="amount-hint"
          />
        </div>
        <p id="amount-hint" className="mt-1 text-sm text-gray-500">
          Enter the estimated surplus amount (if known)
        </p>
      </div>

      {/* Message Field */}
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
          Your Message
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange("message")}
          rows={4}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
          placeholder="Tell us about your situation..."
          aria-describedby="message-hint"
        />
        <p id="message-hint" className="mt-1 text-sm text-gray-500">
          Please provide details about your surplus funds case
        </p>
      </div>

      {/* Submit Status Messages */}
      {submitStatus === "success" && (
        <FormSuccessAnimation
          message="Thank you! Your message has been sent successfully. We'll contact you within 24 hours."
          variant="sparkle"
        />
      )}

      {submitStatus === "error" && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg" role="alert">
          <p className="text-red-800 font-medium">Sorry, there was an error sending your message. Please try again or call us directly.</p>
        </div>
      )}

      {/* Submit Button */}
      <ButtonSuccessAnimation
        isSubmitting={isSubmitting}
        variant="pulse"
      >
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg font-semibold hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Sending..." : "Send Message"}
        </button>
      </ButtonSuccessAnimation>

      <p className="text-xs text-gray-500 text-center">
        By submitting this form, you agree to our{" "}
        <a href="/privacy/" className="text-blue-600 hover:underline">
          Privacy Policy
        </a>{" "}
        and{" "}
        <a href="/terms/" className="text-blue-600 hover:underline">
          Terms of Service
        </a>
        .
      </p>
    </form>
  )
}
