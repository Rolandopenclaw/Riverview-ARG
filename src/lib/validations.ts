import { z } from "zod"

// Eligibility Checker Form Schema
export const eligibilityFormSchema = z.object({
  propertyAddress: z.string().min(1, "Property address is required"),
  county: z.string().min(1, "County is required"),
  saleType: z.enum(["tax-deed", "foreclosure"], {
    required_error: "Please select the type of sale"
  }),
  saleDate: z.string().optional(),
  caseNumber: z.string().optional(),
  parcelNumber: z.string().optional(),
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  phone: z.string()
    .min(10, "Phone number must be at least 10 digits")
    .regex(/^[\d\s\-\(\)\+\.]+$/, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email address"),
  tcpaConsent: z.boolean().refine(val => val === true, {
    message: "You must consent to be contacted"
  }),
  marketingConsent: z.boolean().optional()
})

export type EligibilityFormData = z.infer<typeof eligibilityFormSchema>

// Contact Form Schema
export const contactFormSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  phone: z.string()
    .min(10, "Phone number must be at least 10 digits")
    .regex(/^[\d\s\-\(\)\+\.]+$/, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email address"),
  propertyAddress: z.string().optional(),
  message: z.string().min(10, "Please provide more details about your situation"),
  urgency: z.enum(["immediate", "this-week", "this-month"], {
    required_error: "Please select your urgency level"
  }),
  tcpaConsent: z.boolean().refine(val => val === true, {
    message: "You must consent to be contacted"
  }),
  preferredContact: z.enum(["phone", "email", "text"]).optional()
})

export type ContactFormData = z.infer<typeof contactFormSchema>

// Florida Counties List
export const floridaCounties = [
  "Alachua", "Baker", "Bay", "Bradford", "Brevard", "Broward", "Calhoun", 
  "Charlotte", "Citrus", "Clay", "Collier", "Columbia", "DeSoto", "Dixie", 
  "Duval", "Escambia", "Flagler", "Franklin", "Gadsden", "Gilchrist", 
  "Glades", "Gulf", "Hamilton", "Hardee", "Hendry", "Hernando", "Highlands", 
  "Hillsborough", "Holmes", "Indian River", "Jackson", "Jefferson", 
  "Lafayette", "Lake", "Lee", "Leon", "Levy", "Liberty", "Madison", 
  "Manatee", "Marion", "Martin", "Miami-Dade", "Monroe", "Nassau", 
  "Okaloosa", "Okeechobee", "Orange", "Osceola", "Palm Beach", "Pasco", 
  "Pinellas", "Polk", "Putnam", "Santa Rosa", "Sarasota", "Seminole", 
  "St. Johns", "St. Lucie", "Sumter", "Suwannee", "Taylor", "Union", 
  "Volusia", "Wakulla", "Walton", "Washington"
] as const

export type FloridaCounty = typeof floridaCounties[number]