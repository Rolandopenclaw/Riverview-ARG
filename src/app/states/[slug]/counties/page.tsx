import { Metadata } from "next"
import { getStateBySlug, statesData } from "@/lib/states-data"
import { getCountiesByState, CountyData } from "@/lib/counties-data"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ArrowRight, MapPin, Phone, FileText, CheckCircle2 } from "lucide-react"
import Link from "next/link"
import { Breadcrumbs, generateStateBreadcrumbs } from "@/components/seo"

interface StateCountiesPageProps {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  return statesData.map((state) => ({
    slug: state.slug,
  }))
}

export async function generateMetadata({ params }: StateCountiesPageProps): Promise<Metadata> {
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
    title: `${state.name} ${countiesTerm} | Surplus Funds Recovery by ${countyTerm}`,
    description: `Browse all ${state.countiesCount} ${state.name.toLowerCase()} ${countiesTerm.toLowerCase()} where we provide surplus funds recovery services. Find your ${countyTerm.toLowerCase()} and learn about claiming your excess funds from tax deed or foreclosure sales.`,
    keywords: `${state.name.toLowerCase()} ${countiesTerm.toLowerCase()}, surplus funds recovery ${state.name.toLowerCase()}, tax deed surplus, foreclosure surplus, ${state.abbreviation.toLowerCase()} ${countiesTerm.toLowerCase()}`,
    openGraph: {
      title: `${state.name} ${countiesTerm} - Surplus Funds Recovery`,
      description: `Expert surplus recovery services across all ${state.countiesCount} ${state.name.toLowerCase()} ${countiesTerm.toLowerCase()}`,
      type: 'website',
    },
  }
}

export default async function StateCountiesPage({ params }: StateCountiesPageProps) {
  const { slug } = await Promise.resolve(params)
  const state = getStateBySlug(slug)

  if (!state) {
    notFound()
  }

  // Get all counties for this state
  const counties = getCountiesByState(state.abbreviation) || []

  // Louisiana uses "parishes" instead of "counties"
  const isLouisiana = state.name === 'Louisiana'
  const countyTerm = isLouisiana ? 'Parish' : 'County'
  const countiesTerm = isLouisiana ? 'Parishes' : 'Counties'

  const breadcrumbs = generateStateBreadcrumbs(state.name, state.slug, `${countiesTerm} Listing`)

  return (
    <>
      <Breadcrumbs breadcrumbs={breadcrumbs} />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              {state.name} {countiesTerm}
            </h1>
            <p className="mt-6 text-lg leading-8 text-blue-100">
              Browse all {state.countiesCount} {state.name.toLowerCase()} {countiesTerm.toLowerCase()} where we provide
              expert surplus funds recovery services. Find your {countyTerm.toLowerCase()} below to learn about
              claiming your excess funds from tax deed or foreclosure sales.
            </p>
          </div>
        </div>
      </section>

      {/* Counties Grid */}
      <section className="py-16 sm:py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              All {state.name} {countiesTerm}
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Click on a {countyTerm.toLowerCase()} to view detailed information about surplus recovery services in that area
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {counties.map((county) => {
              const countySlug = county.slug
              return (
                <Link
                  key={county.id}
                  href={`/states/${state.slug}/counties/${countySlug}`}
                  className="bg-white rounded-lg p-6 border border-gray-200 hover:border-blue-500 hover:shadow-lg transition-all group"
                >
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-blue-600 flex-shrink-0 mt-1" />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                        {county.name} {countyTerm}
                      </h3>
                      {county.majorCities && county.majorCities.length > 0 && (
                        <p className="mt-1 text-sm text-gray-600 line-clamp-1">
                          {county.majorCities[0]}
                          {county.majorCities.length > 1 && ` +${county.majorCities.length - 1} more`}
                        </p>
                      )}
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>

          {/* No counties found message */}
          {counties.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">
                No {countiesTerm.toLowerCase()} data available yet. We're working hard to add coverage for more areas.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-8">
              Need Help Claiming Your Surplus Funds?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Our team specializes in recovering surplus funds from tax deed and foreclosure sales across {state.name}.
              We handle the complex paperwork and navigate the legal requirements so you don't have to.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/contact">
                  <Phone className="mr-2 h-5 w-5" />
                  Contact Us Today
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/how-it-works">
                  <FileText className="mr-2 h-5 w-5" />
                  Learn How It Works
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 sm:py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-12">
              Why Choose Riverview for {state.name} Recovery?
            </h2>
            <div className="space-y-6">
              {[
                {
                  icon: CheckCircle2,
                  title: "Local Expertise",
                  description: `We understand the unique procedures and requirements for each ${countyTerm.toLowerCase()} in ${state.name}.`
                },
                {
                  icon: CheckCircle2,
                  title: "No Upfront Fees",
                  description: "We work on contingency - you don't pay unless we successfully recover your funds."
                },
                {
                  icon: CheckCircle2,
                  title: "Fast Processing",
                  description: `Our streamlined process helps you claim your surplus funds quickly, meeting ${state.name}'s strict deadlines.`
                },
                {
                  icon: CheckCircle2,
                  title: "Comprehensive Service",
                  description: "From tax deed sales to foreclosure surplus, we handle all types of excess fund recovery."
                }
              ].map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <item.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{item.title}</h3>
                    <p className="mt-1 text-gray-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
