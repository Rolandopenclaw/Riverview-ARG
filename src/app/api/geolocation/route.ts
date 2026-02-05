import { NextRequest, NextResponse } from "next/server"

export const runtime = "edge"
export const dynamic = "force-dynamic"

interface IPGeolocationResponse {
  ip: string
  city: string
  region: string
  region_code: string
  country: string
  country_name: string
  postal: string
  latitude: number
  longitude: number
  timezone: string
}

export async function GET(request: NextRequest) {
  try {
    // Get client IP from headers (works in Vercel/Netlify/CDN environments)
    const ip = getClientIP(request)

    // If we can't get the client IP, use ipapi's endpoint that auto-detects
    const apiUrl = ip && ip !== "unknown"
      ? `https://ipapi.co/${ip}/json/`
      : "https://ipapi.co/json/"

    // Call ipapi.co from server-side (no CORS issues)
    const response = await fetch(apiUrl, {
      headers: {
        "User-Agent": "Riverview Assets Recovery (geolocation)",
      },
    })

    if (!response.ok) {
      throw new Error(`IP API returned status: ${response.status}`)
    }

    const data: IPGeolocationResponse = await response.json()

    // Return the geolocation data
    return NextResponse.json({
      latitude: data.latitude,
      longitude: data.longitude,
      city: data.city,
      region: data.region,
      region_code: data.region_code,
      country: data.country_name,
      ip: data.ip,
    })
  } catch (error) {
    console.error("IP geolocation API error:", error)

    // Return error response
    return NextResponse.json(
      {
        error: "Failed to determine location",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    )
  }
}

// Helper function to get IP from various headers
function getClientIP(request: NextRequest): string {
  // Try various headers that might contain the client IP
  const headers = request.headers

  // Check for common headers (order matters)
  const possibleHeaders = [
    "cf-connecting-ip", // Cloudflare
    "x-forwarded-for",  // Standard proxy header
    "x-real-ip",        // Nginx
    "x-client-ip",      // Some CDNs
    "true-client-ip",   // Akamai and Cloudflare Enterprise
  ]

  for (const header of possibleHeaders) {
    const value = headers.get(header)
    if (value) {
      // x-forwarded-for can contain multiple IPs, take the first one
      if (header === "x-forwarded-for") {
        return value.split(",")[0].trim()
      }
      return value
    }
  }

  return "unknown"
}
