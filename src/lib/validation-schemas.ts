import { z } from "zod"

// Contact Form Schema
export const contactFormSchema = z.object({
  name: z.string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be less than 100 characters")
    .regex(/^[a-zA-Z\s'-]+$/, "Name can only contain letters, spaces, hyphens, and apostrophes"),

  email: z.string()
    .min(1, "Email is required")
    .email("Please enter a valid email address (e.g., john@example.com)")
    .max(255, "Email is too long")
    .toLowerCase(),

  phone: z.string()
    .min(1, "Phone number is required")
    .regex(/^[0-9]{10}$/, "Please enter a valid 10-digit phone number (numbers only)"),

  estimatedAmount: z.string()
    .optional()
    .refine(
      (val) => !val || /^\d+(\.\d{1,2})?$/.test(val),
      "Please enter a valid amount (e.g., 5000.00)"
    )
    .refine(
      (val) => !val || parseFloat(val) > 0,
      "Amount must be greater than 0"
    )
    .refine(
      (val) => !val || parseFloat(val) <= 10000000,
      "Amount seems too high. Please verify."
    ),

  message: z.string()
    .max(2000, "Message must be less than 2000 characters")
    .optional()
})

export type ContactFormData = z.infer<typeof contactFormSchema>

// Eligibility Form Schema
export const eligibilityFormSchema = z.object({
  propertyAddress: z.string()
    .min(5, "Address must be at least 5 characters")
    .max(255, "Address is too long")
    .regex(/^.+\s[A-Za-z]{2,}\s\d+/, "Please enter a complete address (street, city, state, ZIP)"),

  saleDate: z.string()
    .min(1, "Sale date is required")
    .refine(
      (val) => {
        const date = new Date(val)
        const now = new Date()
        const minDate = new Date(now.setFullYear(now.getFullYear() - 20))
        return !isNaN(date.getTime()) && date >= minDate && date <= new Date()
      },
      "Sale date must be within the last 20 years"
    ),

  estimatedSurplus: z.string()
    .min(1, "Estimated surplus is required")
    .regex(/^\d+(\.\d{1,2})?$/, "Please enter a valid amount (e.g., 10000.00)")
    .refine(
      (val) => parseFloat(val) >= 100,
      "Surplus amount must be at least $100"
    )
    .refine(
      (val) => parseFloat(val) <= 10000000,
      "Amount seems too high. Please verify."
    ),

  yourName: z.string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be less than 100 characters")
    .regex(/^[a-zA-Z\s'-]+$/, "Name can only contain letters, spaces, hyphens, and apostrophes"),

  phone: z.string()
    .min(1, "Phone number is required")
    .regex(/^[0-9]{10}$/, "Please enter a valid 10-digit phone number (numbers only)"),

  email: z.string()
    .min(1, "Email is required")
    .email("Please enter a valid email address (e.g., john@example.com)")
    .max(255, "Email is too long")
    .toLowerCase()
})

export type EligibilityFormData = z.infer<typeof eligibilityFormSchema>

// Helper function to format phone number as user types
export function formatPhoneNumber(value: string): string {
  const cleaned = value.replace(/\D/g, '')
  if (cleaned.length > 10) return cleaned.slice(0, 10)
  return cleaned
}

// Helper function to format currency as user types
export function formatCurrency(value: string): string {
  const cleaned = value.replace(/[^\d.]/g, '')
  const parts = cleaned.split('.')
  if (parts.length > 2) return parts[0] + '.' + parts.slice(1).join('')
  return cleaned
}

// Helper function to format email to lowercase
export function normalizeEmail(value: string): string {
  return value.toLowerCase().trim()
}
