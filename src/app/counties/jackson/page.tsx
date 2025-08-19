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
  title: "Recover Surplus Funds in Jackson County, FL - Expert Recovery Services",
  description: "Professional surplus funds recovery in Jackson County, Florida. Specialized service for tax deed sales and foreclosure surplus recovery in Marianna, Graceville, and Sneads areas.",
  path: "/counties/jackson",
  keywords: [
    "Jackson County surplus funds",
    "Marianna surplus recovery", 
    "Graceville overage funds",
    "Sneads tax deed surplus",
    "Jackson County Florida surplus",
    "Marianna foreclosure surplus",
    "jackson county clerk surplus",
    "florida surplus funds jackson"
  ]
})

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["Service", "LocalBusiness"],
  "name": "Jackson County Surplus Funds Recovery",
  "description": "Professional surplus funds recovery services in Jackson County, Florida, specializing in tax deed sales and foreclosure surplus recovery.",
  "provider": {
    "@type": "Organization",
    "@name": "Riverview Assets Recovery"
  },
  "areaServed": {
    "@type": "City",
    "name": "Jackson County",
    "state": "Florida"
  },
  "serviceType": "Surplus Funds Recovery",
  "mainEntityOfPage": {
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How long do I have to claim surplus funds in Jackson County?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "In Jackson County, you typically have 3 years from the date of the tax deed sale to claim surplus funds. For foreclosure surplus, the deadline is usually 60 days from the sale date."
        }
      },
      {
        "@type": "Question", 
        "name": "Where is the Jackson County Clerk&apos;s Office located?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The Jackson County Clerk&apos;s Office is located at 4445 Lafayette St, Marianna, FL 32446. They handle surplus funds from tax deed sales in Jackson County."
        }
      },
      {
        "@type": "Question",
        "name": "What types of properties generate surplus funds in Jackson County?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "In Jackson County, surplus funds commonly come from residential properties in Marianna and Graceville, agricultural land, timber properties, rural homes, and vacant land throughout the county."
        }
      },
      {
        "@type": "Question",
        "name": "How much are typical surplus amounts in Jackson County?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Surplus amounts in Jackson County vary widely, typically ranging from $1,000 to $40,000+. Rural properties and agricultural land often generate higher surplus amounts due to property appreciation."
        }
      },
      {
        "@type": "Question",
        "name": "Do you charge upfront fees for Jackson County surplus recovery?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No, we work on a contingency basis for all Jackson County surplus recovery cases. You pay nothing unless we successfully recover your funds."
        }
      },
      {
        "@type": "Question",
        "name": "What makes Jackson County surplus recovery unique?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Jackson County is primarily rural with significant agricultural and timber properties, which often result in substantial surplus amounts when sold at tax deed auctions due to appreciation and lower assessed values."
        }
      }
    ]
  }
}

export default function JacksonCountyPage() {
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
                Recover Surplus Funds in Jackson County, FL
              </h1>
              <p className="mt-6 text-lg leading-8 text-blue-100">
                Professional surplus funds recovery services in Jackson County, Florida. We help former property owners in Marianna, Graceville, Sneads, and surrounding areas recover surplus funds from tax deed sales and foreclosure auctions.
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

        {/* Jackson County Overview */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24 items-center">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                  Jackson County Surplus Funds Recovery
                </h2>
                <p className="mt-6 text-lg text-gray-600">
                  Jackson County, located in the Florida Panhandle, is home to approximately 49,000 residents across cities like Marianna, Graceville, and Sneads. The county&apos;s primarily rural real estate market includes agricultural properties, timber land, residential homes, and vacant land that can generate significant surplus funds when sold at tax deed auctions.
                </p>
                <p className="mt-4 text-lg text-gray-600">
                  As a predominantly rural county with substantial agricultural and timber operations, Jackson County often sees properties sell for amounts significantly higher than the taxes owed, creating surplus funds that rightfully belong to former property owners. Our specialized knowledge of Jackson County&apos;s procedures ensures efficient recovery of your surplus funds.
                </p>
                
                <div className="mt-8 space-y-4">
                  <div className="flex items-center">
                    <Building className="h-5 w-5 text-blue-600 mr-3" />
                    <span className="text-gray-700">Agricultural and timber properties</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="h-5 w-5 text-blue-600 mr-3" />
                    <span className="text-gray-700">Rural communities and farmland</span>
                  </div>
                  <div className="flex items-center">
                    <DollarSign className="h-5 w-5 text-blue-600 mr-3" />
                    <span className="text-gray-700">Higher surplus amounts due to land appreciation</span>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 p-8 rounded-lg">
                <h3 className="text-xl font-bold text-blue-900 mb-6">Quick Facts</h3>
                <dl className="space-y-4">
                  <div>
                    <dt className="font-semibold text-blue-800">County Seat:</dt>
                    <dd className="text-blue-700">Marianna</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-blue-800">Population:</dt>
                    <dd className="text-blue-700">~49,000</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-blue-800">Major Cities:</dt>
                    <dd className="text-blue-700">Marianna, Graceville, Sneads</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-blue-800">Property Types:</dt>
                    <dd className="text-blue-700">Agricultural, Timber, Rural Residential</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-blue-800">Typical Surplus Range:</dt>
                    <dd className="text-blue-700">$1,000 - $40,000+</dd>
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
                  Critical Deadline Notice for Jackson County
                </h3>
                <p className="text-red-700 mb-4">
                  <strong>Time is running out!</strong> Florida law imposes strict deadlines for claiming surplus funds:
                </p>
                <ul className="list-disc list-inside text-red-700 space-y-1 mb-4">
                  <li><strong>Tax Deed Sales:</strong> 3 years from the certificate sale date</li>
                  <li><strong>Foreclosure Sales:</strong> 60 days from the final judgment</li>
                  <li><strong>Jackson County</strong> strictly enforces these deadlines</li>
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
                Our Jackson County Recovery Process
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Specialized expertise in Jackson County procedures ensures maximum recovery potential.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  step: "1",
                  title: "Jackson County Research",
                  description: "We search Jackson County Clerk records and identify surplus funds from tax deed sales in Marianna, Graceville, and throughout the county."
                },
                {
                  step: "2", 
                  title: "Documentation Gathering",
                  description: "Complete preparation of all required documentation specific to Jackson County procedures and Florida statute requirements."
                },
                {
                  step: "3",
                  title: "Claim Filing",
                  description: "Professional filing with the Jackson County Clerk&apos;s Office, ensuring all deadlines are met and procedures followed correctly."
                },
                {
                  step: "4",
                  title: "Fund Recovery",
                  description: "Direct coordination with Jackson County for fund disbursement and transfer to you, typically within 60-90 days of filing."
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

        {/* Jackson County Clerk Information */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-8">
                  Jackson County Clerk&apos;s Office
                </h2>
                
                <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
                  <div className="flex items-start mb-4">
                    <MapPin className="h-5 w-5 text-blue-600 mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-gray-900">Address</h3>
                      <p className="text-gray-600">
                        4445 Lafayette St<br />
                        Marianna, FL 32446
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start mb-4">
                    <Phone className="h-5 w-5 text-blue-600 mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-gray-900">Phone</h3>
                      <p className="text-gray-600">(850) 482-9552</p>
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
                  The Jackson County Clerk&apos;s Office maintains records of all surplus funds from tax deed sales. 
                  We work directly with their office to ensure proper claim filing and expedited processing.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Why Choose Our Services?</h3>
                <div className="space-y-4">
                  {[
                    "No upfront fees - contingency basis only",
                    "Specialized knowledge of Jackson County procedures", 
                    "Direct relationships with county officials",
                    "Proven track record in rural property recoveries",
                    "Understanding of agricultural property valuations",
                    "Experience with timber land surplus recovery"
                  ].map((benefit) => (
                    <div key={benefit} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 p-6 bg-blue-50 rounded-lg">
                  <h4 className="font-semibold text-blue-900 mb-2">Jackson County Specialization</h4>
                  <p className="text-blue-800 text-sm">
                    Our team has specific experience with Jackson County&apos;s agricultural properties, 
                    timber operations, and rural communities. We understand the unique aspects of surplus 
                    recovery in this Panhandle county and maintain direct relationships with the 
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
                Jackson County Surplus Funds FAQ
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Common questions about surplus funds recovery in Jackson County, Florida.
              </p>
            </div>

            <div className="space-y-8">
              {[
                {
                  question: "How long do I have to claim surplus funds in Jackson County?",
                  answer: "In Jackson County, you typically have 3 years from the date of the tax deed sale to claim surplus funds. For foreclosure surplus, the deadline is usually 60 days from the sale date. These deadlines are strictly enforced, so immediate action is essential."
                },
                {
                  question: "Where is the Jackson County Clerk&apos;s Office located?",
                  answer: "The Jackson County Clerk&apos;s Office is located at 4445 Lafayette St, Marianna, FL 32446. They handle surplus funds from tax deed sales in Jackson County. Their phone number is (850) 482-9552, and they&apos;re open Monday through Friday, 8:00 AM to 5:00 PM."
                },
                {
                  question: "What types of properties generate surplus funds in Jackson County?",
                  answer: "In Jackson County, surplus funds commonly come from residential properties in Marianna and Graceville, agricultural land including crop farms, timber properties, rural homes throughout the county, and vacant land. Agricultural and timber properties often generate higher surplus amounts."
                },
                {
                  question: "How much are typical surplus amounts in Jackson County?", 
                  answer: "Surplus amounts in Jackson County vary widely, typically ranging from $1,000 to $40,000 or more. Rural properties, agricultural land, and timber properties often generate higher surplus amounts due to property appreciation and lower tax assessments relative to market value."
                },
                {
                  question: "Do you charge upfront fees for Jackson County surplus recovery?",
                  answer: "No, we work on a contingency basis for all Jackson County surplus recovery cases. You pay nothing unless we successfully recover your funds. Our fee is only collected when you receive your money, ensuring our interests are aligned with yours."
                },
                {
                  question: "What makes Jackson County surplus recovery unique?",
                  answer: "Jackson County is primarily rural with significant agricultural and timber properties, which often result in substantial surplus amounts when sold at tax deed auctions. The county&apos;s rural nature means properties are often undervalued for tax purposes but sell for much higher amounts at auction, especially agricultural and timber land."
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
                Recover Your Jackson County Surplus Funds
              </h2>
              <p className="mt-6 text-lg leading-8 text-blue-100 mb-8">
                Don&apos;t let deadlines pass! Our Jackson County specialists are ready to help you recover surplus funds from tax deed sales and foreclosures. Free consultation and no upfront fees.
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
                Serving Marianna, Graceville, Sneads, and all of Jackson County • No upfront fees • Licensed professionals
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}