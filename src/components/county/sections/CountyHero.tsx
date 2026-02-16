import { MapPin, Users } from "lucide-react"
import Link from "next/link"
import { CountyData } from "@/lib/counties-data"
import { Button } from "@/components/ui/button"
import { getStateByAbbreviation } from "@/lib/states-data"

interface CountyHeroProps {
  county: CountyData
}

export function CountyHero({ county }: CountyHeroProps) {
  // Get state data for linking
  const stateData = getStateByAbbreviation(county.stateCode)
  const stateSlug = stateData?.slug || county.state.toLowerCase().replace(/\s+/g, '-')

  // Dynamic state label: "{State} Asset Recovery"
  const stateLabel = `${county.state} Asset Recovery`

  // County seat from first city or courthouse city
  const countySeat = county.courthouse?.city || county.majorCities[0] || "N/A"

  return (
    <section className="relative bg-gradient-to-br from-slate-900 to-slate-800 py-16 sm:py-24 overflow-hidden">
      {/* Decorative background pattern */}
      <div
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage: `url('data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120"%3E%3Cpath d="M0,60 C150,120 350,0 600,60 C850,120 1050,0 1200,60 L1200,120 L0,120 Z" fill="rgba(255,255,255,0.03)"/%3E%3C/svg%3E')`,
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center bottom',
          backgroundSize: 'cover'
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6 text-sm font-medium text-white">
            <MapPin className="w-4 h-4" strokeWidth={2} />
            <span>{stateLabel}</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight mb-6 font-serif">
            {county.name}, {county.stateCode}
          </h1>

          {/* Subtitle */}
          <p className="text-lg text-white/90 leading-relaxed mb-8 max-w-3xl mx-auto">
            Expert surplus funds recovery services in {county.name}, {county.state}.
            We help recover unclaimed property from tax deed sales and foreclosure auctions.
          </p>

          {/* Meta items */}
          <div className="flex flex-wrap justify-center gap-6 text-base text-white/80 mb-10">
            <div className="inline-flex items-center gap-2">
              <MapPin className="w-4.5 h-4.5" strokeWidth={2} />
              <span>{countySeat}, {county.stateCode}</span>
            </div>
            <div className="inline-flex items-center gap-2">
              <Users className="w-4.5 h-4.5" strokeWidth={2} />
              <span>{county.population.toLocaleString()} Residents</span>
            </div>
          </div>

          {/* CTA Buttons - Design Addition (3 buttons) */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto min-h-[44px] bg-blue-600 hover:bg-blue-700 text-white text-base sm:text-lg font-semibold shadow-lg"
            >
              <Link href="/eligibility-checker" className="min-h-[44px]">
                Check Your Eligibility
                <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full sm:w-auto min-h-[44px] bg-transparent border-white/30 text-white hover:bg-[#F8FF00] hover:text-[#001A33] hover:border-[#F8FF00] transition-all duration-200 ease-in-out text-base sm:text-lg font-semibold"
            >
              <Link href={`/states/${stateSlug}`} className="min-h-[44px]">
                {stateLabel}
                <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full sm:w-auto min-h-[44px] bg-transparent border-white/30 text-white hover:bg-white/10 hover:border-white/50 text-base sm:text-lg font-semibold"
            >
              <a href="tel:+18134444241" className="min-h-[44px]">
                <svg className="mr-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Call (813) 444-4241
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
