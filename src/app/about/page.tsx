import { Metadata } from "next"
import { generateSEO } from "@/lib/seo"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { 
  GraduationCap, 
  TrendingUp, 
  Code, 
  Users, 
  Shield, 
  Heart,
  CheckCircle,
  ArrowRight,
  Linkedin
} from "lucide-react"

export const metadata: Metadata = generateSEO({
  title: "About Chris Njonjo & Riverview Assets Recovery",
  description: "Learn about Chris Njonjo, founder of Riverview Assets Recovery. Real estate investor and technology expert dedicated to helping Florida property owners recover surplus funds with integrity and transparency.",
  path: "/about",
  keywords: [
    "Chris Njonjo",
    "Riverview Assets Recovery founder",
    "surplus funds recovery expert",
    "Florida real estate professional",
    "technology entrepreneur"
  ]
})

const journey = [
  {
    icon: Heart,
    title: "Personal Journey",
    period: "Foundation",
    description: "Background in medicine instilled a deep commitment to helping others and making a positive impact in people's lives. This caring approach and desire to serve the community remains central to everything we do."
  },
  {
    icon: TrendingUp,
    title: "Real Estate Transition",
    period: "Career Evolution", 
    description: "Inspired by Rich Dad Poor Dad by Robert Kiyosaki, transitioned into real estate investing with a focus on helping homeowners and families reclaim value through ethical, transparent, and impactful investing."
  },
  {
    icon: Code,
    title: "Technology Mastery",
    period: "Current Expertise",
    description: "Self-taught data analyst and automation engineer with hands-on skills in n8n, Make (Integromat), JavaScript, and workflow automation tools. Uses technology to streamline processes and scale businesses efficiently."
  }
]

const values = [
  {
    icon: Users,
    title: "Empowering Connections",
    description: "Building networks and relationships that uplift all parties involved."
  },
  {
    icon: Heart,
    title: "Mutual Benefit", 
    description: "Every project we pursue aims to create shared value for everyone."
  },
  {
    icon: GraduationCap,
    title: "Continuous Learning",
    description: "From medicine to investing to coding, we thrive on growth and adaptability."
  },
  {
    icon: Shield,
    title: "Integrity First",
    description: "Transparency and trust are central to how we work with clients and communities."
  }
]

const credentials = [
  "Real Estate Investment Expert", 
  "Data Analysis & Automation Engineer",
  "n8n & Make (Integromat) Specialist",
  "JavaScript Development",
  "Workflow Automation Systems",
  "Florida Property Market Specialist"
]

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "name": "About Riverview Assets Recovery",
  "description": "Learn about Chris Njonjo and Riverview Assets Recovery's mission to help Florida property owners recover surplus funds",
  "url": "https://riverviewassetsrecoverygroup.com/about/",
  "mainEntity": {
    "@type": "Person",
    "name": "Chris Njonjo",
    "jobTitle": "Founder",
    "worksFor": {
      "@type": "Organization",
      "name": "Riverview Assets Recovery"
    },
    "description": "Real estate investor and technology entrepreneur dedicated to helping Florida property owners with surplus funds recovery",
    "sameAs": [
      "https://www.linkedin.com/in/chrisnjonjo/"
    ],
    "knowsAbout": [
      "Surplus Funds Recovery",
      "Real Estate Investment", 
      "Data Analysis",
      "Workflow Automation",
      "Florida Property Law"
    ]
  }
}

export default function AboutPage() {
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
                About Riverview Assets Recovery
              </h1>
              <p className="mt-6 text-lg leading-8 text-blue-100">
                Founded by Chris Njonjo, we combine real estate expertise and cutting-edge technology 
                with a caring, people-first approach to help Florida property owners recover their rightful surplus funds.
              </p>
            </div>
          </div>
        </section>

        {/* Founder Section */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Meet Chris Njonjo, Founder
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                A dedicated entrepreneur whose journey through various fields has shaped a people-first approach 
                to real estate and technology, bringing integrity and innovation to surplus recovery.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24 items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  A Journey Driven by Purpose
                </h3>
                <p className="text-lg text-gray-600 mb-6">
                  Chris Njonjo&apos;s diverse background has shaped his deep commitment to empowering others and making a 
                  positive impact in his community. His experience across different fields has instilled values of caring, 
                  integrity, and a genuine desire to help people improve their lives.
                </p>
                <p className="text-lg text-gray-600 mb-8">
                  Inspired by Robert Kiyosaki&apos;s &quot;Rich Dad Poor Dad,&quot; Chris discovered real estate investing 
                  as a way to create meaningful impact. He focuses on helping homeowners and families reclaim value 
                  through ethical, transparent practices, bringing the same caring approach that has guided his entire journey.
                </p>

                <div className="mb-8">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Key Disciplines & Expertise</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {credentials.map((credential) => (
                      <div key={credential} className="flex items-center">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                        <span className="text-sm text-gray-600">{credential}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <Button asChild>
                    <Link href="/contact">
                      Get In Touch
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button variant="outline" asChild>
                    <a 
                      href="https://www.linkedin.com/in/chrisnjonjo/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center"
                    >
                      <Linkedin className="mr-2 h-4 w-4" />
                      LinkedIn
                    </a>
                  </Button>
                </div>
              </div>

              <div className="space-y-8">
                {journey.map((phase) => (
                  <div key={phase.title} className="flex">
                    <div className="flex-shrink-0">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                        <phase.icon className="h-6 w-6 text-blue-600" />
                      </div>
                    </div>
                    <div className="ml-6">
                      <div className="flex items-center mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{phase.title}</h3>
                        <span className="ml-3 text-sm text-blue-600 font-medium">{phase.period}</span>
                      </div>
                      <p className="text-gray-600">{phase.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 sm:py-24 bg-gray-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Our Core Values
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                The principles that guide every interaction and drive our commitment to client success.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((value) => (
                <div key={value.title} className="text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                    <value.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-gray-900">{value.title}</h3>
                  <p className="mt-2 text-base text-gray-600">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-4xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-8">
                Our Mission
              </h2>
              <div className="text-lg text-gray-600 space-y-6">
                <p>
                  At Riverview Assets Recovery, we believe that every Florida property owner deserves to recover 
                  what&apos;s rightfully theirs. Too many people lose their homes to tax sales or foreclosures without 
                  realizing they may be entitled to surplus funds from those sales.
                </p>
                <p>
                  Our mission is to bridge that gap with transparency, expertise, and technology. We combine 
                  Chris&apos;s caring approach to helping others, real estate investment knowledge, and 
                  automation expertise to create a streamlined, efficient process that serves our clients with integrity.
                </p>
                <p className="text-xl font-semibold text-blue-900">
                  We don&apos;t just recover funds — we restore hope and provide financial relief when it&apos;s needed most.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Trust & Compliance Section */}
        <section className="py-16 sm:py-24 bg-blue-900">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Transparency & Trust
              </h2>
              <p className="mt-6 text-lg leading-8 text-blue-100 mb-8">
                We operate with complete transparency and adhere to all legal and ethical standards.
              </p>
              
              <div className="text-sm text-blue-200 space-y-3">
                <p>
                  <strong className="text-blue-100">IMPORTANT DISCLAIMER:</strong> Riverview Assets Recovery is not a law firm and does not provide legal advice. 
                  We are a professional service company that assists with surplus funds recovery.
                </p>
                <p>
                  Results are not guaranteed. Our fees are contingency-based and only collected upon successful recovery of your surplus funds.
                </p>
                <p>
                  We are fully compliant with TCPA regulations and respect all client privacy and communication preferences.
                </p>
              </div>

              <div className="mt-10">
                <Button size="lg" asChild className="bg-white text-blue-900 hover:bg-gray-100">
                  <Link href="/eligibility-checker">
                    Check Your Eligibility
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}