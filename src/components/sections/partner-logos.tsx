"use client"

export interface PartnerLogo {
  name: string
  // Using text-based placeholder instead of image files
  // In production, replace with: logoPath: string
  description: string // For alt text - descriptive for accessibility
  website?: string
}

// Partner organizations and companies we work with
// These are placeholder logos using text representation
// In production, replace with actual logo images in /public/images/partners/
const partnerLogos: PartnerLogo[] = [
  {
    name: "County Clerks Association",
    description: "Partner logo: County Clerks Association - Professional organization for county clerks"
  },
  {
    name: "National Tax Sale Association",
    description: "Partner logo: National Tax Sale Association - Industry trade organization"
  },
  {
    name: "Property Law Institute",
    description: "Partner logo: Property Law Institute - Legal research and education organization"
  },
  {
    name: "Foreclosure Prevention Network",
    description: "Partner logo: Foreclosure Prevention Network - Nonprofit advocacy organization"
  },
  {
    name: "Real Estate Recovery Alliance",
    description: "Partner logo: Real Estate Recovery Alliance - Professional association"
  },
  {
    name: "State Treasurers Coalition",
    description: "Partner logo: State Treasurers Coalition - Government finance organization"
  }
]

interface PartnerLogosProps {
  className?: string
}

export function PartnerLogos({ className = "" }: PartnerLogosProps) {
  return (
    <section
      className={`bg-white border-y border-gray-200 py-10 sm:py-12 ${className}`}
      aria-label="Trusted partner organizations"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section heading */}
        <div className="text-center mb-8">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
            Trusted by Industry Leaders
          </h2>
        </div>

        {/* Mobile: Horizontal scrollable */}
        <div className="sm:hidden">
          <div
            className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
            role="list"
            aria-label="Our partner organizations"
          >
            {partnerLogos.map((partner, index) => (
              <div
                key={index}
                className="flex-none w-[200px] snap-center group"
                role="listitem"
              >
                <div
                  className="h-16 flex items-center justify-center px-4 bg-gray-50 rounded-lg border border-gray-200
                    grayscale opacity-60 transition-all duration-300
                    group-hover:grayscale-0 group-hover:opacity-100 group-hover:border-blue-300 group-hover:shadow-md"
                >
                  {/* Text-based placeholder logo */}
                  <span
                    className="text-sm font-semibold text-gray-700 text-center group-hover:text-blue-700"
                    aria-hidden="true"
                  >
                    {partner.name}
                  </span>
                  {/* Invisible span for screen readers with full description */}
                  <span className="sr-only">{partner.description}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop: Grid layout */}
        <div
          className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6"
          role="list"
          aria-label="Our partner organizations"
        >
          {partnerLogos.map((partner, index) => (
            <div
              key={index}
              className="group"
              role="listitem"
            >
              <div
                className="h-20 flex items-center justify-center px-4 bg-gray-50 rounded-lg border border-gray-200
                  grayscale opacity-60 transition-all duration-300
                  group-hover:grayscale-0 group-hover:opacity-100 group-hover:border-blue-300 group-hover:shadow-md"
              >
                {/* Text-based placeholder logo */}
                <div className="text-center">
                  <span
                    className="text-xs font-semibold text-gray-700 group-hover:text-blue-700 block"
                    aria-hidden="true"
                  >
                    {partner.name}
                  </span>
                  {/* Invisible span for screen readers with full description */}
                  <span className="sr-only">{partner.description}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Subtext - clarifies these are partners, not endorsements */}
        <p className="text-center text-xs text-gray-500 mt-6 max-w-3xl mx-auto">
          We work with various organizations across the country to help recover surplus funds.
          Partner logos shown for reference.
        </p>
      </div>
    </section>
  )
}
