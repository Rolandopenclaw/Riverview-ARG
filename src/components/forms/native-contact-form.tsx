"use client"

import { useState } from "react"
import { Phone, Mail, User, DollarSign } from "lucide-react"
import { FormSuccessAnimation, ButtonSuccessAnimation } from "../animations/success-microanimation"
import { FormField, FormInput, FormTextarea, FormInputIcon } from "../ui/form-field"
import { useFormValidation } from "@/hooks/useFormValidation"
import { contactFormSchema, type ContactFormData, formatPhoneNumber, formatCurrency, normalizeEmail } from "@/lib/validation-schemas"

const initialValues: ContactFormData = {
  name: "",
  email: "",
  phone: "",
  estimatedAmount: "",
  message: ""
}

export function NativeContactForm() {
  const {
    values,
    errors,
    touched,
    isValid,
    handleChange,
    handleBlur,
    validateAll,
    validateField,
    isFieldValid,
    getFieldError,
    reset
  } = useFormValidation({
    schema: contactFormSchema,
    initialValues,
    validateOn: "blur"
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validate all fields
    const result = validateAll()

    if (!result.isValid) {
      // Focus on first error field
      const firstErrorField = Object.keys(result.errors)[0] as keyof ContactFormData
      const firstErrorInput = document.getElementById(firstErrorField) as HTMLInputElement
      firstErrorInput?.focus()
      return
    }

    setIsSubmitting(true)

    try {
      // Send to the backend API
      const response = await fetch('/api/employer/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          phone: values.phone,
          estimatedAmount: values.estimatedAmount || null,
          message: values.message
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit form')
      }

      setSubmitStatus("success")
      reset()
    } catch (error) {
      console.error('Form submission error:', error)
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  // Custom handlers with input formatting
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value)
    handleChange("phone")(formatted)
  }

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCurrency(e.target.value)
    handleChange("estimatedAmount")(formatted)
  }

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const normalized = normalizeEmail(e.target.value)
    handleChange("email")(normalized)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      {/* Name Field */}
      <FormField
        id="name"
        label="Full Name"
        error={getFieldError("name")}
        isValid={isFieldValid("name")}
        hint="Enter your full legal name"
        required
      >
        <div className="relative">
          <FormInputIcon>
            <User className="h-5 w-5" />
          </FormInputIcon>
          <FormInput
            id="name"
            type="text"
            name="name"
            value={values.name}
            onChange={(e) => handleChange("name")(e.target.value)}
            onBlur={handleBlur("name")}
            error={!!getFieldError("name")}
            hasIcon
            placeholder="John Doe"
            aria-describedby={getFieldError("name") ? "name-error" : "name-hint"}
            autoComplete="name"
          />
        </div>
      </FormField>

      {/* Email Field */}
      <FormField
        id="email"
        label="Email Address"
        error={getFieldError("email")}
        isValid={isFieldValid("email")}
        hint="We'll never share your email with anyone else"
        required
      >
        <div className="relative">
          <FormInputIcon>
            <Mail className="h-5 w-5" />
          </FormInputIcon>
          <FormInput
            id="email"
            type="email"
            name="email"
            inputMode="email"
            value={values.email}
            onChange={handleEmailChange}
            onBlur={handleBlur("email")}
            error={!!getFieldError("email")}
            hasIcon
            placeholder="john@example.com"
            aria-describedby={getFieldError("email") ? "email-error" : "email-hint"}
            autoComplete="email"
            data-clarity-mask="true"
          />
        </div>
      </FormField>

      {/* Phone Field */}
      <FormField
        id="phone"
        label="Phone Number"
        error={getFieldError("phone")}
        isValid={isFieldValid("phone")}
        hint="10-digit phone number (no spaces or dashes)"
        required
      >
        <div className="relative">
          <FormInputIcon>
            <Phone className="h-5 w-5" />
          </FormInputIcon>
          <FormInput
            id="phone"
            type="tel"
            name="phone"
            inputMode="numeric"
            value={values.phone}
            onChange={handlePhoneChange}
            onBlur={handleBlur("phone")}
            error={!!getFieldError("phone")}
            hasIcon
            placeholder="8134444241"
            aria-describedby={getFieldError("phone") ? "phone-error" : "phone-hint"}
            autoComplete="tel"
            maxLength={10}
            data-clarity-mask="true"
          />
        </div>
      </FormField>

      {/* Estimated Amount Field */}
      <FormField
        id="estimatedAmount"
        label="Estimated Surplus Amount"
        error={getFieldError("estimatedAmount")}
        isValid={isFieldValid("estimatedAmount")}
        hint="Enter the estimated surplus amount (if known)"
      >
        <div className="relative">
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-semibold">
            $
          </div>
          <FormInput
            id="estimatedAmount"
            type="text"
            name="estimatedAmount"
            inputMode="decimal"
            value={values.estimatedAmount}
            onChange={handleAmountChange}
            onBlur={handleBlur("estimatedAmount")}
            error={!!getFieldError("estimatedAmount")}
            className="pl-10"
            placeholder="5000.00"
            aria-describedby={getFieldError("estimatedAmount") ? "amount-error" : "amount-hint"}
          />
        </div>
      </FormField>

      {/* Message Field */}
      <FormField
        id="message"
        label="Your Message"
        error={getFieldError("message")}
        isValid={isFieldValid("message")}
        hint="Please provide details about your surplus funds case"
      >
        <FormTextarea
          id="message"
          name="message"
          value={values.message}
          onChange={(e) => handleChange("message")(e.target.value)}
          onBlur={handleBlur("message")}
          error={!!getFieldError("message")}
          rows={4}
          placeholder="Tell us about your situation..."
          aria-describedby={getFieldError("message") ? "message-error" : "message-hint"}
        />
      </FormField>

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
