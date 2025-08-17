import Link from "next/link"
import { Button } from "@/components/ui/button"
import { 
  Phone, 
  DollarSign, 
  FileText, 
  Users, 
  Shield,
  ArrowRight,
  Star
} from "lucide-react"

const benefits = [
  {
    icon: DollarSign,
    title: "No Upfront Fees",
    description: "We only get paid when you get paid. Our fees are contingency-based."
  },
  {
    icon: FileText,
    title: "Complete Documentation",
    description: "We handle all paperwork and filing requirements for your claim."
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Our experienced team knows Florida surplus recovery inside and out."
  },
  {
    icon: Shield,
    title: "Transparent Process",
    description: "You'll know exactly what's happening every step of the way."
  }
]

const steps = [
  {
    step: "01",
    title: "Free Eligibility Check",
    description: "We review your property details and determine if you're owed surplus funds."
  },
  {
    step: "02", 
    title: "Document Retrieval",
    description: "We obtain all necessary court documents and sale records from the county."
  },
  {
    step: "03",
    title: "Claim Filing",
    description: "We prepare and file your complete claim package with proper documentation."
  },
  {
    step: "04",
    title: "Funds Recovery",
    description: "Upon approval, surplus funds are disbursed directly to you."
  }
]

const testimonials = [
  {
    name: "Sarah M.",
    location: "Miami-Dade County",
    amount: "$23,500",
    quote: "I had no idea I was owed surplus funds. Riverview made the process simple and recovered money I never knew existed."
  },
  {
    name: "Robert K.",
    location: "Pinellas County", 
    amount: "$41,200",
    quote: "Professional service from start to finish. They handled everything and kept me informed throughout the process."
  },
  {
    name: "Maria L.",
    location: "Orange County",
    amount: "$18,750",
    quote: "After losing my home to foreclosure, this recovery helped me get back on my feet. Thank you!"
  }
]

const faqs = [
  {
    question: "What are surplus funds?",
    answer: "Surplus funds are excess money left over after a property is sold at a tax deed sale or foreclosure auction for more than what was owed in taxes, liens, or mortgage debt."
  },
  {
    question: "How much could I be owed?",
    answer: "Surplus amounts vary widely, from hundreds to tens of thousands of dollars, depending on your property's sale price versus what was owed."
  },
  {
    question: "What are your fees?",
    answer: "We work on a contingency basis - you pay nothing upfront. Our fee is only collected when we successfully recover your surplus funds."
  },
  {
    question: "How long does the process take?", 
    answer: "Most surplus recovery cases are completed within 60-90 days, though complex cases may take longer depending on county procedures."
  }
]

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-900 to-blue-700 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Recover Your Surplus Funds After a Tax Auction or Foreclosure
            </h1>
            <p className="mt-6 text-lg leading-8 text-blue-100">
              Professional surplus funds recovery services in Florida. We help former property owners 
              recover surplus funds from tax deed sales and foreclosures across all 67 counties.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Button size="lg" asChild className="bg-white text-blue-900 hover:bg-gray-100">
                <Link href="/eligibility-checker">
                  Check Eligibility Free
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild className="border-white text-white hover:bg-white hover:text-blue-900">
                <Link href="tel:+1-XXX-XXX-XXXX">
                  <Phone className="mr-2 h-4 w-4" />
                  Call Now
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 sm:py-32 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Why Choose Riverview Assets Recovery?
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              We&apos;re committed to recovering what&apos;s rightfully yours with complete transparency and professionalism.
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-4">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="flex flex-col">
                  <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                    <benefit.icon className="h-5 w-5 flex-none text-blue-600" aria-hidden="true" />
                    {benefit.title}
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                    <p className="flex-auto">{benefit.description}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 sm:py-32 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              How It Works
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Our simple 4-step process to recover your surplus funds
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <div className="grid max-w-xl grid-cols-1 gap-y-16 lg:max-w-none lg:grid-cols-4 lg:gap-x-8">
              {steps.map((step) => (
                <div key={step.step} className="relative">
                  <div className="text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white font-bold text-lg">
                      {step.step}
                    </div>
                    <h3 className="mt-6 text-lg font-semibold leading-8 tracking-tight text-gray-900">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-base leading-7 text-gray-600">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-16 text-center">
            <Button size="lg" asChild>
              <Link href="/how-it-works">
                Learn More About Our Process
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 sm:py-32 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Success Stories
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              See how we&apos;ve helped Florida property owners recover their surplus funds
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <article key={testimonial.name} className="flex flex-col items-start">
                <div className="flex items-center gap-x-1 text-xs">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <div className="relative mt-8 flex items-center gap-x-4">
                  <div className="text-sm leading-6">
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-gray-600">{testimonial.location}</p>
                    <p className="font-bold text-green-600">{testimonial.amount} recovered</p>
                  </div>
                </div>
                <blockquote className="mt-4 text-gray-600">
                  <p>&ldquo;{testimonial.quote}&rdquo;</p>
                </blockquote>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 sm:py-32 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
            <dl className="space-y-8">
              {faqs.map((faq) => (
                <div key={faq.question}>
                  <dt className="text-lg font-semibold leading-7 text-gray-900">
                    {faq.question}
                  </dt>
                  <dd className="mt-2 text-base leading-7 text-gray-600">
                    {faq.answer}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="mt-16 text-center">
            <Button variant="outline" asChild>
              <Link href="/faq">View All FAQs</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-900 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to Recover Your Surplus Funds?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-blue-100">
              Don&apos;t let your money sit unclaimed. Our free eligibility check takes just 2 minutes 
              and could reveal thousands of dollars you&apos;re owed.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Button size="lg" asChild className="bg-white text-blue-900 hover:bg-gray-100">
                <Link href="/eligibility-checker">
                  Start Free Eligibility Check
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild className="border-white text-white hover:bg-white hover:text-blue-900">
                <Link href="/contact">
                  Contact Us Today
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
