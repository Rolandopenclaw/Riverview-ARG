"use client"

import { useState } from "react"
import { Phone, Mail, MapPin, Clock, Building2, User, CheckCircle2, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"

// Form data interface
interface SplitPanelFormData {
  company_name: string
  contact_name: string
  email: string
  phone: string
  requirements: string
}

// Form state type
type FormStatus = "idle" | "loading" | "success" | "error"

// Validation errors type
interface ValidationErrors {
  company_name?: string
  contact_name?: string
  email?: string
  phone?: string
  requirements?: string
}

export function SplitPanelContactForm() {
  const [formData, setFormData] = useState<SplitPanelFormData>({
    company_name: "",
    contact_name: "",
    email: "",
    phone: "",
    requirements: ""
  })

  const [errors, setErrors] = useState<ValidationErrors>({})
  const [touched, setTouched] = useState<Record<keyof SplitPanelFormData, boolean>>({
    company_name: false,
    contact_name: false,
    email: false,
    phone: false,
    requirements: false
  })
  const [status, setStatus] = useState<FormStatus>("idle")

  // Validate a single field
  const validateField = (name: keyof SplitPanelFormData, value: string): string | undefined => {
    switch (name) {
      case "company_name":
        if (!value.trim()) return "Company name is required"
        if (value.trim().length < 2) return "Company name must be at least 2 characters"
        if (value.trim().length > 255) return "Company name must be less than 255 characters"
        break

      case "contact_name":
        if (!value.trim()) return "Contact name is required"
        if (value.trim().length < 2) return "Contact name must be at least 2 characters"
        if (value.trim().length > 255) return "Contact name must be less than 255 characters"
        break

      case "email":
        if (!value.trim()) return "Email is required"
        const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/
        if (!emailRegex.test(value)) return "Please enter a valid email address"
        if (value.trim().length > 255) return "Email must be less than 255 characters"
        break

      case "phone":
        if (!value.trim()) return "Phone number is required"
        const phoneRegex = /^(\+\d{1,2}\s?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/
        if (!phoneRegex.test(value)) return "Please enter a valid phone number"
        if (value.trim().length > 50) return "Phone number must be less than 50 characters"
        break

      case "requirements":
        if (!value.trim()) return "Please describe your requirements"
        if (value.trim().length < 10) return "Please provide more details (at least 10 characters)"
        if (value.trim().length > 5000) return "Requirements must be less than 5000 characters"
        break
    }
    return undefined
  }

  // Handle input change
  const handleChange = (name: keyof SplitPanelFormData, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }))

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: undefined }))
    }

    // Validate on change if field has been touched
    if (touched[name]) {
      const error = validateField(name, value)
      if (error) {
        setErrors(prev => ({ ...prev, [name]: error }))
      }
    }
  }

  // Handle input blur
  const handleBlur = (name: keyof SplitPanelFormData) => {
    setTouched(prev => ({ ...prev, [name]: true }))
    const error = validateField(name, formData[name])
    if (error) {
      setErrors(prev => ({ ...prev, [name]: error }))
    } else {
      setErrors(prev => ({ ...prev, [name]: undefined }))
    }
  }

  // Validate all fields
  const validateAll = (): boolean => {
    const newErrors: ValidationErrors = {}
    let isValid = true

    const fields: Array<keyof SplitPanelFormData> = ['company_name', 'contact_name', 'email', 'phone', 'requirements']
    fields.forEach(key => {
      const error = validateField(key, formData[key])
      if (error) {
        newErrors[key] = error
        isValid = false
      }
    })

    setErrors(newErrors)
    return isValid
  }

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Mark all fields as touched
    setTouched({
      company_name: true,
      contact_name: true,
      email: true,
      phone: true,
      requirements: true
    })

    // Validate all fields
    if (!validateAll()) {
      return
    }

    setStatus("loading")

    try {
      const response = await fetch("/api/employer/contact/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Failed to submit form")
      }

      setStatus("success")

      // Reset form after successful submission
      setTimeout(() => {
        setFormData({
          company_name: "",
          contact_name: "",
          email: "",
          phone: "",
          requirements: ""
        })
        setErrors({})
        setTouched({
          company_name: false,
          contact_name: false,
          email: false,
          phone: false,
          requirements: false
        })
        setStatus("idle")
      }, 3000)

    } catch (error) {
      console.error("Form submission error:", error)
      setStatus("error")

      setTimeout(() => {
        setStatus("idle")
      }, 5000)
    }
  }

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

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white sm:text-5xl">
            Partner With Us
          </h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Join our network of employers and discover how we can help recover your surplus funds
          </p>
        </div>

        {/* Split Panel Form */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-0 rounded-3xl overflow-hidden shadow-2xl">
          {/* Left Panel - Navy Background */}
          <div className="md:col-span-2 bg-[#001A33] p-8 sm:p-12 text-white">
            <div className="space-y-8">
              {/* Company Info */}
              <div>
                <h2 className="text-2xl font-bold text-[#F8FF00] mb-4">
                  Riverview Assets Recovery
                </h2>
                <p className="text-gray-300 leading-relaxed">
                  We specialize in recovering surplus funds for employers across Florida.
                  Our experienced team is ready to help you navigate the recovery process.
                </p>
              </div>

              {/* Contact Information */}
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-white mb-4">
                  Contact Information
                </h3>
                {contactInfo.map((info) => (
                  <div key={info.title} className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-xl bg-[#F8FF00] bg-opacity-10 flex items-center justify-center">
                        <info.icon className="h-6 w-6 text-[#F8FF00]" />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">{info.title}</h4>
                      <p className="text-[#F8FF00] font-medium">{info.details}</p>
                      <p className="text-sm text-gray-400">{info.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div className="pt-6 border-t border-gray-700">
                <p className="text-sm text-gray-400">
                  Response time: Within 24 hours
                </p>
              </div>
            </div>
          </div>

          {/* Right Panel - Form Area */}
          <div className="md:col-span-3 bg-white dark:bg-gray-800 p-8 sm:p-12">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Send Us a Message
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Fill out the form below and we'll get back to you within 24 hours.
              </p>
            </div>

            {/* Success Message */}
            {status === "success" && (
              <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-2xl flex items-start space-x-3 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <CheckCircle2 className="h-6 w-6 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-green-900 dark:text-green-300">
                    Thank You!
                  </h3>
                  <p className="text-sm text-green-700 dark:text-green-400 mt-1">
                    Your message has been sent successfully. We'll contact you within 24 hours.
                  </p>
                </div>
              </div>
            )}

            {/* Error Message */}
            {status === "error" && (
              <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl flex items-start space-x-3 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <AlertCircle className="h-6 w-6 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-red-900 dark:text-red-300">
                    Submission Failed
                  </h3>
                  <p className="text-sm text-red-700 dark:text-red-400 mt-1">
                    Sorry, there was an error sending your message. Please try again or call us directly.
                  </p>
                </div>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              {/* Company Name Field */}
              <div>
                <label htmlFor="company_name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Company Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <input
                    id="company_name"
                    type="text"
                    name="company_name"
                    value={formData.company_name}
                    onChange={(e) => handleChange("company_name", e.target.value)}
                    onBlur={() => handleBlur("company_name")}
                    className={cn(
                      "w-full pl-12 pr-12 py-4 rounded-2xl border-2 bg-gray-50 dark:bg-gray-700 dark:text-white",
                      "transition-all duration-200 focus:outline-none focus:ring-2",
                      errors.company_name
                        ? "border-red-300 focus:border-red-500 focus:ring-red-200 dark:border-red-700 dark:focus:border-red-500"
                        : "border-gray-200 focus:border-[#001A33] focus:ring-[#001A33]/10 dark:border-gray-600 dark:focus:border-[#F8FF00]"
                    )}
                    placeholder="Your company name"
                    aria-describedby={errors.company_name ? "company_name-error" : undefined}
                    aria-invalid={!!errors.company_name}
                  />
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                    {errors.company_name && (
                      <AlertCircle className="h-5 w-5 text-red-500 animate-in fade-in zoom-in duration-200" />
                    )}
                    {!errors.company_name && touched.company_name && formData.company_name && (
                      <CheckCircle2 className="h-5 w-5 text-green-500 animate-in fade-in zoom-in duration-200" />
                    )}
                  </div>
                </div>
                {errors.company_name && (
                  <p id="company_name-error" className="mt-2 text-sm text-red-600 dark:text-red-400 flex items-center animate-in slide-in-from-top-1 duration-200">
                    <AlertCircle className="h-4 w-4 mr-1 flex-shrink-0" />
                    {errors.company_name}
                  </p>
                )}
              </div>

              {/* Contact Name Field */}
              <div>
                <label htmlFor="contact_name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Contact Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                    <User className="h-5 w-5" />
                  </div>
                  <input
                    id="contact_name"
                    type="text"
                    name="contact_name"
                    value={formData.contact_name}
                    onChange={(e) => handleChange("contact_name", e.target.value)}
                    onBlur={() => handleBlur("contact_name")}
                    className={cn(
                      "w-full pl-12 pr-12 py-4 rounded-2xl border-2 bg-gray-50 dark:bg-gray-700 dark:text-white",
                      "transition-all duration-200 focus:outline-none focus:ring-2",
                      errors.contact_name
                        ? "border-red-300 focus:border-red-500 focus:ring-red-200 dark:border-red-700 dark:focus:border-red-500"
                        : "border-gray-200 focus:border-[#001A33] focus:ring-[#001A33]/10 dark:border-gray-600 dark:focus:border-[#F8FF00]"
                    )}
                    placeholder="John Doe"
                    aria-describedby={errors.contact_name ? "contact_name-error" : undefined}
                    aria-invalid={!!errors.contact_name}
                  />
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                    {errors.contact_name && (
                      <AlertCircle className="h-5 w-5 text-red-500 animate-in fade-in zoom-in duration-200" />
                    )}
                    {!errors.contact_name && touched.contact_name && formData.contact_name && (
                      <CheckCircle2 className="h-5 w-5 text-green-500 animate-in fade-in zoom-in duration-200" />
                    )}
                  </div>
                </div>
                {errors.contact_name && (
                  <p id="contact_name-error" className="mt-2 text-sm text-red-600 dark:text-red-400 flex items-center animate-in slide-in-from-top-1 duration-200">
                    <AlertCircle className="h-4 w-4 mr-1 flex-shrink-0" />
                    {errors.contact_name}
                  </p>
                )}
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                    <Mail className="h-5 w-5" />
                  </div>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    inputMode="email"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    onBlur={() => handleBlur("email")}
                    className={cn(
                      "w-full pl-12 pr-12 py-4 rounded-2xl border-2 bg-gray-50 dark:bg-gray-700 dark:text-white",
                      "transition-all duration-200 focus:outline-none focus:ring-2",
                      errors.email
                        ? "border-red-300 focus:border-red-500 focus:ring-red-200 dark:border-red-700 dark:focus:border-red-500"
                        : "border-gray-200 focus:border-[#001A33] focus:ring-[#001A33]/10 dark:border-gray-600 dark:focus:border-[#F8FF00]"
                    )}
                    placeholder="john@company.com"
                    aria-describedby={errors.email ? "email-error" : undefined}
                    aria-invalid={!!errors.email}
                  />
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                    {errors.email && (
                      <AlertCircle className="h-5 w-5 text-red-500 animate-in fade-in zoom-in duration-200" />
                    )}
                    {!errors.email && touched.email && formData.email && (
                      <CheckCircle2 className="h-5 w-5 text-green-500 animate-in fade-in zoom-in duration-200" />
                    )}
                  </div>
                </div>
                {errors.email && (
                  <p id="email-error" className="mt-2 text-sm text-red-600 dark:text-red-400 flex items-center animate-in slide-in-from-top-1 duration-200">
                    <AlertCircle className="h-4 w-4 mr-1 flex-shrink-0" />
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Phone Field */}
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                    <Phone className="h-5 w-5" />
                  </div>
                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    inputMode="tel"
                    value={formData.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    onBlur={() => handleBlur("phone")}
                    className={cn(
                      "w-full pl-12 pr-12 py-4 rounded-2xl border-2 bg-gray-50 dark:bg-gray-700 dark:text-white",
                      "transition-all duration-200 focus:outline-none focus:ring-2",
                      errors.phone
                        ? "border-red-300 focus:border-red-500 focus:ring-red-200 dark:border-red-700 dark:focus:border-red-500"
                        : "border-gray-200 focus:border-[#001A33] focus:ring-[#001A33]/10 dark:border-gray-600 dark:focus:border-[#F8FF00]"
                    )}
                    placeholder="(813) 444-4241"
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                    aria-invalid={!!errors.phone}
                  />
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                    {errors.phone && (
                      <AlertCircle className="h-5 w-5 text-red-500 animate-in fade-in zoom-in duration-200" />
                    )}
                    {!errors.phone && touched.phone && formData.phone && (
                      <CheckCircle2 className="h-5 w-5 text-green-500 animate-in fade-in zoom-in duration-200" />
                    )}
                  </div>
                </div>
                {errors.phone && (
                  <p id="phone-error" className="mt-2 text-sm text-red-600 dark:text-red-400 flex items-center animate-in slide-in-from-top-1 duration-200">
                    <AlertCircle className="h-4 w-4 mr-1 flex-shrink-0" />
                    {errors.phone}
                  </p>
                )}
              </div>

              {/* Requirements Field */}
              <div>
                <label htmlFor="requirements" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Requirements <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <textarea
                    id="requirements"
                    name="requirements"
                    value={formData.requirements}
                    onChange={(e) => handleChange("requirements", e.target.value)}
                    onBlur={() => handleBlur("requirements")}
                    rows={5}
                    className={cn(
                      "w-full px-4 py-4 pr-12 rounded-2xl border-2 bg-gray-50 dark:bg-gray-700 dark:text-white resize-none",
                      "transition-all duration-200 focus:outline-none focus:ring-2",
                      errors.requirements
                        ? "border-red-300 focus:border-red-500 focus:ring-red-200 dark:border-red-700 dark:focus:border-red-500"
                        : "border-gray-200 focus:border-[#001A33] focus:ring-[#001A33]/10 dark:border-gray-600 dark:focus:border-[#F8FF00]"
                    )}
                    placeholder="Please describe your requirements and how we can help you..."
                    aria-describedby={errors.requirements ? "requirements-error" : undefined}
                    aria-invalid={!!errors.requirements}
                  />
                  <div className="absolute right-4 top-4">
                    {errors.requirements && (
                      <AlertCircle className="h-5 w-5 text-red-500 animate-in fade-in zoom-in duration-200" />
                    )}
                    {!errors.requirements && touched.requirements && formData.requirements && (
                      <CheckCircle2 className="h-5 w-5 text-green-500 animate-in fade-in zoom-in duration-200" />
                    )}
                  </div>
                </div>
                {errors.requirements && (
                  <p id="requirements-error" className="mt-2 text-sm text-red-600 dark:text-red-400 flex items-center animate-in slide-in-from-top-1 duration-200">
                    <AlertCircle className="h-4 w-4 mr-1 flex-shrink-0" />
                    {errors.requirements}
                  </p>
                )}
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  {formData.requirements.length} / 5000 characters
                </p>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === "loading"}
                className={cn(
                  "w-full py-4 px-6 rounded-2xl font-semibold text-white",
                  "transition-all duration-200",
                  "focus:outline-none focus:ring-4 focus:ring-offset-2",
                  "disabled:opacity-50 disabled:cursor-not-allowed",
                  status === "loading"
                    ? "bg-[#001A33] cursor-wait"
                    : "bg-[#001A33] hover:bg-[#002955] hover:shadow-lg hover:-translate-y-0.5"
                )}
              >
                {status === "loading" ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </span>
                ) : (
                  "Send Message"
                )}
              </button>

              {/* Privacy Note */}
              <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                By submitting this form, you agree to our{" "}
                <a href="/privacy/" className="text-[#001A33] dark:text-[#F8FF00] hover:underline font-medium">
                  Privacy Policy
                </a>{" "}
                and{" "}
                <a href="/terms/" className="text-[#001A33] dark:text-[#F8FF00] hover:underline font-medium">
                  Terms of Service
                </a>
                .
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
