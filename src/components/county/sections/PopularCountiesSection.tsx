import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { getStateByAbbreviation } from "@/lib/states-data"

interface PopularCountiesSectionProps {
  stateCode: string
}

interface PopularCounty {
  name: string
  slug: string
}

// Popular counties data (could be expanded or made dynamic)
const POPULAR_COUNTIES: Record<string, PopularCounty[]> = {
  FL: [
    { name: "Miami-Dade County", slug: "miami-dade" },
    { name: "Broward County", slug: "broward" },
    { name: "Palm Beach County", slug: "palm-beach" },
    { name: "Hillsborough County", slug: "hillsborough" },
    { name: "Orange County", slug: "orange" },
    { name: "Duval County", slug: "duval" },
  ],
  TX: [
    { name: "Harris County", slug: "harris" },
    { name: "Dallas County", slug: "dallas" },
    { name: "Tarrant County", slug: "tarrant" },
    { name: "Bexar County", slug: "bexar" },
    { name: "Travis County", slug: "travis" },
    { name: "Collin County", slug: "collin" },
  ],
  GA: [
    { name: "Fulton County", slug: "fulton" },
    { name: "Gwinnett County", slug: "gwinnett" },
    { name: "Cobb County", slug: "cobb" },
    { name: "DeKalb County", slug: "dekalb" },
    { name: "Chatham County", slug: "chatham" },
    { name: "Columbia County", slug: "columbia" },
  ],
}

export function PopularCountiesSection({ stateCode }: PopularCountiesSectionProps) {
  const popularCounties = POPULAR_COUNTIES[stateCode] || []

  if (popularCounties.length === 0) {
    return null
  }

  // Get state data for sitemap link
  const stateData = getStateByAbbreviation(stateCode)
  const stateId = stateData?.id || stateCode.toLowerCase()
  const sitemapHref = `/site-map#state-${stateId}`

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <header className="text-center mb-12 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Popular {stateCode} Counties
          </h2>
          <p className="text-lg text-slate-500 leading-relaxed">
            Explore surplus recovery services in other {stateCode} counties
          </p>
        </header>

        {/* Counties Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularCounties.map((county) => (
            <Link
              key={county.slug}
              href={`/counties/${county.slug}`}
              className={cn(
                "bg-white rounded-lg p-6 shadow-md transition-all duration-200",
                "hover:-translate-y-1 hover:shadow-xl",
                "text-decoration-none text-inherit"
              )}
            >
              <div className="flex items-center gap-2 text-lg font-bold text-slate-900 mb-3">
                <ArrowRight className="w-5 h-5 text-blue-600 flex-shrink-0" strokeWidth={2} />
                <span>{county.name}</span>
              </div>
              <p className="text-sm text-slate-500 leading-snug">
                Expert surplus funds recovery services in {county.name}
              </p>
            </Link>
          ))}
        </div>

        {/* Browse All Counties Button */}
        <div className="mt-12 text-center">
          <Link
            href={sitemapHref}
            className={cn(
              "inline-flex items-center gap-2 px-8 py-4",
              "bg-blue-600 text-white font-semibold rounded-lg",
              "hover:bg-blue-700 transition-colors duration-200",
              "shadow-md hover:shadow-xl",
              "text-decoration-none text-inherit"
            )}
          >
            <span>Browse All Counties</span>
            <ArrowRight className="w-5 h-5" strokeWidth={2} />
          </Link>
        </div>
      </div>
    </section>
  )
}
