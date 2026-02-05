/**
 * Enhanced FAQ Accordion Component
 *
 * Provides:
 * - Collapsible FAQ sections for better UX
 * - Schema.org FAQPage markup
 * - Organized by categories
 * - Optimized for LLM understanding (clear Q&A structure)
 */

"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"

export interface FAQItem {
  question: string
  answer: string
}

export interface FAQCategory {
  title: string
  faqs: FAQItem[]
}

interface FAQAccordionProps {
  categories: FAQCategory[]
  className?: string
}

/**
 * Generate Schema.org FAQPage markup for FAQs
 */
export function generateFAQSchema(faqs: FAQItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

export function FAQAccordion({ categories, className = "" }: FAQAccordionProps) {
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({})

  // Generate schema from all FAQs
  const allFaqs = categories.flatMap((category) => category.faqs)
  const faqSchema = generateFAQSchema(allFaqs)

  const toggleItem = (categoryTitle: string, index: number) => {
    const key = `${categoryTitle}-${index}`
    setOpenItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className={`space-y-8 ${className}`}>
        {categories.map((category) => (
          <div key={category.title}>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-blue-600">
              {category.title}
            </h2>

            <div className="space-y-4">
              {category.faqs.map((faq, index) => {
                const key = `${category.title}-${index}`
                const isOpen = openItems[key] || false

                return (
                  <div
                    key={index}
                    className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-150 ease-out"
                  >
                    <button
                      onClick={() => toggleItem(category.title, index)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between bg-white hover:bg-gray-50 transition-colors min-h-[44px]"
                      aria-expanded={isOpen}
                    >
                      <h3 className="text-lg font-semibold text-gray-900 pr-4">
                        {faq.question}
                      </h3>
                      <div className="flex-shrink-0 p-1 -m-1 rounded hover:bg-gray-100 transition-colors">
                        {isOpen ? (
                          <ChevronUp className="h-6 w-6 text-blue-600" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-6 w-6 text-blue-600" aria-hidden="true" />
                        )}
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                        <p className="text-gray-700 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

/**
 * Default FAQ categories for surplus recovery
 */
export const DEFAULT_SURPLUS_RECOVERY_FAQS: FAQCategory[] = [
  {
    title: "General Questions",
    faqs: [
      {
        question: "What are surplus funds?",
        answer: "Surplus funds are excess money left over after a property is sold at a tax deed sale or foreclosure auction for more than what was owed in taxes, liens, mortgage debt, and associated fees. This excess money rightfully belongs to the former property owner.",
      },
      {
        question: "How do I know if I'm owed surplus funds?",
        answer: "You may be owed surplus funds if your property was sold at a tax deed sale or foreclosure auction and the sale price exceeded the amount owed. Our free eligibility check can quickly determine if you have a valid claim.",
      },
      {
        question: "How much could I be owed?",
        answer: "Surplus amounts vary widely, from hundreds to tens of thousands of dollars. The amount depends on your property's sale price versus what was owed in taxes, liens, or mortgage debt. We've helped clients recover anywhere from $1,000 to over $100,000.",
      },
      {
        question: "Is there a deadline to claim surplus funds?",
        answer: "Yes, there are strict deadlines that vary by county and state. In Florida, you typically have 2-4 years from the sale date. These deadlines are firm and missing them means losing your right to recover the funds permanently. Don't wait - contact us immediately if you think you may be owed surplus funds.",
      },
    ],
  },
  {
    title: "Our Services & Process",
    faqs: [
      {
        question: "What are your fees?",
        answer: "We work on a contingency basis - you pay nothing upfront. Our fee is only collected when we successfully recover your surplus funds. The specific percentage will be clearly outlined in your service agreement before we begin work on your case.",
      },
      {
        question: "How long does the recovery process take?",
        answer: "Most surplus recovery cases are completed within 60-90 days from start to finish. However, the timeline can vary depending on county procedures, case complexity, and whether there are multiple claimants involved.",
      },
      {
        question: "What documents do I need to provide?",
        answer: "You'll need basic property information (address, approximate sale date), valid identification, and any property documents you may have. We handle obtaining most of the required documentation from county records.",
      },
      {
        question: "Do you guarantee recovery of my surplus funds?",
        answer: "While we work diligently to recover surplus funds for all eligible clients, we cannot guarantee specific results. Success depends on various factors including property records, county procedures, and legal requirements that are beyond our control.",
      },
    ],
  },
  {
    title: "Eligibility & Requirements",
    faqs: [
      {
        question: "Who is eligible for surplus funds recovery?",
        answer: "To be eligible, you must have been the legal owner of the property at the time of sale, the property must have been sold for more than what was owed, and the claim must be filed within the statutory deadline. We can quickly assess your eligibility with our free evaluation.",
      },
      {
        question: "What if I wasn't the original owner of the property?",
        answer: "You may still be eligible if you legally owned the property at the time of the sale. This includes properties you inherited, purchased, or acquired through other legal means. We can help determine your eligibility regardless of how you obtained ownership.",
      },
      {
        question: "Can I claim surplus funds if I filed bankruptcy?",
        answer: "Bankruptcy doesn't automatically disqualify you from surplus recovery, but it can complicate the process. We have experience handling surplus claims involving bankruptcy situations and can help navigate any additional requirements.",
      },
      {
        question: "What if there are multiple claimants?",
        answer: "When multiple parties have potential claims to surplus funds, the process becomes more complex. We have experience coordinating with other claimants and ensuring our clients receive their rightful share according to legal priority and property ownership records.",
      },
    ],
  },
]
