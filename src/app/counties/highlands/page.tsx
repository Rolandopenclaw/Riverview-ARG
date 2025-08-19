import { Metadata } from "next"
import { generateSEO } from "@/lib/seo"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { 
  Phone, 
  MapPin, 
  Clock, 
  AlertTriangle, 
  CheckCircle, 
  ArrowRight,
  Building,
  Users,
  DollarSign
} from "lucide-react"

export const metadata: Metadata = generateSEO({
  title: "Recover Surplus Funds in Highlands County, FL - Expert Recovery Services",
  description: "Professional surplus funds recovery in Highlands County, Florida. Specialized service for tax deed sales and foreclosure surplus recovery in Sebring, Avon Park, and Lake Placid areas.",
  path: "/counties/highlands",
  keywords: [
    "Highlands County surplus funds",
    "Sebring surplus recovery", 
    "Avon Park overage funds",
    "Lake Placid tax deed surplus",
    "Highlands County Florida surplus",
    "Sebring foreclosure surplus",
    "highlands county clerk surplus",
    "florida surplus funds highlands"
  ]
})

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["Service", "LocalBusiness"],
  "name": "Highlands County Surplus Funds Recovery",
  "description": "Professional surplus funds recovery services in Highlands County, Florida, specializing in tax deed sales and foreclosure surplus recovery.",
  "provider": {
    "@type": "Organization",
    "@name": "Riverview Assets Recovery"
  },
  "areaServed": {
    "@type": "City",
    "name": "Highlands County",
    "state": "Florida"
  },
  "serviceType": "Surplus Funds Recovery",
  "mainEntityOfPage": {
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How long do I have to claim surplus funds in Highlands County?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "In Highlands County, you typically have 3 years from the date of the tax deed sale to claim surplus funds. For foreclosure surplus, the deadline is usually 60 days from the sale date."
        }
      },
      {
        "@type": "Question", 
        "name": "Where is the Highlands County Clerk&apos;s Office located?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The Highlands County Clerk&apos;s Office is located at 590 S Commerce Ave, Sebring, FL 33870. They handle surplus funds from tax deed sales in Highlands County."
        }
      },
      {
        "@type": "Question",
        "name": "What types of properties generate surplus funds in Highlands County?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "In Highlands County, surplus funds commonly come from residential properties in Sebring and Avon Park, agricultural land, citrus groves, lake properties around Lake Placid, and vacant land throughout the county."
        }
      },
      {
        "@type": "Question",
        "name": "How much are typical surplus amounts in Highlands County?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Surplus amounts in Highlands County vary widely, typically ranging from $1,000 to $50,000+. Rural properties and agricultural land often generate higher surplus amounts due to property appreciation."
        }
      },
      {
        "@type": "Question",
        "name": "Do you charge upfront fees for Highlands County surplus recovery?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No, we work on a contingency basis for all Highlands County surplus recovery cases. You pay nothing unless we successfully recover your funds."
        }
      },
      {
        "@type": "Question",
        "name": "What makes Highlands County surplus recovery unique?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Highlands County has a significant amount of agricultural and rural properties, lake properties, and retirement communities, which often result in substantial surplus amounts when sold at tax deed auctions."
        }
      }
    ]
  }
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
                Professional surplus funds recovery services in Highlands County, Florida. We help former property owners in Sebring, Avon Park, Lake Placid, and surrounding areas recover surplus funds from tax deed sales and foreclosure auctions.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild className="bg-white text-blue-900 hover:bg-gray-100">
                  <Link href="/eligibility-checker">
                    Check Your Eligibility
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" asChild className="bg-white text-blue-900 hover:bg-gray-100">
                  <Link href="tel:+1-813-444-4241">
                    <Phone className="mr-2 h-4 w-4" />
                    Call (813) 444-4241
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Highlands County Overview */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24 items-center">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                  Highlands County Surplus Funds Recovery
                </h2>
                <p className="mt-6 text-lg text-gray-600">
                  Highlands County, located in south-central Florida, is home to approximately 106,000 residents across cities like Sebring, Avon Park, and Lake Placid. The county&apos;s diverse real estate market includes residential properties, agricultural land, citrus groves, and numerous lake properties that can generate significant surplus funds when sold at tax deed auctions.
                </p>
                <p className="mt-4 text-lg text-gray-600">
                  As a rural county with substantial agricultural and recreational properties, Highlands County often sees properties sell for amounts significantly higher than the taxes owed, creating surplus funds that rightfully belong to former property owners. Our specialized knowledge of Highlands County&apos;s procedures ensures efficient recovery of your surplus funds.
                </p>
                
                <div className="mt-8 space-y-4">
                  <div className="flex items-center">
                    <Building className="h-5 w-5 text-blue-600 mr-3" />
                    <span className="text-gray-700">Agricultural properties and citrus groves</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="h-5 w-5 text-blue-600 mr-3" />
                    <span className="text-gray-700">Retirement communities and lake properties</span>
                  </div>
                  <div className="flex items-center">
                    <DollarSign className="h-5 w-5 text-blue-600 mr-3" />
                    <span className="text-gray-700">Higher surplus amounts due to property appreciation</span>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 p-8 rounded-lg">
                <h3 className="text-xl font-bold text-blue-900 mb-6">Quick Facts</h3>
                <dl className="space-y-4">
                  <div>
                    <dt className="font-semibold text-blue-800">County Seat:</dt>
                    <dd className="text-blue-700">Sebring</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-blue-800">Population:</dt>
                    <dd className="text-blue-700">~106,000</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-blue-800">Major Cities:</dt>
                    <dd className="text-blue-700">Sebring, Avon Park, Lake Placid</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-blue-800">Property Types:</dt>
                    <dd className="text-blue-700">Residential, Agricultural, Lake Properties</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-blue-800">Typical Surplus Range:</dt>
                    <dd className="text-blue-700">$1,000 - $50,000+</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Critical Deadlines Warning */}
        <section className="py-12 bg-red-50 border-l-4 border-red-400">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex items-start">
              <AlertTriangle className="h-6 w-6 text-red-500 mt-1 mr-4 flex-shrink-0" />
              <div>
                <h3 className="text-lg font-bold text-red-800 mb-2">
                  Critical Deadline Notice for Highlands County
                </h3>
                <p className="text-red-700 mb-4">
                  <strong>Time is running out!</strong> Florida law imposes strict deadlines for claiming surplus funds:
                </p>
                <ul className="list-disc list-inside text-red-700 space-y-1 mb-4">
                  <li><strong>Tax Deed Sales:</strong> 3 years from the certificate sale date</li>
                  <li><strong>Foreclosure Sales:</strong> 60 days from the final judgment</li>
                  <li><strong>Highlands County</strong> strictly enforces these deadlines</li>
                </ul>
                <p className="text-red-700 font-semibold">
                  Don&apos;t lose your money forever. Contact us immediately for a free consultation.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Recovery Process */}
        <section className="py-16 sm:py-24 bg-gray-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Our Highlands County Recovery Process
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Specialized expertise in Highlands County procedures ensures maximum recovery potential.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  step: "1",
                  title: "Highlands County Research",
                  description: "We search Highlands County Clerk records and identify surplus funds from tax deed sales in Sebring, Avon Park, and throughout the county."
                },
                {
                  step: "2", 
                  title: "Documentation Gathering",
                  description: "Complete preparation of all required documentation specific to Highlands County procedures and Florida statute requirements."
                },
                {
                  step: "3",
                  title: "Claim Filing",
                  description: "Professional filing with the Highlands County Clerk&apos;s Office, ensuring all deadlines are met and procedures followed correctly."
                },
                {
                  step: "4",
                  title: "Fund Recovery",
                  description: "Direct coordination with Highlands County for fund disbursement and transfer to you, typically within 60-90 days of filing."
                }
              ].map((step) => (
                <div key={step.step} className="bg-white p-6 rounded-lg shadow-sm">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white text-lg font-bold mb-4">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-sm">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Highlands County Clerk Information */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-8">
                  Highlands County Clerk&apos;s Office
                </h2>
                
                <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
                  <div className="flex items-start mb-4">
                    <MapPin className="h-5 w-5 text-blue-600 mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-gray-900">Address</h3>
                      <p className="text-gray-600">
                        590 S Commerce Ave<br />
                        Sebring, FL 33870
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start mb-4">
                    <Phone className="h-5 w-5 text-blue-600 mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-gray-900">Phone</h3>
                      <p className="text-gray-600">(863) 402-6565</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <Clock className="h-5 w-5 text-blue-600 mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-gray-900">Business Hours</h3>
                      <p className="text-gray-600">
                        Monday - Friday: 8:00 AM - 5:00 PM<br />
                        Closed weekends and holidays
                      </p>
                    </div>
                  </div>
                </div>
                
                <p className="text-gray-600 text-sm">
                  The Highlands County Clerk&apos;s Office maintains records of all surplus funds from tax deed sales. 
                  We work directly with their office to ensure proper claim filing and expedited processing.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Why Choose Our Services?</h3>
                <div className="space-y-4">
                  {[
                    "No upfront fees - contingency basis only",
                    "Specialized knowledge of Highlands County procedures", 
                    "Direct relationships with county officials",
                    "Proven track record in rural property recoveries",
                    "Understanding of agricultural property valuations",
                    "Experience with lake property surplus recovery"
                  ].map((benefit) => (
                    <div key={benefit} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 p-6 bg-blue-50 rounded-lg">
                  <h4 className="font-semibold text-blue-900 mb-2">Highlands County Specialization</h4>
                  <p className="text-blue-800 text-sm">
                    Our team has specific experience with Highlands County&apos;s agricultural properties, 
                    retirement communities, and lake properties. We understand the unique aspects of surplus 
                    recovery in this rural Florida county and maintain direct relationships with the 
                    Clerk&apos;s Office for efficient processing.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 sm:py-24 bg-gray-50">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Highlands County Surplus Funds FAQ
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Common questions about surplus funds recovery in Highlands County, Florida.
              </p>
            </div>

            <div className="space-y-8">
              {[
                {
                  question: "How long do I have to claim surplus funds in Highlands County?",
                  answer: "In Highlands County, you typically have 3 years from the date of the tax deed sale to claim surplus funds. For foreclosure surplus, the deadline is usually 60 days from the sale date. These deadlines are strictly enforced, so immediate action is essential."
                },
                {
                  question: "Where is the Highlands County Clerk&apos;s Office located?",
                  answer: "The Highlands County Clerk&apos;s Office is located at 590 S Commerce Ave, Sebring, FL 33870. They handle surplus funds from tax deed sales in Highlands County. Their phone number is (863) 402-6565, and they&apos;re open Monday through Friday, 8:00 AM to 5:00 PM."
                },
                {
                  question: "What types of properties generate surplus funds in Highlands County?",
                  answer: "In Highlands County, surplus funds commonly come from residential properties in Sebring and Avon Park, agricultural land including citrus groves, lake properties around Lake Placid, vacation homes, and vacant land throughout the county. Rural and agricultural properties often generate higher surplus amounts."
                },
                {
                  question: "How much are typical surplus amounts in Highlands County?", 
                  answer: "Surplus amounts in Highlands County vary widely, typically ranging from $1,000 to $50,000 or more. Rural properties, agricultural land, and lake properties often generate higher surplus amounts due to property appreciation and lower tax assessments relative to market value."
                },
                {
                  question: "Do you charge upfront fees for Highlands County surplus recovery?",
                  answer: "No, we work on a contingency basis for all Highlands County surplus recovery cases. You pay nothing unless we successfully recover your funds. Our fee is only collected when you receive your money, ensuring our interests are aligned with yours."
                },
                {
                  question: "What makes Highlands County surplus recovery unique?",
                  answer: "Highlands County has a significant amount of agricultural and rural properties, lake properties, and retirement communities, which often result in substantial surplus amounts when sold at tax deed auctions. The county&apos;s rural nature means properties are often undervalued for tax purposes but sell for much higher amounts at auction."
                }
              ].map((faq, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.question}</h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 sm:py-24 bg-blue-900">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Recover Your Highlands County Surplus Funds
              </h2>
              <p className="mt-6 text-lg leading-8 text-blue-100 mb-8">
                Don&apos;t let deadlines pass! Our Highlands County specialists are ready to help you recover surplus funds from tax deed sales and foreclosures. Free consultation and no upfront fees.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild className="bg-white text-blue-900 hover:bg-gray-100">
                  <Link href="/eligibility-checker">
                    Check Eligibility Now
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" asChild className="bg-white text-blue-900 hover:bg-gray-100">
                  <Link href="/contact">
                    Get Free Consultation
                  </Link>
                </Button>
              </div>

              <p className="mt-6 text-sm text-blue-200">
                Serving Sebring, Avon Park, Lake Placid, and all of Highlands County • No upfront fees • Licensed professionals
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}