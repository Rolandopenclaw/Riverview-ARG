import { getStateBySlug, statesData, getNearbyStates } from "@/lib/states-data"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ArrowRight, MapPin, Users, Clock, FileText, CheckCircle2 } from "lucide-react"
import Link from "next/link"
import { Breadcrumbs, generateStateBreadcrumbs } from "@/components/seo"
import { NearbyStates } from "@/components/states/nearby-states"

interface StatePageProps {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  return statesData.map((state) => ({
    slug: state.slug,
  }))
}

export async function generateMetadata({ params }: StatePageProps) {
  const state = getStateBySlug(params.slug)

  if (!state) {
    return {
      title: "State Not Found",
    }
  }

  return {
    title: `${state.name} Surplus Funds Recovery | Riverview Assets Recovery`,
    description: state.description,
  }
}

export default function StatePage({ params }: StatePageProps) {
  const state = getStateBySlug(params.slug)

  if (!state) {
    notFound()
  }

  // Louisiana uses "parishes" instead of "counties"
  const isLouisiana = state.name === 'Louisiana'
  const countyTerm = isLouisiana ? 'Parish' : 'County'
  const countiesTerm = isLouisiana ? 'Parishes' : 'Counties'
  const countiesTermLower = isLouisiana ? 'parishes' : 'counties'

  return (
    <div className="min-h-screen">
      {/* Breadcrumbs Navigation */}
      <div className="bg-white border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Breadcrumbs items={generateStateBreadcrumbs(state.name, state.slug)} />
        </div>
      </div>

      {/* Hero Section */}
      <section className={`relative bg-gradient-to-br ${state.color} py-16 sm:py-24`}>
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Link href="/" className="inline-block text-white/80 hover:text-white text-sm mb-6">
              ← Back to all states
            </Link>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {state.name} Surplus Funds Recovery
            </h1>
            <p className="mt-6 text-lg leading-8 text-white/90">
              Professional surplus funds recovery services across all {state.countiesCount} {state.name} {countiesTermLower}.
              We help property owners recover what&apos;s rightfully theirs.
            </p>
            <div className="mt-8 flex items-center justify-center gap-x-4 flex-wrap">
              <Button size="lg" variant="cta" asChild>
                <Link href="/eligibility-checker">
                  Check Eligibility Free
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="phone" asChild>
                <Link href="tel:+1-813-444-4241">
                  <MapPin className="mr-2 h-4 w-4" />
                  Call (813) 444-4241
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* State Stats */}
      <section className="bg-white border-b border-gray-200 py-8">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <div className="flex items-center justify-center gap-3">
              <Users className="h-6 w-6 text-blue-600" />
              <div>
                <p className="text-2xl font-bold text-gray-900">{state.population}</p>
                <p className="text-sm text-gray-600">Population</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3">
              <MapPin className="h-6 w-6 text-blue-600" />
              <div>
                <p className="text-2xl font-bold text-gray-900">{state.countiesCount}</p>
                <p className="text-sm text-gray-600">{countiesTerm} Served</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3">
              <Clock className="h-6 w-6 text-blue-600" />
              <div>
                <p className="text-lg font-bold text-gray-900">{state.deadline}</p>
                <p className="text-sm text-gray-600">Claim Deadline</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Surplus Recovery in {state.name}
            </h2>
            <div className="mt-6 prose prose-lg max-w-none text-gray-600">
              <p>
                {state.description} Our team understands the unique procedures and deadlines
                in {state.name} and can help you navigate the complex recovery process.
              </p>
              <p>
                When a property is sold at a tax deed sale or foreclosure auction for more than
                what was owed in taxes, liens, or mortgage debt, the excess money becomes surplus funds.
                In {state.name}, former property owners have a legal right to claim these funds,
                but the process is complex and time-sensitive.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Top Counties Section */}
      <section className="py-16 sm:py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-8">
              Top {state.name} {countiesTerm} We Serve
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {state.topCounties.map((county) => (
                <div
                  key={county}
                  className="bg-white rounded-lg p-4 border border-gray-200 hover:border-blue-500 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-blue-600 flex-shrink-0" />
                    <span className="font-semibold text-gray-900">{county} {countyTerm}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Nearby States Section */}
      <NearbyStates states={getNearbyStates(state.id)} />

      {/* Why Choose Us */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-12">
              Why Choose Riverview for {state.name} Recovery?
            </h2>
            <div className="space-y-6">
              {[
                {
                  icon: CheckCircle2,
                  title: "Local Expertise",
                  description: `We understand ${state.name}'s specific surplus recovery laws and procedures.`
                },
                {
                  icon: FileText,
                  title: "Complete Documentation",
                  description: "We handle all paperwork, court filings, and document retrieval for you."
                },
                {
                  icon: Users,
                  title: "No Upfront Fees",
                  description: "We only get paid when you get paid. Our fees are contingency-based."
                },
                {
                  icon: Clock,
                  title: "Fast Processing",
                  description: `We work quickly to meet ${state.name}'s strict deadlines and maximize your recovery.`
                }
              ].map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                      <item.icon className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-900 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to Recover Your {state.name} Surplus Funds?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-blue-100">
              Don&apos;t let your money sit unclaimed. Our free eligibility check takes just 2 minutes
              and could reveal thousands of dollars you&apos;re owed in {state.name}.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Button size="lg" variant="cta" asChild>
                <Link href="/eligibility-checker">
                  Start Free Eligibility Check
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="phone" asChild>
                <Link href="/contact">
                  Contact Us Today
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* More States CTA */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Looking for a Different State?
          </h2>
          <p className="text-gray-600 mb-6">
            We serve {statesData.length} states across the nation.
          </p>
          <Button variant="outline" asChild>
            <Link href="/">
              View All States
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
