import { Metadata } from "next"
import { generateSEO } from "@/lib/seo"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, MapPin, Phone } from "lucide-react"
import { getStateBySlug } from "@/lib/states-data"
import { notFound } from "next/navigation"
import { Breadcrumbs, generateStateBreadcrumbs } from "@/components/seo"

interface County {
  name: string
  slug: string
  population: string
  highlight?: boolean
}

interface StateCountiesPageProps {
  params: {
    slug: string
  }
}

// County data for each state (will be expanded)
const STATE_COUNTIES: Record<string, Record<string, County[]>> = {
  "florida": {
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
    ],
  },
  "texas": {
    "Major Texas Counties": [
      { name: "Harris", slug: "harris", population: "4.7M", highlight: true },
      { name: "Dallas", slug: "dallas", population: "2.6M", highlight: true },
      { name: "Tarrant", slug: "tarrant", population: "2.1M", highlight: true },
      { name: "Bexar", slug: "bexar", population: "2.0M", highlight: true },
      { name: "Travis", slug: "travis", population: "1.3M", highlight: true },
    ],
  },
  "georgia": {
    "Major Georgia Counties": [
      { name: "Fulton", slug: "fulton", population: "1.0M", highlight: true },
      { name: "Gwinnett", slug: "gwinnett", population: "936K", highlight: true },
      { name: "Cobb", slug: "cobb", population: "766K", highlight: true },
      { name: "DeKalb", slug: "dekalb", population: "764K", highlight: true },
      { name: "Chatham", slug: "chatham", population: "295K", highlight: true },
    ],
  },
  "alabama": {
    "Major Alabama Counties": [
      { name: "Jefferson", slug: "jefferson", population: "674K", highlight: true },
      { name: "Mobile", slug: "mobile", population: "414K", highlight: true },
      { name: "Madison", slug: "madison", population: "388K", highlight: true },
      { name: "Baldwin", slug: "baldwin", population: "231K", highlight: true },
      { name: "Shelby", slug: "shelby", population: "224K", highlight: true },
    ],
  },
  "north-carolina": {
    "Major North Carolina Counties": [
      { name: "Wake", slug: "wake", population: "1.1M", highlight: true },
      { name: "Mecklenburg", slug: "mecklenburg", population: "1.1M", highlight: true },
      { name: "Guilford", slug: "guilford", population: "541K", highlight: true },
      { name: "Forsyth", slug: "forsyth", population: "387K", highlight: true },
      { name: "Durham", slug: "durham", population: "330K", highlight: true },
    ],
  },
  "tennessee": {
    "Major Tennessee Counties": [
      { name: "Shelby", slug: "shelby", population: "929K", highlight: true },
      { name: "Davidson", slug: "davidson", population: "720K", highlight: true },
      { name: "Knox", slug: "knox", population: "492K", highlight: true },
      { name: "Hamilton", slug: "hamilton", population: "370K", highlight: true },
      { name: "Sumner", slug: "sumner", population: "201K", highlight: true },
    ],
  },
  "california": {
    "Major California Counties": [
      { name: "Los Angeles", slug: "los-angeles", population: "10.0M", highlight: true },
      { name: "San Diego", slug: "san-diego", population: "3.3M", highlight: true },
      { name: "Orange", slug: "orange", population: "3.2M", highlight: true },
      { name: "Riverside", slug: "riverside", population: "2.5M", highlight: true },
      { name: "San Bernardino", slug: "san-bernardino", population: "2.2M", highlight: true },
    ],
  },
  "colorado": {
    "Major Colorado Counties": [
      { name: "Denver", slug: "denver", population: "715K", highlight: true },
      { name: "El Paso", slug: "el-paso", population: "705K", highlight: true },
      { name: "Arapahoe", slug: "arapahoe", population: "650K", highlight: true },
      { name: "Jefferson", slug: "jefferson", population: "582K", highlight: true },
      { name: "Douglas", slug: "douglas", population: "493K", highlight: true },
    ],
  },
  "louisiana": {
    "Major Louisiana Parishes": [
      { name: "East Baton Rouge", slug: "east-baton-rouge", population: "446K", highlight: true },
      { name: "Jefferson", slug: "jefferson", population: "438K", highlight: true },
      { name: "Orleans", slug: "orleans", population: "391K", highlight: true },
      { name: "St. Tammany", slug: "st-tammany", population: "267K", highlight: true },
      { name: "Lafayette", slug: "lafayette", population: "247K", highlight: true },
    ],
  },
  "virginia": {
    "Major Virginia Counties": [
      { name: "Fairfax", slug: "fairfax", population: "1.1M", highlight: true },
      { name: "Virginia Beach", slug: "virginia-beach", population: "459K", highlight: true },
      { name: "Prince William", slug: "prince-william", population: "482K", highlight: true },
      { name: "Loudoun", slug: "loudoun", population: "426K", highlight: true },
      { name: "Chesterfield", slug: "chesterfield", population: "368K", highlight: true },
    ],
  },
  "south-carolina": {
    "Major South Carolina Counties": [
      { name: "Greenville", slug: "greenville", population: "530K", highlight: true },
      { name: "Richland", slug: "richland", population: "421K", highlight: true },
      { name: "Charleston", slug: "charleston", population: "413K", highlight: true },
      { name: "Spartanburg", slug: "spartanburg", population: "327K", highlight: true },
      { name: "Lexington", slug: "lexington", population: "301K", highlight: true },
    ],
  },
  "ohio": {
    "Major Ohio Counties": [
      { name: "Franklin", slug: "franklin", population: "1.3M", highlight: true },
      { name: "Cuyahoga", slug: "cuyahoga", population: "1.2M", highlight: true },
      { name: "Hamilton", slug: "hamilton", population: "836K", highlight: true },
      { name: "Summit", slug: "summit", population: "545K", highlight: true },
      { name: "Montgomery", slug: "montgomery", population: "540K", highlight: true },
    ],
  },
}

// Active counties with live pages
const activeCounties = new Set([
  'alachua', 'brevard', 'broward', 'clay', 'collier', 'duval', 'escambia', 'flagler',
  'gilchrist', 'hendry', 'highlands', 'hillsborough', 'jackson', 'lake', 'lee',
  'leon', 'manatee', 'marion', 'miami-dade', 'monroe', 'okaloosa', 'orange',
  'osceola', 'palm-beach', 'pasco', 'pinellas', 'polk', 'santa-rosa', 'sarasota',
  'seminole', 'st-johns', 'st-lucie', 'volusia', 'washington'
])

export async function generateStaticParams() {
  // Generate static params for all state slugs
  return Object.keys(STATE_COUNTIES).map((slug) => ({
    slug,
  }))
}

export async function generateMetadata({ params }: StateCountiesPageProps) {
  const { slug } = await Promise.resolve(params)
  const state = getStateBySlug(slug)

  if (!state) {
    return {
      title: "State Not Found",
    }
  }

  // Louisiana uses "parishes" instead of "counties"
  const isLouisiana = state.name === 'Louisiana'
  const countyTerm = isLouisiana ? 'Parish' : 'County'
  const countiesTerm = isLouisiana ? 'Parishes' : 'Counties'

  return {
    title: `${state.name} ${countiesTerm} - Surplus Funds Recovery by ${countyTerm}`,
    description: `Surplus funds recovery services across all ${state.countiesCount} ${state.name} ${countiesTerm.toLowerCase()}. Find ${countyTerm.toLowerCase()}-specific procedures, deadlines, and local expertise for tax deed and foreclosure surplus recovery.`,
  }
}

export default async function StateCountiesPage({ params }: StateCountiesPageProps) {
  const { slug } = await Promise.resolve(params)
  const state = getStateBySlug(slug)

  if (!state) {
    notFound()
  }

  // Louisiana uses "parishes" instead of "counties"
  const isLouisiana = state.name === 'Louisiana'
  const countyTerm = isLouisiana ? 'Parish' : 'County'
  const countiesTerm = isLouisiana ? 'Parishes' : 'Counties'
  const countiesTermLower = isLouisiana ? 'parishes' : 'counties'

  // Get county data for this state, or show placeholder if not yet implemented
  const stateCounties = STATE_COUNTIES[slug] || {}

  // Flatten counties for highlighted section
  const allCounties = Object.values(stateCounties).flat()
  const highlightedCounties = allCounties.filter((county: County) =>
    'highlight' in county && county.highlight
  )

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumbs Navigation */}
      <div className="bg-white border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Breadcrumbs items={generateStateBreadcrumbs(state.name, state.slug, `${countiesTerm} List`)} />
        </div>
      </div>

      {/* Hero Section */}
      <section className={`relative bg-gradient-to-br ${state.color} py-16 sm:py-24`}>
        {/* Dark overlay for better text contrast */}
        <div className="absolute inset-0 bg-black/40 pointer-events-none" aria-hidden="true"></div>

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl text-shadow-lg">
              {state.name} {countiesTerm} Surplus Recovery
            </h1>
            <p className="mt-6 text-lg leading-8 text-white/90 text-shadow-md">
              Expert surplus funds recovery services across all {state.countiesCount} {state.name} {countiesTermLower}.
              Local expertise, {countyTerm.toLowerCase()}-specific procedures, and proven results.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-12 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900">{state.countiesCount}</div>
              <div className="text-sm text-gray-600">{state.name} {countiesTerm} Served</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900">$50M+</div>
              <div className="text-sm text-gray-600">Total Surplus Available</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900">91%</div>
              <div className="text-sm text-gray-600">Success Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900">60-90</div>
              <div className="text-sm text-gray-600">Days Average Recovery</div>
            </div>
          </div>
        </div>
      </section>

      {/* Major Counties Spotlight */}
      {highlightedCounties.length > 0 && (
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Major {state.name} {countiesTerm} - High Volume Recovery
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                These {countiesTermLower} have the highest surplus fund activity and largest recovery amounts.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {highlightedCounties.map((county) => (
                <div key={county.slug} className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-150 ease-out">
                  <div className="flex items-center mb-4">
                    <MapPin className="h-5 w-5 text-blue-600 mr-2" />
                    <h3 className="text-lg font-semibold text-gray-900">{county.name} {countyTerm}</h3>
                  </div>

                  <div className="mb-4">
                    <span className="text-sm text-gray-500">Population: {county.population}</span>
                  </div>

                  <p className="text-gray-600 mb-4 text-sm">
                    Specialized surplus recovery services with local expertise in {county.name} {countyTerm} procedures and requirements.
                  </p>

                  {activeCounties.has(county.slug) ? (
                    <Button asChild className="w-full">
                      <Link href={`/states/${slug}/counties/${county.slug}`}>
                        View {countyTerm} Guide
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
      )}

      {/* All Counties by Region */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              All {state.name} {countiesTerm}
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Comprehensive surplus recovery services across every {state.name} {countyTerm.toLowerCase()}.
            </p>
          </div>

          <div className="space-y-12">
            {Object.entries(stateCounties).map(([region, regionCounties]) => (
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
                        href={`/states/${slug}/counties/${county.slug}`}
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
              Why {countyTerm}-Specific Expertise Matters
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Each {state.name} {countyTerm.toLowerCase()} has unique procedures, deadlines, and requirements for surplus fund recovery.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="text-center">
              <div className="bg-blue-100 rounded-lg p-6 mb-4">
                <h3 className="text-lg font-semibold text-blue-900 mb-2">Different Deadlines</h3>
                <p className="text-blue-800 text-sm">
                  {countiesTerm} have varying deadlines from 120 days to 4 years. Missing your specific {countyTerm.toLowerCase()} deadline means permanent loss.
                </p>
              </div>
            </div>

            <div className="text-center">
              <div className="bg-green-100 rounded-lg p-6 mb-4">
                <h3 className="text-lg font-semibold text-green-900 mb-2">Unique Procedures</h3>
                <p className="text-green-800 text-sm">
                  Filing requirements, forms, and processes differ significantly between {countiesTermLower}. Local knowledge is essential.
                </p>
              </div>
            </div>

            <div className="text-center">
              <div className="bg-purple-100 rounded-lg p-6 mb-4">
                <h3 className="text-lg font-semibold text-purple-900 mb-2">Local Relationships</h3>
                <p className="text-purple-800 text-sm">
                  Established relationships with {countyTerm.toLowerCase()} clerks and court personnel expedite processing and reduce errors.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`relative bg-gradient-to-br ${state.color} py-16`}>
        <div className="absolute inset-0 bg-black/40 pointer-events-none" aria-hidden="true"></div>

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-white mb-6">
              More {countyTerm}-Specific Pages Are On The Way!
            </h2>
            <p className="text-white/90 mb-8">
              We&apos;ve launched detailed guides for select {state.name} {countiesTermLower} and are continuously expanding
              with more {countyTerm.toLowerCase()}-specific procedures, deadlines, courthouse information, and local success stories.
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
                  Call for {countyTerm} Information
                </Link>
              </Button>
            </div>

            <p className="mt-6 text-sm text-white/80">
              Don&apos;t wait for our {countyTerm.toLowerCase()} pages - if you think you have surplus funds, contact us today!
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
