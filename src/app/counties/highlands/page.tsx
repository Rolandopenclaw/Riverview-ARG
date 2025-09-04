import { Metadata } from "next"
import { generateSEO } from "@/lib/seo"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { 
  ArrowRight, 
  MapPin, 
  Phone, 
  Clock, 
  Building2, 
  Scale, 
  CheckCircle,
  Users,
  DollarSign,
  Calendar
} from "lucide-react"

export const metadata: Metadata = generateSEO({
  title: "Recover Surplus Funds in Highlands County, FL - Expert Recovery Services",
  description: "Professional surplus funds recovery in Highlands County, Florida. Expert assistance with tax deed sales, foreclosure surplus, and county-specific procedures. Free consultation available.",
  path: "/counties/highlands",
  keywords: [
    "Highlands County surplus funds",
    "Sebring surplus recovery",
    "Highlands County tax deed surplus",
    "foreclosure surplus Highlands",
    "surplus funds recovery Lake Placid FL",
    "Highlands County courthouse surplus",
    "Avon Park surplus funds",
    "agricultural surplus recovery",
    "lake property surplus funds"
  ]
})

const countyInfo = {
  name: "Highlands County",
  seat: "Sebring",
  population: "106,000",
  clerk: "Angela Scothorne",
  courthouse: "590 S Commerce Ave, Sebring, FL 33870",
  phone: "(863) 402-6565",
  website: "hcclerk.org",
  establishedYear: "1921",
  area: "1,029 sq miles",
  majorCities: ["Sebring", "Avon Park", "Lake Placid", "Lorida", "Venus", "Zolfo Springs", "Frostproof", "Highlands Hammock"],
  neighboringCounties: ["Polk", "Hardee", "DeSoto", "Okeechobee", "Glades"]
}

const deadlines = {
  taxDeed: "3 years from date of tax deed sale",
  foreclosure: "Varies - typically 120 days to 2 years", 
  sheriffSale: "Contact clerk within 10 days of discovery",
  generalRule: "Act immediately upon discovery"
}

const faqs = [
  {
    question: "How long do I have to claim surplus funds in Highlands County?",
    answer: "For tax deed sales, you have 3 years from the date of the tax deed sale. For foreclosure surplus, deadlines vary but are typically between 120 days to 2 years. Sheriff's sales require immediate action - contact the clerk within 10 days of discovery. Highlands County has organized procedures with strict deadline enforcement."
  },
  {
    question: "Where is the Highlands County Courthouse located?",
    answer: "The Highlands County Courthouse is located at 590 S Commerce Ave, Sebring, FL 33870. The Clerk's office handles surplus fund claims and can be reached at (863) 402-6565. Office hours are typically Monday-Friday, 8:00 AM to 5:00 PM."
  },
  {
    question: "What makes Highlands County surplus recovery unique?",
    answer: "Highlands County is known for agricultural properties, citrus groves, lake properties, and retirement communities. The county has significant rural acreage and lakefront properties that often generate substantial surplus funds due to agricultural and recreational property values."
  },
  {
    question: "How much are surplus funds typically worth in Highlands County?",
    answer: "Highlands County surplus funds vary based on property type and location. Agricultural properties, citrus groves, and lake properties often have higher values, while residential properties may have smaller amounts, typically ranging from hundreds to tens of thousands of dollars."
  },
  {
    question: "Can I claim surplus funds if I live outside Highlands County?",
    answer: "Yes, you can claim surplus funds regardless of where you currently live. Many Highlands County property owners are retirees, agricultural investors, or seasonal residents from other states. We assist clients nationwide in recovering their Highlands County surplus funds."
  },
  {
    question: "What about surplus from agricultural properties and citrus groves?",
    answer: "Agricultural properties and citrus groves in Highlands County often have significant market values due to fertile soil and agricultural demand. When these properties are sold at tax deed sales or foreclosure, they frequently generate substantial surplus funds due to their agricultural and development potential."
  }
]

const processSteps = [
  {
    step: 1,
    title: "Property Research",
    description: "We search Highlands County records to identify surplus funds tied to your former property, including agricultural and lake properties."
  },
  {
    step: 2,
    title: "Documentation Preparation", 
    description: "We prepare all required forms and gather necessary supporting documents specific to Highlands County's organized procedures."
  },
  {
    step: 3,
    title: "Sebring Courthouse Filing",
    description: "We file your claim with the Highlands County Clerk's office in Sebring and track the processing status through completion."
  },
  {
    step: 4,
    title: "Fund Recovery",
    description: "Once approved, we ensure you receive your surplus funds promptly and securely, handling high-value agricultural recoveries with expertise."
  }
]

// Schema markup for local SEO and FAQ
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "name": "Surplus Funds Recovery in Highlands County, FL",
      "description": "Professional surplus funds recovery services for Highlands County, Florida including tax deed surplus and foreclosure surplus recovery for agricultural and lake properties.",
      "provider": {
        "@type": "Organization",
        "name": "Riverview Assets Recovery",
        "url": "https://riverviewassetsrecoverygroup.com",
        "telephone": "+1-813-444-4241"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Highlands County, Florida"
      },
      "serviceType": "Surplus Funds Recovery",
      "url": "https://riverviewassetsrecoverygroup.com/counties/highlands"
    },
    {
      "@type": "FAQPage",
      "mainEntity": faqs.map(faq => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    }
  ]
}

export default function HighlandsCountyPage() {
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
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Recover Surplus Funds in Highlands County, FL
              </h1>
              <p className="mt-6 text-lg leading-8 text-blue-100">
                Expert surplus funds recovery services in Highlands County, Florida{"'"}s agriculture and lakes region. Specializing in 
                agricultural properties, citrus groves, and navigating Highlands County{"'"}s organized procedures.
              </p>
              <div className="mt-10 flex items-center justify-center gap-x-6">
                <Button size="lg" variant="cta" asChild>
                  <Link href="/eligibility-checker">
                    Check Your Eligibility
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="phone" asChild>
                  <Link href="tel:+1-813-444-4241">
                    <Phone className="mr-2 h-4 w-4" />
                    Call (813) 444-4241
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* County Quick Facts */}
        <section className="py-16 bg-blue-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Highlands County Quick Facts
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Essential information for surplus funds recovery in Highlands County, Florida{"'"}s agricultural heartland.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div className="text-center">
                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <MapPin className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                  <h3 className="text-lg font-semibold text-gray-900">County Seat</h3>
                  <p className="text-gray-600">{countyInfo.seat}</p>
                  <p className="text-sm text-gray-500">Population: {countyInfo.population}</p>
                </div>
              </div>

              <div className="text-center">
                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <Building2 className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                  <h3 className="text-lg font-semibold text-gray-900">County Clerk</h3>
                  <p className="text-gray-600">{countyInfo.clerk}</p>
                  <p className="text-sm text-gray-500">{countyInfo.phone}</p>
                </div>
              </div>

              <div className="text-center">
                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <Clock className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                  <h3 className="text-lg font-semibold text-gray-900">Tax Deed Deadline</h3>
                  <p className="text-gray-600">{deadlines.taxDeed}</p>
                  <p className="text-sm text-gray-500">From sale date</p>
                </div>
              </div>

              <div className="text-center">
                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <Scale className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                  <h3 className="text-lg font-semibold text-gray-900">Established</h3>
                  <p className="text-gray-600">{countyInfo.establishedYear}</p>
                  <p className="text-sm text-gray-500">{countyInfo.area}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Highlands County Specifics */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Why Highlands County Expertise Matters
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Known for citrus groves, agricultural properties, and beautiful lake communities, Highlands County offers unique surplus opportunities in Florida{"'"}s heartland.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Agricultural & Lake Dynamics
                </h3>
                <div className="space-y-4">
                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Agricultural Properties</h4>
                      <p className="text-gray-600">Citrus groves, cattle ranches, and farmland often generate substantial surplus due to agricultural land values and development potential.</p>
                    </div>
                  </div>
                  
                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Lake Properties</h4>
                      <p className="text-gray-600">Lake Placid and surrounding lakes create premium waterfront properties with high surplus potential from recreational and residential development.</p>
                    </div>
                  </div>

                  <div className="flex">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-900">Retirement Communities</h4>
                      <p className="text-gray-600">Sebring and Avon Park retirement communities create estate-related surplus opportunities and seasonal property management challenges.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Local Recovery Process
                </h3>
                <div className="space-y-6">
                  {processSteps.map((step) => (
                    <div key={step.step} className="flex">
                      <div className="flex-shrink-0">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                          <span className="text-blue-600 font-semibold">{step.step}</span>
                        </div>
                      </div>
                      <div className="ml-4">
                        <h4 className="text-lg font-semibold text-gray-900">{step.title}</h4>
                        <p className="text-gray-600">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Courthouse & Contact Information */}
        <section className="py-16 bg-gray-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Highlands County Courthouse Information
                </h3>
                <div className="bg-white rounded-lg p-6 shadow-sm space-y-4">
                  <div className="flex items-start">
                    <Building2 className="h-5 w-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900">Address</h4>
                      <p className="text-gray-600">{countyInfo.courthouse}</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <Phone className="h-5 w-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900">Clerk{"'"}s Office</h4>
                      <p className="text-gray-600">{countyInfo.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <Users className="h-5 w-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900">County Clerk</h4>
                      <p className="text-gray-600">{countyInfo.clerk}</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <Clock className="h-5 w-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900">Office Hours</h4>
                      <p className="text-gray-600">Monday - Friday: 8:00 AM - 5:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Major Cities in Highlands County
                </h3>
                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <div className="grid grid-cols-2 gap-4">
                    {countyInfo.majorCities.map((city) => (
                      <div key={city} className="flex items-center">
                        <MapPin className="h-4 w-4 text-blue-600 mr-2" />
                        <span className="text-gray-700">{city}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <h4 className="font-semibold text-gray-900 mb-3">Neighboring Counties</h4>
                    <div className="flex flex-wrap gap-2">
                      {countyInfo.neighboringCounties.map((county) => (
                        <span key={county} className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800">
                          {county}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Critical Deadlines Warning */}
        <section className="py-16 bg-red-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="bg-red-100 rounded-full p-3 w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                <Calendar className="h-8 w-8 text-red-600" />
              </div>
              <h2 className="text-3xl font-bold text-red-900 mb-4">
                Critical Deadline Warning
              </h2>
              <p className="text-lg text-red-800 mb-6">
                Highlands County surplus fund deadlines are strictly enforced. Missing a deadline means 
                permanent loss of your money to the county. Don{"'"}t lose your agricultural surplus!
              </p>
              
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-8">
                <div className="bg-white rounded-lg p-4 border border-red-200">
                  <h3 className="font-semibold text-red-900 mb-2">Tax Deed Sales</h3>
                  <p className="text-red-700 text-sm">{deadlines.taxDeed}</p>
                </div>
                <div className="bg-white rounded-lg p-4 border border-red-200">
                  <h3 className="font-semibold text-red-900 mb-2">Foreclosure Sales</h3>
                  <p className="text-red-700 text-sm">{deadlines.foreclosure}</p>
                </div>
                <div className="bg-white rounded-lg p-4 border border-red-200">
                  <h3 className="font-semibold text-red-900 mb-2">Sheriff{"'"}s Sales</h3>
                  <p className="text-red-700 text-sm">{deadlines.sheriffSale}</p>
                </div>
              </div>

              <Button size="lg" variant="cta" asChild className="bg-red-600 hover:bg-red-700">
                <Link href="/eligibility-checker">
                  Check Your Eligibility Today
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Economic Factors & Market Insights */}
        <section className="py-16 sm:py-24 bg-gray-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Economic Factors & Market Insights
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Understanding Highlands County{"'"}s agricultural economy and recreational lake property market dynamics.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Key Economic Drivers
                </h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Citrus & Agriculture Industry</h4>
                    <p className="text-gray-600">
                      Highlands County has historically been a major citrus producer with thousands of acres of orange and grapefruit groves. 
                      While citrus has faced challenges, agricultural land retains significant value for alternative crops and development, creating substantial surplus potential.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Lake Recreation Economy</h4>
                    <p className="text-gray-600">
                      Lake Placid, known as the &quot;Caladium Capital of the World,&quot; and surrounding lake communities attract recreational 
                      property buyers and retirees. The area{"'"}s 98+ named lakes create a unique waterfront property market with premium values.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Retirement & Healthcare Services</h4>
                    <p className="text-gray-600">
                      Sebring and Avon Park serve as regional retirement destinations, creating stable demand for senior housing and healthcare services. 
                      This demographic creates estate-related property transitions with potential surplus recovery opportunities.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Market Challenges & Opportunities
                </h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Agricultural Transitions</h4>
                    <p className="text-gray-600">
                      Changes in citrus industry due to disease and climate have led some agricultural property owners to abandon operations. 
                      This creates opportunities for surplus recovery from properties facing tax issues during agricultural transitions.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Seasonal Property Ownership</h4>
                    <p className="text-gray-600">
                      Many lake properties are owned by seasonal residents or out-of-state retirees who may struggle with remote property management. 
                      This can lead to tax delinquency situations with significant surplus potential on valuable lakefront properties.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Development Pressure</h4>
                    <p className="text-gray-600">
                      Growing development pressure on agricultural land creates opportunities for conversion to residential use, 
                      but can also lead to financial stress for landowners facing increased property taxes and development costs.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Market Statistics & Trends */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Market Statistics & Trends
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Key market data and trends affecting Highlands County surplus fund recovery opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 mb-12">
              <div className="text-center">
                <div className="bg-blue-50 rounded-lg p-6">
                  <div className="text-3xl font-bold text-blue-600">$155K</div>
                  <div className="text-sm text-gray-600 mt-1">Median Home Value</div>
                  <div className="text-xs text-gray-500 mt-1">Rural market</div>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-green-50 rounded-lg p-6">
                  <div className="text-3xl font-bold text-green-600">48%</div>
                  <div className="text-sm text-gray-600 mt-1">Seniors (65+)</div>
                  <div className="text-xs text-gray-500 mt-1">Retirement destination</div>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-purple-50 rounded-lg p-6">
                  <div className="text-3xl font-bold text-purple-600">$285K</div>
                  <div className="text-sm text-gray-600 mt-1">Lakefront Average</div>
                  <div className="text-xs text-gray-500 mt-1">Waterfront premium</div>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-orange-50 rounded-lg p-6">
                  <div className="text-3xl font-bold text-orange-600">35%</div>
                  <div className="text-sm text-gray-600 mt-1">Agricultural Land</div>
                  <div className="text-xs text-gray-500 mt-1">County land use</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Property Value Trends
                </h3>
                <div className="space-y-4">
                  <div className="border-l-4 border-blue-500 pl-4">
                    <h4 className="font-semibold text-gray-900">Agricultural Land Values</h4>
                    <p className="text-gray-600">
                      Agricultural properties maintain strong values due to development potential and alternative crop possibilities, 
                      often significantly above tax assessments, creating substantial surplus opportunities.
                    </p>
                  </div>
                  
                  <div className="border-l-4 border-green-500 pl-4">
                    <h4 className="font-semibold text-gray-900">Lakefront Property Premium</h4>
                    <p className="text-gray-600">
                      Lake properties command 80-150% premiums over inland properties, with Lake Placid and other named lakes 
                      driving consistent appreciation and substantial surplus potential in tax deed situations.
                    </p>
                  </div>

                  <div className="border-l-4 border-purple-500 pl-4">
                    <h4 className="font-semibold text-gray-900">Retirement Community Stability</h4>
                    <p className="text-gray-600">
                      Retirement-focused communities maintain steady property values, though estate transitions and seasonal 
                      ownership can create surplus opportunities from remote property management challenges.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Surplus Recovery Potential
                </h3>
                <div className="space-y-4">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-blue-900">Agricultural Property Surplus</h4>
                    <p className="text-blue-800 text-sm">
                      Agricultural properties often generate $10K-$100K+ in surplus funds due to significant gaps between 
                      agricultural tax assessments and actual market values, especially for development-potential land.
                    </p>
                  </div>
                  
                  <div className="bg-green-50 rounded-lg p-4">
                    <h4 className="font-semibold text-green-900">Lake Property Recovery Opportunities</h4>
                    <p className="text-green-800 text-sm">
                      Lakefront properties can generate $15K-$75K+ in surplus due to waterfront premiums and seasonal ownership challenges. 
                      Out-of-state owners often miss tax deed notifications, creating substantial recovery opportunities.
                    </p>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-4">
                    <h4 className="font-semibold text-purple-900">Estate & Retirement Transitions</h4>
                    <p className="text-purple-800 text-sm">
                      High retiree population creates estate-related surplus opportunities as heirs struggle with distant property management 
                      and may be unaware of tax issues or foreclosure proceedings on inherited properties.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Communities We Serve */}
        <section className="py-16 sm:py-24 bg-gray-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Communities We Serve
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Comprehensive surplus fund recovery services throughout Highlands County{"'"}s diverse agricultural and lake communities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Sebring</h3>
                <p className="text-gray-600 text-sm mb-4">
                  County seat and racing capital, Sebring International Raceway area, 
                  historic downtown district, retirement communities, and established residential neighborhoods.
                </p>
                <div className="text-xs text-gray-500">
                  • County government center • Racing community • Retirement neighborhoods
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Lake Placid</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Caladium Capital of the World, multiple named lakes, 
                  lake properties, recreational areas, historic downtown, and lakefront developments.
                </p>
                <div className="text-xs text-gray-500">
                  • Lake communities • Caladium agriculture • Recreational properties
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Avon Park</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Historic citrus town, Avon Park Air Force Range vicinity, 
                  agricultural areas, retirement communities, and restored downtown district.
                </p>
                <div className="text-xs text-gray-500">
                  • Historic citrus community • Agricultural areas • Military range proximity
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Lorida & Venus</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Rural agricultural communities, citrus groves, 
                  cattle ranches, farmland properties, and traditional agricultural operations.
                </p>
                <div className="text-xs text-gray-500">
                  • Agricultural operations • Rural properties • Citrus groves
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Highlands Hammock</h3>
                <p className="text-gray-600 text-sm mb-4">
                  State park vicinity, recreational properties, 
                  nature preserve areas, eco-tourism properties, and rural residential developments.
                </p>
                <div className="text-xs text-gray-500">
                  • State park area • Eco-tourism properties • Nature preserve vicinity
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Frostproof & Lake Wales Border</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Ridge area properties, citrus operations, 
                  lake access communities, agricultural lands, and developing residential areas.
                </p>
                <div className="text-xs text-gray-500">
                  • Ridge area properties • Citrus operations • Lake communities
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Highlands County Surplus Funds FAQ
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Common questions about surplus fund recovery in Highlands County, Florida.
              </p>
            </div>

            <div className="mx-auto max-w-4xl">
              <div className="space-y-8">
                {faqs.map((faq, index) => (
                  <div key={index} className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                      {faq.question}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Services Links */}
        <section className="py-16 bg-blue-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Our Highlands County Services
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Specialized surplus recovery services for all types of property sales in Highlands County.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <DollarSign className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Tax Deed Surplus Recovery</h3>
                <p className="text-gray-600 mb-4">
                  Recover surplus funds from Highlands County tax deed sales. We handle all paperwork and county procedures.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services/tax-deed-surplus">Learn More</Link>
                </Button>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Scale className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Foreclosure Surplus Recovery</h3>
                <p className="text-gray-600 mb-4">
                  Professional assistance with foreclosure surplus claims in Highlands County courts and clerk offices.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services/foreclosure-surplus">Learn More</Link>
                </Button>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Users className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Full Recovery Service</h3>
                <p className="text-gray-600 mb-4">
                  Complete surplus fund recovery service covering all types of sales and procedures in Highlands County.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/services/surplus-recovery">Learn More</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-16 bg-blue-900">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold text-white mb-6">
                Don{"'"}t Let Highlands County Keep Your Agricultural Surplus
              </h2>
              <p className="text-blue-100 mb-8 text-lg">
                If you lost property to tax sale or foreclosure in Highlands County, you may be entitled to substantial surplus funds. 
                Our experts know the county{"'"}s unique procedures and specialize in agricultural and lake property recovery.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="cta" asChild>
                  <Link href="/eligibility-checker">
                    Free Eligibility Check
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="phone" asChild>
                  <Link href="/contact">
                    Contact Our Experts
                  </Link>
                </Button>
              </div>

              <div className="mt-8 text-sm text-blue-200 space-y-2">
                <p>✓ No upfront fees - we only get paid when you do</p>
                <p>✓ Highlands County procedure experts</p>
                <p>✓ Agricultural and lake property specialists</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}