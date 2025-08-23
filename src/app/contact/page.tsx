import { Metadata } from "next"
import { generateSEO } from "@/lib/seo"
import { ContactForm } from "@/components/forms/contact-form"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

export const metadata: Metadata = generateSEO({
  title: "Contact Us - Riverview Assets Recovery",
  description: "Get in touch with our surplus funds recovery experts. Free consultation for Florida property owners seeking to recover surplus funds from tax sales and foreclosures.",
  path: "/contact",
  keywords: [
    "contact surplus recovery",
    "florida surplus funds help",
    "tax deed surplus consultation",
    "foreclosure surplus contact"
  ]
})

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    details: "(813) 444-4241",
    description: "Call us for immediate assistance"
  },
  {
    icon: Mail,
    title: "Email",
    details: "contact@florida.riverviewassetsrecoverygroup.com",
    description: "Send us your questions anytime"
  },
  {
    icon: MapPin,
    title: "Service Area",
    details: "All 67 Florida Counties",
    description: "We serve the entire state of Florida"
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: "Mon-Fri: 9AM-6PM EST",
    description: "Saturday consultations available"
  }
]

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "name": "Contact Riverview Assets Recovery",
  "description": "Contact information for surplus funds recovery services in Florida",
  "url": "https://florida.riverviewassetsrecoverygroup.com/contact/",
  "mainEntity": {
    "@type": "Organization",
    "name": "Riverview Assets Recovery",
    "telephone": "+1-813-444-4241",
    "email": "contact@florida.riverviewassetsrecoverygroup.com",
    "address": {
      "@type": "PostalAddress",
      "addressRegion": "FL",
      "addressCountry": "US"
    },
    "areaServed": {
      "@type": "State",
      "name": "Florida"
    }
  }
}

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-900 to-blue-700 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Contact Our Surplus Recovery Experts
              </h1>
              <p className="mt-6 text-lg leading-8 text-blue-100">
                Ready to recover your surplus funds? Get in touch with our experienced team for a free consultation 
                about your Florida property surplus recovery case.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Info Section */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Get In Touch
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Multiple ways to reach us for your surplus funds recovery needs.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {contactInfo.map((info) => (
                <div key={info.title} className="text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                    <info.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-gray-900">{info.title}</h3>
                  <p className="mt-2 text-base font-medium text-blue-600">{info.details}</p>
                  <p className="mt-1 text-sm text-gray-600">{info.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Form Section */}
        <section className="py-16 bg-gray-50">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Send Us a Message
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Fill out the form below and we&apos;ll get back to you within 24 hours to discuss your surplus recovery case.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-lg p-8">
              <ContactForm />
            </div>
          </div>
        </section>

        {/* FAQ Preview Section */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Common Questions
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Quick answers to frequently asked questions about surplus funds recovery.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  How much do you charge?
                </h3>
                <p className="text-gray-600">
                  We work on a contingency basis - you pay nothing upfront. Our fee is only collected when we successfully recover your surplus funds.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  How long does the process take?
                </h3>
                <p className="text-gray-600">
                  Most cases are completed within 60-90 days, though timeline can vary based on county procedures and case complexity.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Do you work in my county?
                </h3>
                <p className="text-gray-600">
                  Yes! We provide surplus recovery services in all 67 Florida counties and are familiar with each county&apos;s specific procedures.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  What if I&apos;m not eligible?
                </h3>
                <p className="text-gray-600">
                  Our free eligibility check will determine if you have a valid claim. If not eligible, there&apos;s no cost or obligation to you.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}