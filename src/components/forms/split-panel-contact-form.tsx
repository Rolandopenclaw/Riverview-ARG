"use client"

import { useState } from "react"
import { Building2, User, Mail, Phone, FileText, MapPin, Clock } from "lucide-react"
import { FormSuccessAnimation, ButtonSuccessAnimation } from "../animations/success-microanimation"
import { FormField, FormInput, FormTextarea, FormInputIcon } from "../ui/form-field"
import { useFormValidation } from "@/hooks/useFormValidation"
import { z } from "zod"

// Employer contact form schema
const employerContactFormSchema = z.object({
  company_name: z.string()
    .min(2, "Company name must be at least 2 characters")
    .max(255, "Company name must be less than 255 characters"),

  contact_name: z.string()
    .min(2, "Contact name must be at least 2 characters")
    .max(255, "Contact name must be less than 255 characters")
    .regex(/^[a-zA-Z\s'-]+$/, "Name can only contain letters, spaces, hyphens, and apostrophes"),

  email: z.string()
    .min(1, "Email is required")
    .email("Please enter a valid email address (e.g., john@example.com)")
    .max(255, "Email is too long")
    .toLowerCase(),

  phone: z.string()
    .min(10, "Phone number is required")
    .regex(/^\d{10}$/, "Please enter a valid 10-digit phone number (numbers only)"),

  requirements: z.string()
    .min(10, "Please provide more details (at least 10 characters)")
    .max(5000, "Requirements must be less than 5000 characters")
})

const initialValues = {
  company_name: "",
  contact_name: "",
  email: "",
  phone: "",
  requirements: ""
}

export function SplitPanelContactForm() {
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
    schema: employerContactFormSchema,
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
      const firstErrorField = Object.keys(result.errors)[0] as keyof typeof initialValues
      const firstErrorInput = document.getElementById(firstErrorField) as HTMLInputElement
      firstErrorInput?.focus()
      return
    }

    setIsSubmitting(true)

    try {
      // Send to backend API - NOTE: No trailing slash to avoid 308 redirect
      const response = await fetch('/api/employer/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          company_name: values.company_name,
          contact_name: values.contact_name,
          email: values.email,
          phone: values.phone,
          requirements: values.requirements
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit form')
      }

      setSubmitStatus("success")
      reset()

      // Auto-reset success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus("idle")
      }, 5000)
    } catch (error) {
      console.error('Form submission error:', error)
      setSubmitStatus("error")

      // Auto-reset error message after 5 seconds
      setTimeout(() => {
        setSubmitStatus("idle")
      }, 5000)
    } finally {
      setIsSubmitting(false)
    }
  }

  // Custom handlers with input formatting
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Only allow numbers, max 10 digits
    const cleaned = e.target.value.replace(/\D/g, '').slice(0, 10)
    handleChange("phone")(cleaned)
  }

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const normalized = e.target.value.toLowerCase().trim()
    handleChange("email")(normalized)
  }

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="noValidate" noValidate>
        {/* Split Panel Layout - 2:5 ratio on desktop, stacks on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-7 gap-0">

          {/* LEFT PANEL - Navy Background #001A33 */}
          <div className="md:col-span-2 bg-[#001A33] text-white p-8 md:p-12 flex flex-col justify-center">
            {/* Company Title with Electric Yellow Accent */}
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-white mb-2">
                Riverside Assets Recovery
              </h2>
              <div className="h-1 w-20 bg-[#F8FF00]"></div>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-[#F8FF00] mb-6">
                Get in Touch
              </h3>

              {/* Phone */}
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <Phone className="h-6 w-6 text-[#F8FF00]" />
                </div>
                <div>
                  <p className="text-white font-medium">Phone</p>
                  <p className="text-gray-300">(813) 444-5678</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <Mail className="h-6 w-6 text-[#F8FF00]" />
                </div>
                <div>
                  <p className="text-white font-medium">Email</p>
                  <p className="text-gray-300">info@riverviewassets.com</p>
                </div>
              </div>

              {/* Office Location */}
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <MapPin className="h-6 w-6 text-[#F8FF00]" />
                </div>
                <div>
                  <p className="text-white font-medium">Office</p>
                  <p className="text-gray-300">Tampa, Florida</p>
                </div>
              </div>

              {/* Response Time */}
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <Clock className="h-6 w-6 text-[#F8FF00]" />
                </div>
                <div>
                  <p className="text-white font-medium">Response Time</p>
                  <p className="text-gray-300">Within 24 hours</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL - Form Area */}
          <div className="md:col-span-5 bg-white dark:bg-gray-900 p-8 md:p-12">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Send Us a Message
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Fill out the form below and we'll get back to you within 24 hours.
            </p>

            <div className="space-y-6">
              {/* Company Name Field */}
              <FormField
                id="company_name"
                label="Company Name"
                error={getFieldError("company_name")}
                isValid={isFieldValid("company_name")}
                hint="Enter your company's legal name"
                required
              >
                <div className="relative">
                  <FormInputIcon>
                    <Building2 className="h-5 w-5" />
                  </FormInputIcon>
                  <FormInput
                    id="company_name"
                    type="text"
                    name="company_name"
                    value={values.company_name}
                    onChange={(e) => handleChange("company_name")(e.target.value)}
                    onBlur={handleBlur("company_name")}
                    error={!!getFieldError("company_name")}
                    hasIcon
                    placeholder="Acme Corporation"
                    aria-describedby={getFieldError("company_name") ? "company_name-error" : "company_name-hint"}
                    autoComplete="organization"
                  />
                </div>
              </FormField>

              {/* Contact Name Field */}
              <FormField
                id="contact_name"
                label="Contact Name"
                error={getFieldError("contact_name")}
                isValid={isFieldValid("contact_name")}
                hint="Enter your full name"
                required
              >
                <div className="relative">
                  <FormInputIcon>
                    <User className="h-5 w-5" />
                  </FormInputIcon>
                  <FormInput
                    id="contact_name"
                    type="text"
                    name="contact_name"
                    value={values.contact_name}
                    onChange={(e) => handleChange("contact_name")(e.target.value)}
                    onBlur={handleBlur("contact_name")}
                    error={!!getFieldError("contact_name")}
                    hasIcon
                    placeholder="John Smith"
                    aria-describedby={getFieldError("contact_name") ? "contact_name-error" : "contact_name-hint"}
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
                    placeholder="john@company.com"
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
                hint="10-digit phone number (numbers only)"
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
                    placeholder="8134445678"
                    aria-describedby={getFieldError("phone") ? "phone-error" : "phone-hint"}
                    autoComplete="tel"
                    maxLength={10}
                    data-clarity-mask="true"
                  />
                </div>
              </FormField>

              {/* Requirements Field */}
              <FormField
                id="requirements"
                label="Your Requirements"
                error={getFieldError("requirements")}
                isValid={isFieldValid("requirements")}
                hint="Please describe what you need help with (at least 10 characters)"
                required
              >
                <div className="relative">
                  <FormTextarea
                    id="requirements"
                    name="requirements"
                    value={values.requirements}
                    onChange={(e) => handleChange("requirements")(e.target.value)}
                    onBlur={handleBlur("requirements")}
                    error={!!getFieldError("requirements")}
                    rows={6}
                    placeholder="Tell us about your surplus funds recovery needs..."
                    aria-describedby={getFieldError("requirements") ? "requirements-error" : "requirements-hint"}
                  />
                </div>
              </FormField>

              {/* Submit Status Messages */}
              {submitStatus === "success" && (
                <FormSuccessAnimation
                  message="Thank you! Your message has been sent successfully. We'll contact you within 24 hours."
                  variant="checkmark"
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
                  className="w-full bg-[#001A33] text-white py-4 px-6 rounded-2xl font-semibold hover:shadow-[0_0_20px_rgba(248,255,0,0.3)] hover:shadow-[#F8FF00]/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </ButtonSuccessAnimation>

              <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                By submitting this form, you agree to our{" "}
                <a href="/privacy/" className="text-[#001A33] dark:text-[#F8FF00] hover:underline">
                  Privacy Policy
                </a>
                {" "}and{" "}
                <a href="/terms/" className="text-[#001A33] dark:text-[#F8FF00] hover:underline">
                  Terms of Service
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}
