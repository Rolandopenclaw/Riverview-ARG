import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getCityBySlug, getAllCities } from '@/lib/cities'
import { generateCountyLocalBusinessSchema } from '@/lib/schema'
import { NativeContactForm } from '@/components/forms/native-contact-form'

interface CityPageProps {
  params: {
    city: string
  }
}

/**
 * Generate metadata for city pages
 */
export async function generateMetadata({ params }: CityPageProps): Promise<Metadata> {
  const city = getCityBySlug(params.city)

  if (!city) {
    return {
      title: 'City Not Found',
    }
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://riverviewassetsrecoverygroup.com'
  const cityUrl = `${baseUrl}/cities/${city.slug}`

  return {
    title: `Surplus Funds Recovery in ${city.name}, ${city.stateName} | No Upfront Fees`,
    description: city.metaDescription,
    keywords: [...city.keywords, 'surplus funds', 'tax deed surplus', 'foreclosure surplus'],
    authors: [{ name: 'Riverview Assets Recovery' }],
    openGraph: {
      type: 'website',
      url: cityUrl,
      title: `Surplus Funds Recovery in ${city.name}, ${city.stateName}`,
      description: city.metaDescription,
      siteName: 'Riverview Assets Recovery',
      images: [
        {
          url: `${baseUrl}/images/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: `${city.name} Surplus Funds Recovery`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `Surplus Funds Recovery in ${city.name}, ${city.stateName}`,
      description: city.metaDescription,
      images: [`${baseUrl}/images/og-image.jpg`],
    },
    alternates: {
      canonical: cityUrl,
    },
  }
}

/**
 * Generate static params for all cities
 */
export async function generateStaticParams() {
  const cities = getAllCities()

  return cities.map((city) => ({
    city: city.slug,
  }))
}

/**
 * City landing page component
 */
export default function CityPage({ params }: CityPageProps) {
  const city = getCityBySlug(params.city)

  if (!city) {
    notFound()
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://riverviewassetsrecoverygroup.com'
  const cityUrl = `${baseUrl}/cities/${city.slug}`

  // Generate schema markup for this city (using county schema as template)
  const citySchema = generateCountyLocalBusinessSchema(
    city.stateCode.toLowerCase(),
    city.name
  )

  // Get related cities in the same state
  const relatedCities = getAllCities().filter(
    c => c.stateCode === city.stateCode && c.slug !== city.slug
  ).slice(0, 3)

  return (
    <>
      {/* Schema.org markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(citySchema) }}
      />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900 text-white py-20 md:py-28">
        <div className="absolute inset-0 bg-[url('/images/hero-bg-overlay.svg')] opacity-10" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Surplus Funds Recovery in {city.name}, {city.stateName}
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8">
              {city.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="#contact"
                className="inline-block bg-yellow-500 hover:bg-yellow-600 text-navy-900 font-bold py-4 px-8 rounded-lg transition-colors duration-200"
              >
                Check Your Eligibility
              </Link>
              <Link
                href="/eligibility-checker"
                className="inline-block bg-transparent border-2 border-white hover:bg-white hover:text-navy-900 font-bold py-4 px-8 rounded-lg transition-colors duration-200"
              >
                Free Eligibility Check
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Service Area Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-6 text-center">
              Serving {city.name} and {city.counties.join(' & ')}
            </h2>
            <div className="bg-white rounded-lg shadow-lg p-8">
              <p className="text-lg text-gray-700 mb-6">
                Did you know that when your property was sold at a tax deed sale or foreclosure auction,
                there may be surplus funds remaining? If the sale amount exceeded what was owed to the
                government, lenders, and other lienholders, the leftover money is legally yours to claim.
              </p>
              <p className="text-lg text-gray-700 mb-6">
                We help {city.name} residents recover these surplus funds with <strong>no upfront fees</strong>.
                Our team has extensive experience working with {city.counties.join(' and ')} courts
                and can guide you through the entire process.
              </p>
              <div className="grid md:grid-cols-3 gap-6 mt-8">
                <div className="text-center">
                  <div className="text-4xl font-bold text-yellow-500 mb-2">$0</div>
                  <div className="text-gray-600">Upfront Fees</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-yellow-500 mb-2">95%+</div>
                  <div className="text-gray-600">Success Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-yellow-500 mb-2">60-120</div>
                  <div className="text-gray-600">Day Recovery</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-12 text-center">
              How {city.name} Residents Can Claim Surplus Funds
            </h2>
            <div className="space-y-6">
              {[
                {
                  step: '1',
                  title: 'Contact Us for Free Evaluation',
                  description: `Complete our eligibility checker or contact us directly. We'll verify if surplus funds are available from your property's sale and determine your eligibility to claim them in ${city.name}.`,
                },
                {
                  step: '2',
                  title: 'Gather Required Documentation',
                  description: `We help you collect all necessary documents including proof of ownership, government-issued ID, and any court-related paperwork from the tax deed or foreclosure sale in ${city.counties.join(' or ')}.`,
                },
                {
                  step: '3',
                  title: 'File the Claim',
                  description: `Our team prepares and files your surplus funds claim with the appropriate government agency in ${city.name}. We ensure all deadlines are met and paperwork is correct.`,
                },
                {
                  step: '4',
                  title: 'Receive Your Funds',
                  description: `Once your claim is approved, the government releases your surplus funds. We receive our contingency fee, and you receive the remaining balance. No hidden fees or surprises.`,
                },
              ].map((item) => (
                <div key={item.step} className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-yellow-500">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center text-navy-900 font-bold text-xl">
                      {item.step}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-navy-900 mb-2">{item.title}</h3>
                      <p className="text-gray-700">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* County Information Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-8 text-center">
              {city.counties.length > 1 ? 'Counties We Serve' : 'County Information'}
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {city.counties.map((county) => (
                <div key={county} className="bg-white rounded-lg shadow-lg p-6">
                  <h3 className="text-xl font-bold text-navy-900 mb-3">{county}</h3>
                  <p className="text-gray-700 mb-4">
                    We assist {county} residents with surplus funds recovery from tax deed sales,
                    foreclosure auctions, and other property sales.
                  </p>
                  <Link
                    href={`/counties/${county.toLowerCase().replace(/\s+/g, '-')}`}
                    className="text-yellow-600 hover:text-yellow-700 font-semibold inline-flex items-center"
                  >
                    Learn More About {county}
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Cities Section */}
      {relatedCities.length > 0 && (
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-8 text-center">
                Other Cities in {city.stateName}
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                {relatedCities.map((relatedCity) => (
                  <Link
                    key={relatedCity.slug}
                    href={`/cities/${relatedCity.slug}`}
                    className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-200"
                  >
                    <h3 className="text-xl font-bold text-navy-900 mb-2">{relatedCity.name}</h3>
                    <p className="text-gray-600 text-sm mb-3">Population: {relatedCity.population.toLocaleString()}</p>
                    <p className="text-gray-700 text-sm">{relatedCity.description.slice(0, 100)}...</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-8 text-center">
              Common Questions from {city.name} Residents
            </h2>
            <div className="space-y-4">
              {[
                {
                  q: 'How long do I have to claim surplus funds in {city}?',
                  a: `Time limits vary by state. In ${city.stateName}, you generally have a specific period from the sale date to claim surplus funds. Contact us to check your specific deadline and ensure you don't miss out.`,
                },
                {
                  q: 'What documents do I need to claim surplus funds in {city.counties[0]}?',
                  a: `You'll typically need a valid government-issued ID, proof of ownership of the property (deed, tax records), and a completed claim form. We help you gather all necessary documentation for ${city.counties.join(' and ')} courts.`,
                },
                {
                  q: 'How much does it cost to recover surplus funds?',
                  a: 'Nothing upfront! We work on a contingency basis. We only get paid when you successfully recover your surplus funds. No hidden fees or out-of-pocket costs.',
                },
                {
                  q: 'How long does the surplus funds recovery process take?',
                  a: `The timeline varies by case complexity, but most ${city.name} residents receive their funds within 60-120 days. We expedite the process and keep you informed every step of the way.`,
                },
              ].map((faq, index) => (
                <div key={index} className="bg-white rounded-lg shadow-lg p-6">
                  <h3 className="text-lg font-bold text-navy-900 mb-2">
                    {faq.q.replace('{city}', city.name).replace('{city.counties[0]}', city.counties[0])}
                  </h3>
                  <p className="text-gray-700">{faq.a.replace('{city}', city.name).replace('{city.counties[0]}', city.counties[0])}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-16 bg-navy-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Check Your Eligibility?
            </h2>
            <p className="text-xl text-gray-200 mb-8">
              Contact us today for a free consultation. We'll help you determine if you're eligible
              to recover surplus funds in {city.name}, {city.stateName}.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-block bg-yellow-500 hover:bg-yellow-600 text-navy-900 font-bold py-4 px-8 rounded-lg transition-colors duration-200"
              >
                Contact Us Today
              </Link>
              <a
                href="tel:+1-813-444-4241"
                className="inline-block bg-transparent border-2 border-white hover:bg-white hover:text-navy-900 font-bold py-4 px-8 rounded-lg transition-colors duration-200"
              >
                Call: +1-813-444-4241
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-8 text-center">
              Get Your Free Evaluation
            </h2>
            <NativeContactForm />
          </div>
        </div>
      </section>
    </>
  )
}
