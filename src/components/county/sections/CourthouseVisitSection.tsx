import { CourthouseImage, GoogleMapsEmbed } from "@/components/county"
import { CountyData } from "@/lib/counties-data"

interface CourthouseVisitSectionProps {
  county: CountyData
}

export function CourthouseVisitSection({ county }: CourthouseVisitSectionProps) {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <header className="text-center mb-12 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Visit {county.name} Courthouse
          </h2>
          <p className="text-lg text-slate-500 leading-relaxed">
            View courthouse and get interactive directions to {county.name} Clerk of Courts
          </p>
        </header>

        {/* Split Layout: Image + Map */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Left: Courthouse Image */}
          <div className="order-2 md:order-1">
            <CourthouseImage
              county={county}
              src={county.courthouse.imageUrl}
            />
          </div>

          {/* Right: Google Maps Embed */}
          <div className="order-1 md:order-2">
            <GoogleMapsEmbed county={county} />
          </div>
        </div>
      </div>
    </section>
  )
}
