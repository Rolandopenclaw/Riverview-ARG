import { Metadata } from "next"
import { generateSEO } from "@/lib/seo"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { 
  Building,
  Gavel,
  Home,
  DollarSign,
  Clock,
  Shield,
  CheckCircle,
  ArrowRight,
  Users,
  FileText
} from "lucide-react"

export const metadata: Metadata = generateSEO({
  title: "Surplus Funds Recovery Services in Florida",
  description: "Professional surplus funds recovery services for tax deed sales and foreclosures across all 67 Florida counties. No upfront fees - we only get paid when you get paid.",
  path: "/services",
  keywords: [
    "surplus funds recovery services",
    "tax deed surplus recovery",
    "foreclosure surplus recovery", 
    "florida surplus funds services",
    "overage funds recovery"
  ]
})

const services = [
  {
    icon: Building,
    title: "Surplus Recovery Services",
    slug: "surplus-recovery",
    description: "Our comprehensive surplus funds recovery service for all types of property sales in Florida.",
    features: [
      "All property types (residential, commercial, vacant land)",
      "Tax deed and foreclosure sales",
      "Complete claim preparation and filing",
      "County liaison and follow-up",
      "No upfront fees - contingency based"
    ],
    timeline: "60-90 days average",
    counties: "All 67 Florida counties"
  },
  {
    icon: Gavel,
    title: "Tax Deed Surplus Recovery",
    slug: "tax-deed-surplus", 
    description: "Specialized recovery of surplus funds from tax deed sales when properties sell for more than owed taxes.",
    features: [
      "Tax deed sale specialization",
      "County tax collector coordination",
      "Lien and encumbrance research",
      "Priority claim establishment",
      "Statutory deadline management"
    ],
    timeline: "45-75 days average",
    counties: "22 priority counties + statewide"
  },
  {
    icon: Home,
    title: "Foreclosure Surplus Recovery",
    slug: "foreclosure-surplus",
    description: "Recovery of excess proceeds from foreclosure auctions when sale price exceeds mortgage and fees owed.",
    features: [
      "Foreclosure auction specialization",
      "Court record documentation",
      "Multiple claimant coordination",
      "Judgment creditor verification",
      "Mortgage servicer communication"
    ],
    timeline: "60-120 days average",
    counties: "Circuit court system coverage"
  }
]

const benefits = [
  {
    icon: DollarSign,
    title: "No Upfront Costs",
    description: "We work on a contingency basis - you pay nothing unless we successfully recover your funds."
  },
  {
    icon: Clock,
    title: "Time-Sensitive Expertise",
    description: "We understand Florida's strict deadlines and ensure your claim is filed within statutory limits."
  },
  {
    icon: FileText,
    title: "Complete Documentation",
    description: "We handle all paperwork, legal requirements, and county-specific procedures."
  },
  {
    icon: Users,
    title: "Statewide Coverage",
    description: "Licensed to operate in all 67 Florida counties with local expertise in each jurisdiction."
  },
  {
    icon: Shield,
    title: "Transparent Process",
    description: "Regular updates and clear communication throughout your recovery process."
  },
  {
    icon: CheckCircle,
    title: "Proven Results",
    description: "Track record of successful recoveries across Florida's diverse county systems."
  }
]

const processOverview = [
  "Free eligibility assessment",
  "Document research and retrieval", 
  "Professional claim preparation",
  "County filing and follow-up",
  "Funds disbursement coordination"
]

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Surplus Funds Recovery Services",
  "description": "Professional surplus funds recovery services for tax deed sales and foreclosures in Florida",
  "provider": {
    "@type": "Organization",
    "name": "Riverview Assets Recovery"
  },
  "areaServed": {
    "@type": "State",
    "name": "Florida"
  },
  "serviceType": "Financial Recovery Services",
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Surplus Recovery Services",
    "itemListElement": services.map(service => ({
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": service.title,
        "description": service.description
      }
    }))
  }
}

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-900 to-blue-700 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Surplus Funds Recovery Services
              </h1>
              <p className="mt-6 text-lg leading-8 text-blue-100">
                Professional surplus funds recovery across all 67 Florida counties. We specialize in recovering 
                surplus funds from tax deed sales and foreclosure auctions with no upfront fees.
              </p>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Our Specialized Services
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Choose the service that matches your specific surplus recovery needs.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              {services.map((service) => (
                <div key={service.slug} className="bg-white border border-gray-200 rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 mb-6">
                    <service.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  
                  <div className="space-y-4 mb-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Service Includes:</h4>
                      <ul className="space-y-1">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-start text-sm text-gray-600">
                            <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="font-semibold text-gray-900">Timeline:</p>
                        <p className="text-gray-600">{service.timeline}</p>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">Coverage:</p>
                        <p className="text-gray-600">{service.counties}</p>
                      </div>
                    </div>
                  </div>
                  
                  <Button asChild className="w-full">
                    <Link href={`/services/${service.slug}`}>
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 sm:py-24 bg-gray-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Why Choose Our Services
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Professional expertise, transparent process, and proven results across Florida.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                    <benefit.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-gray-900">{benefit.title}</h3>
                  <p className="mt-2 text-base text-gray-600">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Overview */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24 items-center">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-6">
                  Our Service Process
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  Every surplus recovery service follows our proven 5-step process designed to maximize 
                  your recovery while minimizing your effort and stress.
                </p>
                
                <div className="space-y-4 mb-8">
                  {processOverview.map((step, index) => (
                    <div key={step} className="flex items-center">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white text-sm font-semibold mr-4">
                        {index + 1}
                      </div>
                      <span className="text-gray-900 font-medium">{step}</span>
                    </div>
                  ))}
                </div>

                <Button asChild size="lg">
                  <Link href="/how-it-works">
                    View Detailed Process
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>

              <div className="bg-blue-50 p-8 rounded-lg">
                <h3 className="text-xl font-bold text-blue-900 mb-4">Service Areas</h3>
                <p className="text-blue-800 mb-6">
                  We provide surplus funds recovery services in all 67 Florida counties, with specialized 
                  expertise in our 22 priority counties where we maintain enhanced local relationships 
                  and expedited processing.
                </p>
                
                <div className="grid grid-cols-2 gap-4 text-sm text-blue-700">
                  <div>
                    <p className="font-semibold mb-2">Priority Counties:</p>
                    <ul className="space-y-1">
                      <li>Miami-Dade</li>
                      <li>Pinellas</li>
                      <li>Broward</li>
                      <li>Orange</li>
                      <li>+ 18 more</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold mb-2">Statewide Coverage:</p>
                    <ul className="space-y-1">
                      <li>All 67 counties</li>
                      <li>Tax deed specialists</li>
                      <li>Foreclosure experts</li>
                      <li>Local procedures</li>
                    </ul>
                  </div>
                </div>
                
                <Button variant="outline" asChild className="w-full mt-6 border-blue-300 text-blue-700 hover:bg-blue-100">
                  <Link href="/counties/florida">
                    View All Counties
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 sm:py-24 bg-blue-900">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Start Your Surplus Recovery Today
              </h2>
              <p className="mt-6 text-lg leading-8 text-blue-100 mb-8">
                Don&apos;t let your surplus funds sit unclaimed. Our free eligibility check takes just minutes 
                and could reveal thousands of dollars you&apos;re owed.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild className="bg-white text-blue-900 hover:bg-gray-100">
                  <Link href="/eligibility-checker">
                    Free Eligibility Check
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild className="border-white text-white hover:bg-white hover:text-blue-900">
                  <Link href="/contact">
                    Speak with an Expert
                  </Link>
                </Button>
              </div>

              <p className="mt-6 text-sm text-blue-200">
                No upfront fees • Contingency-based pricing • Licensed in all 67 Florida counties
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}