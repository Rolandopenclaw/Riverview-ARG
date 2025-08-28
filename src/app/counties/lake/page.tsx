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
  title: "Recover Surplus Funds in Lake County, FL - Expert Recovery Services",
  description: "Professional surplus funds recovery in Lake County, Florida. Specialized service for tax deed sales and foreclosure surplus recovery in Clermont, Leesburg, Mount Dora, and Eustis areas.",
  path: "/counties/lake",
  keywords: [
    "Lake County surplus funds",
    "Clermont surplus recovery", 
    "Leesburg overage funds",
    "Mount Dora tax deed surplus",
    "Eustis surplus recovery",
    "Lake County Florida surplus",
    "lake county clerk surplus",
    "florida surplus funds lake"
  ]
})

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["Service", "LocalBusiness"],
  "name": "Lake County Surplus Funds Recovery",
  "description": "Professional surplus funds recovery services in Lake County, Florida, specializing in tax deed sales and foreclosure surplus recovery.",
  "provider": {
    "@type": "Organization",
    "@name": "Riverview Assets Recovery"
  },
  "areaServed": {
    "@type": "City",
    "name": "Lake County",
    "state": "Florida"
  },
  "serviceType": "Surplus Funds Recovery",
  "mainEntityOfPage": {
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How long do I have to claim surplus funds in Lake County?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "In Lake County, you typically have 3 years from the date of the tax deed sale to claim surplus funds. For foreclosure surplus, the deadline is usually 60 days from the sale date."
        }
      },
      {
        "@type": "Question", 
        "name": "Where is the Lake County Clerk{\"'\"} Office located?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The Lake County Clerk{\"'\"}s Office is located at 315 W Main St, Tavares, FL 32778. They handle surplus funds from tax deed sales in Lake County."
        }
      },
      {
        "@type": "Question",
        "name": "What types of properties generate surplus funds in Lake County?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "In Lake County, surplus funds commonly come from residential properties in Clermont, Leesburg, Mount Dora, and Eustis, lakefront properties, vacation homes, and commercial properties throughout the county."
        }
      },
      {
        "@type": "Question",
        "name": "How much are typical surplus amounts in Lake County?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Surplus amounts in Lake County vary widely, typically ranging from $2,000 to $75,000+. Lakefront properties and commercial properties often generate higher surplus amounts due to rapid appreciation."
        }
      },
      {
        "@type": "Question",
        "name": "Do you charge upfront fees for Lake County surplus recovery?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No, we work on a contingency basis for all Lake County surplus recovery cases. You pay nothing unless we successfully recover your funds."
        }
      },
      {
        "@type": "Question",
        "name": "What makes Lake County surplus recovery unique?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Lake County has experienced rapid growth and property appreciation, especially in areas like Clermont near theme parks and lakefront communities, resulting in substantial surplus amounts when properties are sold at tax deed auctions."
        }
      }
    ]
  }
}

export default function LakeCountyPage() {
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
                Recover Surplus Funds in Lake County, FL
              </h1>
              <p className="mt-6 text-lg leading-8 text-blue-100">
                Professional surplus funds recovery services in Lake County, Florida. We help former property owners in Clermont, Leesburg, Mount Dora, Eustis, and surrounding areas recover surplus funds from tax deed sales and foreclosure auctions.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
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

        {/* Lake County Overview */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24 items-center">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                  Lake County Surplus Funds Recovery
                </h2>
                <p className="mt-6 text-lg text-gray-600">
                  Lake County, located in central Florida, is home to approximately 383,000 residents across thriving cities like Clermont, Leesburg, Mount Dora, and Eustis. The county{"'"}s diverse real estate market includes lakefront properties, residential communities, vacation homes, and commercial properties that can generate significant surplus funds when sold at tax deed auctions.
                </p>
                <p className="mt-4 text-lg text-gray-600">
                  As one of Florida{"'"}s fastest-growing counties with proximity to Orlando attractions and numerous lakes, Lake County has experienced rapid property appreciation. This growth often results in properties selling for amounts significantly higher than the taxes owed, creating substantial surplus funds that rightfully belong to former property owners.
                </p>
                
                <div className="mt-8 space-y-4">
                  <div className="flex items-center">
                    <Building className="h-5 w-5 text-blue-600 mr-3" />
                    <span className="text-gray-700">Lakefront properties and vacation homes</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="h-5 w-5 text-blue-600 mr-3" />
                    <span className="text-gray-700">Growing communities near Orlando</span>
                  </div>
                  <div className="flex items-center">
                    <DollarSign className="h-5 w-5 text-blue-600 mr-3" />
                    <span className="text-gray-700">High surplus amounts due to rapid appreciation</span>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 p-8 rounded-lg">
                <h3 className="text-xl font-bold text-blue-900 mb-6">Quick Facts</h3>
                <dl className="space-y-4">
                  <div>
                    <dt className="font-semibold text-blue-800">County Seat:</dt>
                    <dd className="text-blue-700">Tavares</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-blue-800">Population:</dt>
                    <dd className="text-blue-700">~383,000</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-blue-800">Major Cities:</dt>
                    <dd className="text-blue-700">Clermont, Leesburg, Mount Dora, Eustis</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-blue-800">Property Types:</dt>
                    <dd className="text-blue-700">Lakefront, Residential, Commercial, Vacation</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-blue-800">Typical Surplus Range:</dt>
                    <dd className="text-blue-700">$2,000 - $75,000+</dd>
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
                  Critical Deadline Notice for Lake County
                </h3>
                <p className="text-red-700 mb-4">
                  <strong>Time is running out!</strong> Florida law imposes strict deadlines for claiming surplus funds:
                </p>
                <ul className="list-disc list-inside text-red-700 space-y-1 mb-4">
                  <li><strong>Tax Deed Sales:</strong> 3 years from the certificate sale date</li>
                  <li><strong>Foreclosure Sales:</strong> 60 days from the final judgment</li>
                  <li><strong>Lake County</strong> strictly enforces these deadlines</li>
                </ul>
                <p className="text-red-700 font-semibold">
                  Don{"'"}t lose your money forever. Contact us immediately for a free consultation.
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
                Our Lake County Recovery Process
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Specialized expertise in Lake County procedures ensures maximum recovery potential.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  step: "1",
                  title: "Lake County Research",
                  description: "We search Lake County Clerk records and identify surplus funds from tax deed sales in Clermont, Leesburg, Mount Dora, and throughout the county."
                },
                {
                  step: "2", 
                  title: "Documentation Gathering",
                  description: "Complete preparation of all required documentation specific to Lake County procedures and Florida statute requirements."
                },
                {
                  step: "3",
                  title: "Claim Filing",
                  description: "Professional filing with the Lake County Clerk{\"'\"}s Office, ensuring all deadlines are met and procedures followed correctly."
                },
                {
                  step: "4",
                  title: "Fund Recovery",
                  description: "Direct coordination with Lake County for fund disbursement and transfer to you, typically within 60-90 days of filing."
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

        {/* Lake County Clerk Information */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-8">
                  Lake County Clerk{"'"}s Office
                </h2>
                
                <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
                  <div className="flex items-start mb-4">
                    <MapPin className="h-5 w-5 text-blue-600 mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-gray-900">Address</h3>
                      <p className="text-gray-600">
                        315 W Main St<br />
                        Tavares, FL 32778
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start mb-4">
                    <Phone className="h-5 w-5 text-blue-600 mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-gray-900">Phone</h3>
                      <p className="text-gray-600">(352) 742-4100</p>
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
                  The Lake County Clerk{"'"}s Office maintains records of all surplus funds from tax deed sales. 
                  We work directly with their office to ensure proper claim filing and expedited processing.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Why Choose Our Services?</h3>
                <div className="space-y-4">
                  {[
                    "No upfront fees - contingency basis only",
                    "Specialized knowledge of Lake County procedures", 
                    "Direct relationships with county officials",
                    "Proven track record in high-value recoveries",
                    "Understanding of lakefront property valuations",
                    "Experience with vacation home surplus recovery"
                  ].map((benefit) => (
                    <div key={benefit} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 p-6 bg-blue-50 rounded-lg">
                  <h4 className="font-semibold text-blue-900 mb-2">Lake County Specialization</h4>
                  <p className="text-blue-800 text-sm">
                    Our team has specific experience with Lake County{"'"}s rapidly appreciating real estate market, 
                    lakefront properties, and growing communities. We understand the unique aspects of surplus 
                    recovery in this dynamic county and maintain direct relationships with the 
                    Clerk{"'"}s Office for efficient processing.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Lake County Chain of Lakes & Retirement Market Economic Factors */}
        <section className="py-16 sm:py-24 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Lake County Chain of Lakes Market Insights
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Understanding Central Florida&apos;s lakes region and retirement community dynamics affecting waterfront property values and surplus fund opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Major Economic Drivers & Natural Assets</h3>
                <div className="space-y-4">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Harris Chain of Lakes Recreation</h4>
                    <p className="text-gray-600">Florida&apos;s premier bass fishing destination with interconnected lakes creating extensive waterfront property markets, lakefront communities, and substantial surplus potential from recreational properties.</p>
                  </div>
                  
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Mount Dora Historic Tourism</h4>
                    <p className="text-gray-600">Charming antique capital with festivals, arts events, and historic downtown attracting visitors and supporting unique commercial properties and bed-and-breakfast developments.</p>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Villages of Lake-Sumter Master Community</h4>
                    <p className="text-gray-600">America&apos;s premier active adult community spanning into Lake County, creating massive retirement property markets and golf course developments with significant property values.</p>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Leesburg Regional Medical & Healthcare Hub</h4>
                    <p className="text-gray-600">Major healthcare employer and regional medical center supporting healthcare-related employment and residential developments throughout the lakes region.</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Lakes & Retirement Market Legal Requirements</h3>
                <div className="space-y-4">
                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Florida Statute 197.582</h4>
                    <p className="text-gray-600">Lake County must return surplus funds to rightful owners. Chain of lakes properties and retirement communities create diverse surplus opportunities from waterfront and recreational properties.</p>
                  </div>

                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Tavares Filing Procedures</h4>
                    <p className="text-gray-600">The county seat handles surplus claims with procedures adapted for lakefront properties, retirement communities, and recreational developments throughout the chain of lakes region.</p>
                  </div>

                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Waterfront Property Rights</h4>
                    <p className="text-gray-600">Lakefront properties may have riparian rights, dock permits, boat access agreements, and lake usage rights that must be considered in surplus fund calculations and recovery procedures.</p>
                  </div>

                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Retirement Community Assessments</h4>
                    <p className="text-gray-600">Active adult and retirement communities often have special assessments, amenity fees, and community development district bonds affecting surplus fund recovery timing and calculations.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Market Statistics & Trends */}
        <section className="py-16 bg-gray-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Chain of Lakes Property Market Trends
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                How Central Florida&apos;s chain of lakes and retirement communities influence property sales and surplus fund availability.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-orange-600 mb-2">$25K - $85K</div>
                <p className="text-gray-600 font-medium">Typical Surplus Range</p>
                <p className="text-sm text-gray-500 mt-2">Lakefront and retirement properties</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-orange-600 mb-2">1,000+</div>
                <p className="text-gray-600 font-medium">Named Lakes</p>
                <p className="text-sm text-gray-500 mt-2">Chain of lakes system</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-orange-600 mb-2">367K+</div>
                <p className="text-gray-600 font-medium">County Population</p>
                <p className="text-sm text-gray-500 mt-2">Growing retirement community</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm text-center">
                <div className="text-2xl font-bold text-orange-600 mb-2">1887</div>
                <p className="text-gray-600 font-medium">County Established</p>
                <p className="text-sm text-gray-500 mt-2">Historic lakes region</p>
              </div>
            </div>
          </div>
        </section>

        {/* Neighborhood-Specific Information */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Lake County Communities We Serve
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Each area in Lake County has unique characteristics affecting surplus fund recovery potential.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Clermont</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Rolling hills and chain of lakes views</li>
                  <li>• Proximity to Disney World and theme parks</li>
                  <li>• Growing residential and vacation rentals</li>
                  <li>• Historic downtown and lakefront properties</li>
                  <li>• Popular with tourists and new residents</li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Leesburg</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• County&apos;s largest city on Harris Chain of Lakes</li>
                  <li>• Historic downtown and waterfront district</li>
                  <li>• Proximity to The Villages retirement community</li>
                  <li>• Mix of established and new lakefront developments</li>
                  <li>• Commercial and retail centers</li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Mount Dora</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Charming antique capital with arts scene</li>
                  <li>• Historic downtown and lakefront on Lake Dora</li>
                  <li>• Bed-and-breakfast and boutique hotels</li>
                  <li>• Popular tourist destination year-round</li>
                  <li>• Unique historic properties and developments</li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Eustis</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Historic lakefront city on Lake Eustis</li>
                  <li>• Antique district and state parks access</li>
                  <li>• Mix of historic homes and modern developments</li>
                  <li>• Waterfront properties with lake access</li>
                  <li>• Established residential neighborhoods</li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Tavares</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• County seat - &quot;America&apos;s Seaplane City&quot;</li>
                  <li>• Historic downtown and seaplane base</li>
                  <li>• Government offices and civic properties</li>
                  <li>• Lakefront properties and recreational access</li>
                  <li>• Mix of residential and commercial developments</li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Groveland</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Small lakefront community with natural beauty</li>
                  <li>• Lake access and waterfront properties</li>
                  <li>• Proximity to The Villages retirement area</li>
                  <li>• Established neighborhoods and lake homes</li>
                  <li>• Rural character with modern amenities</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 sm:py-24 bg-gray-50">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Lake County Surplus Funds FAQ
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Common questions about surplus funds recovery in Lake County, Florida.
              </p>
            </div>

            <div className="space-y-8">
              {[
                {
                  question: "How long do I have to claim surplus funds in Lake County?",
                  answer: "In Lake County, you typically have 3 years from the date of the tax deed sale to claim surplus funds. For foreclosure surplus, the deadline is usually 60 days from the sale date. These deadlines are strictly enforced, so immediate action is essential."
                },
                {
                  question: "Where is the Lake County Clerk{\"'\"}s Office located?",
                  answer: "The Lake County Clerk{\"'\"}s Office is located at 315 W Main St, Tavares, FL 32778. They handle surplus funds from tax deed sales in Lake County. Their phone number is (352) 742-4100, and they{\"'\"}re open Monday through Friday, 8:00 AM to 5:00 PM."
                },
                {
                  question: "What types of properties generate surplus funds in Lake County?",
                  answer: "In Lake County, surplus funds commonly come from residential properties in Clermont, Leesburg, Mount Dora, and Eustis, lakefront properties on the county{\"'\"}s numerous lakes, vacation homes, commercial properties, and condominiums. Lakefront and vacation properties often generate higher surplus amounts."
                },
                {
                  question: "How much are typical surplus amounts in Lake County?", 
                  answer: "Surplus amounts in Lake County vary widely, typically ranging from $2,000 to $75,000 or more. Due to rapid property appreciation, especially in areas near Orlando and lakefront locations, surplus amounts tend to be higher than in many other Florida counties."
                },
                {
                  question: "Do you charge upfront fees for Lake County surplus recovery?",
                  answer: "No, we work on a contingency basis for all Lake County surplus recovery cases. You pay nothing unless we successfully recover your funds. Our fee is only collected when you receive your money, ensuring our interests are aligned with yours."
                },
                {
                  question: "What makes Lake County surplus recovery unique?",
                  answer: "Lake County has experienced rapid growth and property appreciation, especially in areas like Clermont near theme parks and lakefront communities throughout the county. This growth results in substantial surplus amounts when properties are sold at tax deed auctions, often exceeding the original tax debt by significant margins."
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
                Recover Your Lake County Surplus Funds
              </h2>
              <p className="mt-6 text-lg leading-8 text-blue-100 mb-8">
                Don{"'"}t let deadlines pass! Our Lake County specialists are ready to help you recover surplus funds from tax deed sales and foreclosures. Free consultation and no upfront fees.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="cta" asChild>
                  <Link href="/eligibility-checker">
                    Check Eligibility Now
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="phone" asChild>
                  <Link href="/contact">
                    Get Free Consultation
                  </Link>
                </Button>
              </div>

              <p className="mt-6 text-sm text-blue-200">
                Serving Clermont, Leesburg, Mount Dora, Eustis, and all of Lake County • No upfront fees • Licensed professionals
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}