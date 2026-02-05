import { Metadata } from "next"
import { generateSEO } from "@/lib/seo"
import { calculateReadingTime } from "@/lib/reading-time"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ReadingTime } from "@/components/ui/reading-time"
import { ArrowRight, Phone } from "lucide-react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export const metadata: Metadata = generateSEO({
  title: "Frequently Asked Questions - Surplus Funds Recovery in Florida",
  description: "Get answers to common questions about surplus funds recovery in Florida. Learn about the process, fees, timelines, and eligibility for tax deed and foreclosure surplus recovery.",
  path: "/faq",
  keywords: [
    "surplus funds FAQ",
    "florida surplus recovery questions",
    "tax deed surplus questions",
    "foreclosure surplus FAQ",
    "surplus funds recovery help"
  ]
})

const faqCategories = [
  {
    title: "General Questions",
    faqs: [
      {
        question: "What are surplus funds?",
        answer: "Surplus funds are excess money left over after a property is sold at a tax deed sale or foreclosure auction for more than what was owed in taxes, liens, mortgage debt, and associated fees. This excess money rightfully belongs to the former property owner."
      },
      {
        question: "How do I know if I'm owed surplus funds?",
        answer: "You may be owed surplus funds if your property was sold at a tax deed sale or foreclosure auction and the sale price exceeded the amount owed. Our free eligibility check can quickly determine if you have a valid claim."
      },
      {
        question: "How much could I be owed?",
        answer: "Surplus amounts vary widely, from hundreds to tens of thousands of dollars. The amount depends on your property's sale price versus what was owed in taxes, liens, or mortgage debt. We've helped clients recover anywhere from $1,000 to over $100,000."
      },
      {
        question: "Is there a deadline to claim surplus funds?",
        answer: "Yes, there are strict deadlines that vary by county, typically ranging from 2-4 years from the sale date. These deadlines are firm and missing them means losing your right to recover the funds permanently. Don't wait - contact us immediately if you think you may be owed surplus funds."
      }
    ]
  },
  {
    title: "Our Services & Process",
    faqs: [
      {
        question: "What are your fees?",
        answer: "We work on a contingency basis - you pay nothing upfront. Our fee is only collected when we successfully recover your surplus funds. The specific percentage will be clearly outlined in your service agreement before we begin work on your case."
      },
      {
        question: "How long does the recovery process take?",
        answer: "Most surplus recovery cases are completed within 60-90 days from start to finish. However, the timeline can vary depending on county procedures, case complexity, and whether there are multiple claimants involved."
      },
      {
        question: "What documents do I need to provide?",
        answer: "You'll need basic property information (address, approximate sale date), valid identification, and any property documents you may have. We handle obtaining most of the required documentation from county records."
      },
      {
        question: "Do you guarantee recovery of my surplus funds?",
        answer: "While we work diligently to recover surplus funds for all eligible clients, we cannot guarantee specific results. Success depends on various factors including property records, county procedures, and legal requirements that are beyond our control."
      }
    ]
  },
  {
    title: "Eligibility & Requirements", 
    faqs: [
      {
        question: "Who is eligible for surplus funds recovery?",
        answer: "To be eligible, you must have been the legal owner of the property at the time of sale, the property must have been sold for more than what was owed, and the claim must be filed within the statutory deadline. We can quickly assess your eligibility with our free evaluation."
      },
      {
        question: "What if I wasn't the original owner of the property?",
        answer: "You may still be eligible if you legally owned the property at the time of the sale. This includes properties you inherited, purchased, or acquired through other legal means. We can help determine your eligibility regardless of how you obtained ownership."
      },
      {
        question: "Can I claim surplus funds if I filed bankruptcy?",
        answer: "Bankruptcy doesn't automatically disqualify you from surplus recovery, but it can complicate the process. We have experience handling surplus claims involving bankruptcy situations and can help navigate any additional requirements."
      },
      {
        question: "What if there are multiple claimants?",
        answer: "When multiple parties have potential claims to surplus funds, the process becomes more complex. We have experience coordinating with other claimants and ensuring our clients receive their rightful share according to legal priority and property ownership records."
      }
    ]
  },
  {
    title: "Legal & Compliance",
    faqs: [
      {
        question: "Are you a law firm?",
        answer: "No, Riverview Assets Recovery is not a law firm and we do not provide legal advice. We are a professional service company that specializes in surplus funds recovery procedures. If you need legal advice, we recommend consulting with a qualified attorney."
      },
      {
        question: "Are you affiliated with the government or courts?",
        answer: "No, we are an independent service provider and are not affiliated with any government agency, court system, or county office. We work as your representative to navigate the surplus recovery process with the appropriate authorities."
      },
      {
        question: "Is this legitimate or a scam?",
        answer: "Surplus funds recovery is a legitimate process established by Florida law. However, there are scams in this industry. We are a legitimate business with transparent processes, contingency-based pricing, and clear communication throughout the process."
      },
      {
        question: "Can I file the claim myself?",
        answer: "Yes, property owners can file surplus claims independently. However, the process involves complex legal requirements, strict deadlines, and detailed county-specific procedures that most people find challenging to navigate alone. Our expertise helps maximize success and minimize delays."
      }
    ]
  },
  {
    title: "Specific Situations",
    faqs: [
      {
        question: "What's the difference between tax deed and foreclosure surplus?",
        answer: "Tax deed surplus comes from properties sold at tax deed sales for unpaid taxes, while foreclosure surplus comes from properties sold at foreclosure auctions for unpaid mortgage debt. Both types of sales can generate surplus funds if the sale price exceeds what was owed."
      },
      {
        question: "What if my property was sold years ago?",
        answer: "You may still be eligible if the sale was within the statutory deadline period (typically 2-4 years, varying by county). Even older sales may qualify in certain circumstances. Our eligibility check can quickly determine if your case is still viable."
      },
      {
        question: "What if I live out of state?",
        answer: "Living outside Florida doesn't disqualify you from surplus recovery. We handle cases for clients nationwide who previously owned Florida property. We can manage the entire process remotely and keep you updated throughout."
      },
      {
        question: "What if my claim is denied?",
        answer: "If a claim is initially denied, we review the denial reasons and, if appropriate, file appeals or work to address any issues. Our experience with county procedures helps minimize denials through proper initial filing."
      }
    ]
  },
  {
    title: "Working with Riverview Assets Recovery",
    faqs: [
      {
        question: "Why should I choose your company?",
        answer: "We offer no upfront fees, experienced expertise in Florida surplus recovery, transparent communication, and coverage across all 67 Florida counties. Our contingency-based pricing means we're motivated to maximize your recovery."
      },
      {
        question: "How do I get started?",
        answer: "Start with our free eligibility check, which takes just 2 minutes. If you're eligible, we'll provide a detailed explanation of your case and our services. There's no obligation and no cost for the initial assessment."
      },
      {
        question: "How will you communicate with me during the process?",
        answer: "We provide regular updates via phone, email, or text based on your preferences. You'll be informed of all major developments, and you can contact us anytime with questions about your case status."
      },
      {
        question: "What happens after you recover my surplus funds?",
        answer: "Once surplus funds are recovered, they are disbursed according to county procedures. Our fee is deducted from the recovery amount, and you receive the remaining funds. We provide complete documentation of the recovery and disbursement process."
      }
    ]
  }
]

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqCategories.flatMap(category => 
    category.faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  )
}

export default function FAQPage() {
  // Calculate reading time for all FAQ content
  const allFAQContent = faqCategories.flatMap(category =>
    category.faqs.map(faq => `${faq.question} ${faq.answer}`).join(' ')
  ).join(' ')
  const readingTime = calculateReadingTime(allFAQContent)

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
                Frequently Asked Questions
              </h1>
              <div className="mt-4 flex items-center justify-center gap-4 text-blue-100">
                <ReadingTime readingTime={readingTime} className="text-sm" />
              </div>
              <p className="mt-6 text-lg leading-8 text-blue-100">
                Get answers to common questions about surplus funds recovery in Florida.
                Can&apos;t find what you&apos;re looking for? Contact us for personalized help.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ Categories */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="space-y-16">
              {faqCategories.map((category) => (
                <div key={category.title}>
                  <h2 className="text-2xl font-bold text-gray-900 mb-8 pb-4 border-b border-gray-200">
                    {category.title}
                  </h2>
                  <Accordion type="single" collapsible className="space-y-4">
                    {category.faqs.map((faq, index) => (
                      <AccordionItem key={index} value={`${category.title}-${index}`} className="bg-gray-50 px-6 rounded-lg border-0">
                        <AccordionTrigger className="text-lg font-semibold text-gray-900 hover:text-blue-700 hover:no-underline">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-gray-700 leading-relaxed">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="py-16 bg-gray-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Still Have Questions?
              </h2>
              <p className="text-gray-600 mb-8">
                Our surplus recovery experts are here to help with personalized answers to your specific situation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="cta" asChild>
                  <Link href="/eligibility-checker">
                    Free Eligibility Check
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="phone" size="lg" asChild>
                  <Link href="tel:+1-813-444-4241">
                    <Phone className="mr-2 h-4 w-4" />
                    Call (813) 444-4241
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
                Ready to Recover Your Surplus Funds?
              </h2>
              <p className="mt-6 text-lg leading-8 text-blue-100 mb-8">
                Don&apos;t let deadlines pass. Our free eligibility check takes just 2 minutes 
                and could reveal thousands of dollars you&apos;re owed.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="cta" asChild>
                  <Link href="/eligibility-checker">
                    Start Free Assessment
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="phone" asChild>
                  <Link href="/contact">
                    Contact Our Experts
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