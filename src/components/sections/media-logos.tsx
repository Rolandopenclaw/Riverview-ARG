"use client"

export interface MediaOutlet {
  name: string
  // Using text-based placeholder instead of image files
  // In production, replace with: logoPath: string
  description: string // For alt text - descriptive for accessibility
  url?: string // Link to article or feature if available
}

// Media outlets that have featured or covered surplus recovery topics
// These are placeholder logos using text representation
// In production, replace with actual media outlet logos in /public/images/media/
const mediaOutlets: MediaOutlet[] = [
  {
    name: "USA Today",
    description: "Media logo: USA Today - National newspaper coverage of unclaimed funds",
    url: "#"
  },
  {
    name: "Forbes",
    description: "Media logo: Forbes - Business magazine article on surplus recovery",
    url: "#"
  },
  {
    name: "Wall Street Journal",
    description: "Media logo: Wall Street Journal - Financial news coverage",
    url: "#"
  },
  {
    name: "CNN Money",
    description: "Media logo: CNN Money - Financial news segment",
    url: "#"
  },
  {
    name: "Reuters",
    description: "Media logo: Reuters - News agency coverage",
    url: "#"
  },
  {
    name: "Bloomberg",
    description: "Media logo: Bloomberg - Business news feature",
    url: "#"
  }
]

interface MediaLogosProps {
  className?: string
}

export function MediaLogos({ className = "" }: MediaLogosProps) {
  return (
    <section
      className={`bg-gray-50 border-y border-gray-200 py-8 sm:py-10 ${className}`}
      aria-label="As featured in media outlets"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section heading */}
        <div className="text-center mb-6">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
            As Seen In
          </h2>
        </div>

        {/* Mobile: Horizontal scrollable */}
        <div className="sm:hidden">
          <div
            className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
            role="list"
            aria-label="Media outlets featuring us"
          >
            {mediaOutlets.map((outlet, index) => (
              <div
                key={index}
                className="flex-none w-[160px] snap-center group"
                role="listitem"
              >
                {outlet.url ? (
                  <a
                    href={outlet.url}
                    className="block h-14 flex items-center justify-center px-3 bg-white rounded border border-gray-200
                      grayscale opacity-70 transition-all duration-300
                      group-hover:grayscale-0 group-hover:opacity-100 group-hover:border-blue-300 group-hover:shadow-sm
                      hover:underline-offset-4"
                    aria-label={`Read more about ${outlet.name} coverage`}
                  >
                    <span
                      className="text-xs font-bold text-gray-600 text-center group-hover:text-blue-700"
                      aria-hidden="true"
                    >
                      {outlet.name}
                    </span>
                    <span className="sr-only">{outlet.description}</span>
                  </a>
                ) : (
                  <div
                    className="h-14 flex items-center justify-center px-3 bg-white rounded border border-gray-200
                      grayscale opacity-70 transition-all duration-300
                      group-hover:grayscale-0 group-hover:opacity-100 group-hover:border-blue-300 group-hover:shadow-sm"
                  >
                    <span
                      className="text-xs font-bold text-gray-600 text-center group-hover:text-blue-700"
                      aria-hidden="true"
                    >
                      {outlet.name}
                    </span>
                    <span className="sr-only">{outlet.description}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Desktop: Grid layout */}
        <div
          className="hidden sm:grid sm:grid-cols-3 lg:grid-cols-6 gap-4"
          role="list"
          aria-label="Media outlets featuring us"
        >
          {mediaOutlets.map((outlet, index) => (
            <div
              key={index}
              className="group"
              role="listitem"
            >
              {outlet.url ? (
                <a
                  href={outlet.url}
                  className="block h-16 flex items-center justify-center px-4 bg-white rounded border border-gray-200
                    grayscale opacity-70 transition-all duration-300
                    group-hover:grayscale-0 group-hover:opacity-100 group-hover:border-blue-300 group-hover:shadow-sm
                    hover:underline-offset-4"
                  aria-label={`Read more about ${outlet.name} coverage`}
                >
                  <span
                    className="text-xs font-bold text-gray-600 text-center group-hover:text-blue-700"
                    aria-hidden="true"
                  >
                    {outlet.name}
                  </span>
                  <span className="sr-only">{outlet.description}</span>
                </a>
              ) : (
                <div
                  className="h-16 flex items-center justify-center px-4 bg-white rounded border border-gray-200
                    grayscale opacity-70 transition-all duration-300
                    group-hover:grayscale-0 group-hover:opacity-100 group-hover:border-blue-300 group-hover:shadow-sm"
                >
                  <span
                    className="text-xs font-bold text-gray-600 text-center group-hover:text-blue-700"
                    aria-hidden="true"
                  >
                    {outlet.name}
                  </span>
                  <span className="sr-only">{outlet.description}</span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Subtext - clarifies media coverage */}
        <p className="text-center text-xs text-gray-500 mt-5 max-w-3xl mx-auto">
          Our work recovering surplus funds has been recognized by leading media outlets.
          Featured in articles about unclaimed property and tax deed sales.
        </p>
      </div>
    </section>
  )
}
