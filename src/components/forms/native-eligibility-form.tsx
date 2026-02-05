"use client"

import { useState } from "react"
import { CheckCircle, AlertCircle, Calendar } from "lucide-react"
import { FormSuccessAnimation, ButtonSuccessAnimation } from "../animations/success-microanimation"
import { trackFormSubmission, trackFormFieldInteraction, debugGA4Event } from "@/lib/ga4"
import { FormField, FormInput, FormInputIcon } from "../ui/form-field"
import { useFormValidation } from "@/hooks/useFormValidation"
import { eligibilityFormSchema, type EligibilityFormData, formatPhoneNumber, normalizeEmail } from "@/lib/validation-schemas"

const initialValues: EligibilityFormData = {
  propertyAddress: "",
  saleDate: "",
  estimatedSurplus: "",
  yourName: "",
  phone: "",
  email: ""
}

export function NativeEligibilityForm() {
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
    schema: eligibilityFormSchema,
    initialValues,
    validateOn: "blur"
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [currentStep, setCurrentStep] = useState<1 | 2>(1)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validate all fields
    const result = validateAll()

    if (!result.isValid) {
      // Focus on first error field
      const firstErrorField = Object.keys(result.errors)[0] as keyof EligibilityFormData
      const firstErrorInput = document.getElementById(firstErrorField) as HTMLInputElement
      firstErrorInput?.focus()
      return
    }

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

  const handleChangeWithTracking = (field: keyof EligibilityFormData) => (e: React.ChangeEvent<HTMLInputElement>) => {
    handleChange(field)(e.target.value)

    // Track form field interaction
    trackFormFieldInteraction('eligibility', field, 'change')
    debugGA4Event('riverview_form_field_interaction', {
      form_type: 'eligibility',
      field_name: field,
      interaction_type: 'change',
    })
  }

  // Custom handlers with input formatting
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value)
    handleChange("phone")(formatted)
  }

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const normalized = normalizeEmail(e.target.value)
    handleChange("email")(normalized)
  }

  const nextStep = () => {
    // Validate step 1 fields before proceeding
    const step1Fields: (keyof EligibilityFormData)[] = ["propertyAddress", "saleDate", "estimatedSurplus"]
    let hasErrors = false

    step1Fields.forEach(field => {
      const error = validateField(field, values[field])
      if (error) {
        hasErrors = true
        const input = document.getElementById(field) as HTMLInputElement
        input?.focus()
      }
    })

    if (!hasErrors) {
      setCurrentStep(2)
    }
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
          <FormField
            id="propertyAddress"
            label="Property Address"
            error={getFieldError("propertyAddress")}
            isValid={isFieldValid("propertyAddress")}
            hint="Enter the address of the property that was sold"
            required
          >
            <FormInput
              id="propertyAddress"
              type="text"
              name="propertyAddress"
              value={values.propertyAddress}
              onChange={handleChangeWithTracking("propertyAddress")}
              onBlur={handleBlur("propertyAddress")}
              error={!!getFieldError("propertyAddress")}
              placeholder="123 Main St, Miami, FL"
              aria-describedby={getFieldError("propertyAddress") ? "address-error" : "address-hint"}
              autoComplete="street-address"
            />
          </FormField>

          {/* Sale Date */}
          <FormField
            id="saleDate"
            label="Sale Date"
            error={getFieldError("saleDate")}
            isValid={isFieldValid("saleDate")}
            hint="When was the tax deed sale or foreclosure?"
            required
          >
            <div className="relative">
              <FormInputIcon>
                <Calendar className="h-5 w-5" />
              </FormInputIcon>
              <FormInput
                id="saleDate"
                type="date"
                name="saleDate"
                value={values.saleDate}
                onChange={handleChangeWithTracking("saleDate")}
                onBlur={handleBlur("saleDate")}
                error={!!getFieldError("saleDate")}
                hasIcon
                aria-describedby={getFieldError("saleDate") ? "date-error" : "date-hint"}
              />
            </div>
          </FormField>

          {/* Estimated Surplus */}
          <FormField
            id="estimatedSurplus"
            label="Estimated Surplus Amount"
            error={getFieldError("estimatedSurplus")}
            isValid={isFieldValid("estimatedSurplus")}
            hint="Best estimate of the surplus funds (if known)"
            required
          >
            <div className="relative">
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-semibold">
                $
              </div>
              <FormInput
                id="estimatedSurplus"
                type="text"
                name="estimatedSurplus"
                inputMode="decimal"
                value={values.estimatedSurplus}
                onChange={handleChangeWithTracking("estimatedSurplus")}
                onBlur={handleBlur("estimatedSurplus")}
                error={!!getFieldError("estimatedSurplus")}
                className="pl-10"
                placeholder="10000.00"
                aria-describedby={getFieldError("estimatedSurplus") ? "surplus-error" : "surplus-hint"}
              />
            </div>
          </FormField>

          <button
            type="button"
            onClick={nextStep}
            disabled={!values.propertyAddress || !values.saleDate || !values.estimatedSurplus}
            className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg font-semibold hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next Step
          </button>
        </div>
      )}

      {currentStep === 2 && (
        <div className="space-y-6">
          {/* Your Name */}
          <FormField
            id="yourName"
            label="Your Full Name"
            error={getFieldError("yourName")}
            isValid={isFieldValid("yourName")}
            hint="Legal name of the former property owner"
            required
          >
            <FormInput
              id="yourName"
              type="text"
              name="yourName"
              value={values.yourName}
              onChange={handleChangeWithTracking("yourName")}
              onBlur={handleBlur("yourName")}
              error={!!getFieldError("yourName")}
              placeholder="John Doe"
              aria-describedby={getFieldError("yourName") ? "name-error" : "name-hint"}
              autoComplete="name"
            />
          </FormField>

          {/* Phone */}
          <FormField
            id="phone"
            label="Phone Number"
            error={getFieldError("phone")}
            isValid={isFieldValid("phone")}
            hint="10-digit phone number for contact"
            required
          >
            <FormInput
              id="phone"
              type="tel"
              name="phone"
              inputMode="numeric"
              value={values.phone}
              onChange={handlePhoneChange}
              onBlur={handleBlur("phone")}
              error={!!getFieldError("phone")}
              placeholder="8134444241"
              aria-describedby={getFieldError("phone") ? "phone-error" : "phone-hint"}
              autoComplete="tel"
              maxLength={10}
              data-clarity-mask="true"
            />
          </FormField>

          {/* Email */}
          <FormField
            id="email"
            label="Email Address"
            error={getFieldError("email")}
            isValid={isFieldValid("email")}
            hint="For eligibility results and follow-up"
            required
          >
            <FormInput
              id="email"
              type="email"
              name="email"
              inputMode="email"
              value={values.email}
              onChange={handleEmailChange}
              onBlur={handleBlur("email")}
              error={!!getFieldError("email")}
              placeholder="john@example.com"
              aria-describedby={getFieldError("email") ? "email-error" : "email-hint"}
              autoComplete="email"
              data-clarity-mask="true"
            />
          </FormField>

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
