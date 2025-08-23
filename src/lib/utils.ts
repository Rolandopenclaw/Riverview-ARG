import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPhoneNumber(phoneNumber: string): string {
  const cleaned = phoneNumber.replace(/\D/g, "")
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/)
  if (match) {
    return `(${match[1]}) ${match[2]}-${match[3]}`
  }
  return phoneNumber
}

export function generateCanonicalUrl(path: string): string {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://florida.riverviewassetsrecoverygroup.com"
  return `${baseUrl}${path}`
}

export function generateMetaTitle(title: string, includeCompany = true): string {
  const companyName = "Riverview Assets Recovery"
  return includeCompany ? `${title} | ${companyName}` : title
}

export function generateMetaDescription(description: string, maxLength = 155): string {
  if (description.length <= maxLength) return description
  return description.substring(0, maxLength - 3) + "..."
}