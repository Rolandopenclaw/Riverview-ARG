import { MapPin, Phone, Clock, Building2 } from "lucide-react"
import { CountyData } from "@/lib/counties-data"
import { CountyPillLink } from "../shared/CountyPillLink"
import { getSafeFieldValue } from "@/lib/counties-data"

interface EssentialInfoGridProps {
  county: CountyData
}

export function EssentialInfoGrid({ county }: EssentialInfoGridProps) {
  // Get neighboring counties - check if they have slug objects or just strings
  const neighbors = county.geography?.neighbors || []

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <header className="text-center mb-12 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Essential {county.name} Information
          </h2>
          <p className="text-lg text-slate-500 leading-relaxed">
            Courthouse details, contact information, and major cities in one convenient view
          </p>
        </header>

        {/* Two Column Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column: Courthouse Information */}
          <div className="bg-white rounded-lg p-6 shadow-md" role="region" aria-label="Courthouse information">
            <div className="mb-6 pb-4 border-b-2 border-slate-200">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">
                Courthouse Information
              </h3>
              <p className="text-sm text-slate-500 leading-snug">
                Contact details and office hours for {county.name} Clerk of Courts
              </p>
            </div>

            {/* Info Items Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Address */}
              <div className="flex items-start gap-4 p-4 bg-white rounded-lg">
                <div className="w-10 h-10 p-2 bg-blue-50 rounded-md text-blue-600 flex-shrink-0">
                  <MapPin className="w-6 h-6" strokeWidth={2} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                    Address
                  </div>
                  <div className="text-base text-slate-900 font-medium">
                    {getSafeFieldValue(county.courthouse?.address, "N/A", "courthouse.address")}
                    <br />
                    {getSafeFieldValue(county.courthouse?.city, "N/A", "courthouse.city")}, {county.stateCode} {getSafeFieldValue(county.courthouse?.zip || "", "", "courthouse.zip")}
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4 p-4 bg-white rounded-lg">
                <div className="w-10 h-10 p-2 bg-blue-50 rounded-md text-blue-600 flex-shrink-0">
                  <Phone className="w-6 h-6" strokeWidth={2} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                    Phone
                  </div>
                  <div className="text-base text-slate-900 font-medium">
                    <a
                      href={`tel:${county.courthouse?.phone || ""}`}
                      className="text-blue-600 hover:text-blue-700 transition-colors duration-150"
                    >
                      {getSafeFieldValue(county.courthouse?.phone, "N/A", "courthouse.phone")}
                    </a>
                  </div>
                </div>
              </div>

              {/* Office Hours */}
              <div className="flex items-start gap-4 p-4 bg-white rounded-lg">
                <div className="w-10 h-10 p-2 bg-blue-50 rounded-md text-blue-600 flex-shrink-0">
                  <Clock className="w-6 h-6" strokeWidth={2} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                    Office Hours
                  </div>
                  <div className="text-base text-slate-900 font-medium">
                    {getSafeFieldValue(county.courthouse?.hours, "N/A", "courthouse.hours")}
                  </div>
                </div>
              </div>

              {/* County Clerk */}
              <div className="flex items-start gap-4 p-4 bg-white rounded-lg">
                <div className="w-10 h-10 p-2 bg-blue-50 rounded-md text-blue-600 flex-shrink-0">
                  <Building2 className="w-6 h-6" strokeWidth={2} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                    County Clerk
                  </div>
                  <div className="text-base text-slate-900 font-medium">
                    {getSafeFieldValue(county.clerk?.name, `${county.name} County Clerk`, "clerk.name")}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Major Cities & Neighbors */}
          <div className="bg-white rounded-lg p-6 shadow-md" role="region" aria-label="Major cities and neighboring counties">
            <div className="mb-6 pb-4 border-b-2 border-slate-200">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">
                Major Cities & Neighbors
              </h3>
              <p className="text-sm text-slate-500 leading-snug">
                Explore municipalities and neighboring counties
              </p>
            </div>

            {/* Cities Grid */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {county.majorCities.slice(0, 6).map((city) => (
                <div key={city} className="inline-flex items-center gap-2 text-sm text-slate-900">
                  <MapPin className="w-4 h-4 text-blue-600 flex-shrink-0" strokeWidth={2} />
                  <span>{city}</span>
                </div>
              ))}
            </div>

            {/* Divider */}
            <div className="h-px bg-slate-200 mb-6" />

            {/* Neighboring Counties */}
            <div>
              <h3 className="text-base font-semibold text-slate-900 mb-4">
                Neighboring Counties
              </h3>
              <div className="flex flex-wrap gap-2">
                {neighbors.length > 0 ? (
                  neighbors.map((neighbor) => {
                    // Handle both string and object formats
                    const neighborName = typeof neighbor === 'string' ? neighbor : neighbor.name
                    const neighborSlug = typeof neighbor === 'string'
                      ? neighbor.toLowerCase().replace(/\s+/g, '-')
                      : neighbor.slug

                    return (
                      <CountyPillLink
                        key={neighborSlug}
                        name={neighborName}
                        slug={neighborSlug}
                        stateCode={county.stateCode.toLowerCase()}
                      />
                    )
                  })
                ) : (
                  <p className="text-sm text-slate-500">No neighboring counties data available.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
