import { Metadata } from "next"
import { generateSEO } from "@/lib/seo"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, MapPin, Phone } from "lucide-react"

interface County {
  name: string
  slug: string
  population: string
  highlight?: boolean
}

export const metadata: Metadata = generateSEO({
  title: "Florida Counties - Surplus Funds Recovery by County",
  description: "Surplus funds recovery services across all 67 Florida counties. Find county-specific procedures, deadlines, and local expertise for tax deed and foreclosure surplus recovery.",
  path: "/counties",
  keywords: [
    "florida counties surplus funds",
    "county specific surplus recovery",
    "florida county surplus procedures",
    "local surplus recovery",
    "county surplus deadlines"
  ]
})

// Active counties with live pages
const activeCounties = new Set([
  'alachua', 'brevard', 'broward', 'clay', 'collier', 'duval', 'escambia', 'flagler', 
  'gilchrist', 'hendry', 'highlands', 'hillsborough', 'jackson', 'lake', 'lee', 
  'leon', 'manatee', 'marion', 'miami-dade', 'monroe', 'okaloosa', 'orange', 
  'osceola', 'palm-beach', 'pasco', 'pinellas', 'polk', 'santa-rosa', 'sarasota', 
  'seminole', 'st-johns', 'st-lucie', 'volusia', 'washington'
])

// County data organized by regions
const counties = {
  "Southeast Florida": [
    { name: "Miami-Dade", slug: "miami-dade", population: "2.7M", highlight: true },
    { name: "Broward", slug: "broward", population: "1.9M", highlight: true },
    { name: "Palm Beach", slug: "palm-beach", population: "1.5M", highlight: true },
    { name: "Monroe", slug: "monroe", population: "73K" },
  ],
  "Central Florida": [
    { name: "Orange", slug: "orange", population: "1.4M", highlight: true },
    { name: "Seminole", slug: "seminole", population: "471K" },
    { name: "Osceola", slug: "osceola", population: "375K" },
    { name: "Lake", slug: "lake", population: "383K" },
    { name: "Polk", slug: "polk", population: "725K" },
  ],
  "Tampa Bay Area": [
    { name: "Hillsborough", slug: "hillsborough", population: "1.5M", highlight: true },
    { name: "Pinellas", slug: "pinellas", population: "959K", highlight: true },
    { name: "Pasco", slug: "pasco", population: "553K" },
    { name: "Hernando", slug: "hernando", population: "194K" },
    { name: "Manatee", slug: "manatee", population: "399K" },
    { name: "Sarasota", slug: "sarasota", population: "434K" },
  ],
  "Southwest Florida": [
    { name: "Lee", slug: "lee", population: "760K" },
    { name: "Collier", slug: "collier", population: "384K" },
    { name: "Charlotte", slug: "charlotte", population: "188K" },
    { name: "Hendry", slug: "hendry", population: "41K" },
  ],
  "Northeast Florida": [
    { name: "Duval", slug: "duval", population: "995K", highlight: true },
    { name: "St. Johns", slug: "st-johns", population: "273K" },
    { name: "Clay", slug: "clay", population: "218K" },
    { name: "Nassau", slug: "nassau", population: "92K" },
    { name: "Flagler", slug: "flagler", population: "115K" },
    { name: "Alachua", slug: "alachua", population: "279K" },
  ],
  "North Central Florida": [
    { name: "Brevard", slug: "brevard", population: "606K" },
    { name: "Volusia", slug: "volusia", population: "553K" },
    { name: "Marion", slug: "marion", population: "375K" },
    { name: "Citrus", slug: "citrus", population: "153K" },
    { name: "Levy", slug: "levy", population: "42K" },
    { name: "Gilchrist", slug: "gilchrist", population: "17K" },
  ],
  "Northwest Florida": [
    { name: "Escambia", slug: "escambia", population: "321K" },
    { name: "Santa Rosa", slug: "santa-rosa", population: "188K" },
    { name: "Okaloosa", slug: "okaloosa", population: "207K" },
    { name: "Walton", slug: "walton", population: "75K" },
    { name: "Bay", slug: "bay", population: "175K" },
    { name: "Leon", slug: "leon", population: "293K" },
  ],
  "Other Counties": [
    { name: "Indian River", slug: "indian-river", population: "159K" },
    { name: "St. Lucie", slug: "st-lucie", population: "329K" },
    { name: "Martin", slug: "martin", population: "159K" },
    { name: "Okeechobee", slug: "okeechobee", population: "41K" },
    { name: "Highlands", slug: "highlands", population: "106K" },
    { name: "Hardee", slug: "hardee", population: "27K" },
    { name: "DeSoto", slug: "desoto", population: "38K" },
    { name: "Glades", slug: "glades", population: "13K" },
    { name: "Sumter", slug: "sumter", population: "129K" },
    { name: "Hernando", slug: "hernando", population: "194K" },
    { name: "Jefferson", slug: "jefferson", population: "14K" },
    { name: "Madison", slug: "madison", population: "19K" },
    { name: "Taylor", slug: "taylor", population: "22K" },
    { name: "Lafayette", slug: "lafayette", population: "8K" },
    { name: "Suwannee", slug: "suwannee", population: "44K" },
    { name: "Hamilton", slug: "hamilton", population: "14K" },
    { name: "Columbia", slug: "columbia", population: "69K" },
    { name: "Baker", slug: "baker", population: "28K" },
    { name: "Union", slug: "union", population: "15K" },
    { name: "Bradford", slug: "bradford", population: "27K" },
    { name: "Putnam", slug: "putnam", population: "73K" },
    { name: "Jackson", slug: "jackson", population: "47K" },
    { name: "Washington", slug: "washington", population: "25K" },
    { name: "Holmes", slug: "holmes", population: "19K" },
    { name: "Calhoun", slug: "calhoun", population: "14K" },
    { name: "Gulf", slug: "gulf", population: "15K" },
    { name: "Liberty", slug: "liberty", population: "8K" },
    { name: "Franklin", slug: "franklin", population: "12K" },
    { name: "Wakulla", slug: "wakulla", population: "33K" },
    { name: "Gadsden", slug: "gadsden", population: "45K" },
    { name: "Dixie", slug: "dixie", population: "16K" },
  ]
}

export default function FloridaCountiesPage() {
  const highlightedCounties = Object.values(counties).flat().filter((county: County) => 'highlight' in county && county.highlight)

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Florida Counties Surplus Recovery
            </h1>
            <p className="mt-6 text-lg leading-8 text-blue-100">
              Expert surplus funds recovery services across all 67 Florida counties. 
              Local expertise, county-specific procedures, and proven results.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-12 bg-blue-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-900">67</div>
              <div className="text-sm text-gray-600">Florida Counties Served</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-900">$50M+</div>
              <div className="text-sm text-gray-600">Total Surplus Available</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-900">91%</div>
              <div className="text-sm text-gray-600">Success Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-900">60-90</div>
              <div className="text-sm text-gray-600">Days Average Recovery</div>
            </div>
          </div>
        </div>
      </section>

      {/* Major Counties Spotlight */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Major Counties - High Volume Recovery
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              These counties have the highest surplus fund activity and largest recovery amounts.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {highlightedCounties.map((county) => (
              <div key={county.slug} className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-150 ease-out">
                <div className="flex items-center mb-4">
                  <MapPin className="h-5 w-5 text-blue-600 mr-2" />
                  <h3 className="text-lg font-semibold text-gray-900">{county.name} County</h3>
                </div>
                
                <div className="mb-4">
                  <span className="text-sm text-gray-500">Population: {county.population}</span>
                </div>

                <p className="text-gray-600 mb-4 text-sm">
                  Specialized surplus recovery services with local expertise in {county.name} County procedures and requirements.
                </p>
                
                {activeCounties.has(county.slug) ? (
                  <Button asChild className="w-full">
                    <Link href={`/counties/${county.slug}`}>
                      View County Guide
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                ) : (
                  <Button 
                    className="w-full"
                    variant="outline"
                    disabled
                  >
                    Coming Soon
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Counties by Region */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              All Florida Counties
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Comprehensive surplus recovery services across every Florida county.
            </p>
          </div>

          <div className="space-y-12">
            {Object.entries(counties).map(([region, regionCounties]) => (
              <div key={region}>
                <h3 className="text-xl font-bold text-gray-900 mb-6">{region}</h3>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                  {regionCounties.map((county) => {
                    const isActive = activeCounties.has(county.slug)
                    const CardContent = () => (
                      <>
                        <div className="text-sm font-medium text-gray-900">{county.name}</div>
                        <div className="text-xs text-gray-500">{county.population}</div>
                        {'highlight' in county && county.highlight && (
                          <div className="mt-2">
                            <span className="inline-flex items-center rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-800">
                              High Volume
                            </span>
                          </div>
                        )}
                        {isActive && (
                          <div className="mt-2">
                            <span className="inline-flex items-center rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-800">
                              Guide Available
                            </span>
                          </div>
                        )}
                      </>
                    )

                    return isActive ? (
                      <Link
                        key={county.slug}
                        href={`/counties/${county.slug}`}
                        className="bg-white p-4 rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all cursor-pointer"
                      >
                        <CardContent />
                      </Link>
                    ) : (
                      <div 
                        key={county.slug} 
                        className="bg-white p-4 rounded-lg border border-gray-200 opacity-75"
                      >
                        <CardContent />
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* County-Specific Information */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Why County-Specific Expertise Matters
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Each Florida county has unique procedures, deadlines, and requirements for surplus fund recovery.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="text-center">
              <div className="bg-blue-100 rounded-lg p-6 mb-4">
                <h3 className="text-lg font-semibold text-blue-900 mb-2">Different Deadlines</h3>
                <p className="text-blue-800 text-sm">
                  Counties have varying deadlines from 120 days to 4 years. Missing your specific county deadline means permanent loss.
                </p>
              </div>
            </div>

            <div className="text-center">
              <div className="bg-green-100 rounded-lg p-6 mb-4">
                <h3 className="text-lg font-semibold text-green-900 mb-2">Unique Procedures</h3>
                <p className="text-green-800 text-sm">
                  Filing requirements, forms, and processes differ significantly between counties. Local knowledge is essential.
                </p>
              </div>
            </div>

            <div className="text-center">
              <div className="bg-purple-100 rounded-lg p-6 mb-4">
                <h3 className="text-lg font-semibold text-purple-900 mb-2">Local Relationships</h3>
                <p className="text-purple-800 text-sm">
                  Established relationships with county clerks and court personnel expedite processing and reduce errors.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* More County Pages Coming */}
      <section className="py-16 bg-blue-900">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-white mb-6">
              More County-Specific Pages Are On The Way!
            </h2>
            <p className="text-blue-100 mb-8">
              We&apos;ve launched detailed guides for 24 Florida counties and are continuously expanding 
              with more county-specific procedures, deadlines, courthouse information, and local success stories.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="cta" asChild>
                <Link href="/eligibility-checker">
                  Check Your Eligibility Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="phone" asChild>
                <Link href="tel:+1-813-444-4241">
                  <Phone className="mr-2 h-4 w-4" />
                  Call for County Information
                </Link>
              </Button>
            </div>

            <p className="mt-6 text-sm text-blue-200">
              Don&apos;t wait for our county pages - if you think you have surplus funds, contact us today!
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}