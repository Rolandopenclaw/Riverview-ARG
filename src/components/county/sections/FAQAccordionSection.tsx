"use client"

import { useState } from "react"
import FAQLayout from "@/components/layout/FAQLayout"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import LegalReferenceCard from "@/components/county/sidebar/LegalReferenceCard"
import RelatedResourcesCard from "@/components/county/sidebar/RelatedResourcesCard"
import { CountyData, generateCountyFAQs } from "@/lib/counties-data"

interface FAQAccordionSectionProps {
  county: CountyData
}

export function FAQAccordionSection({ county }: FAQAccordionSectionProps) {
  const faqs = generateCountyFAQs(county)

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <header className="text-center mb-12 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-slate-500 leading-relaxed">
            Get answers to common questions about unclaimed property recovery in {county.name}
          </p>
        </header>

        {/* Two Column Layout (65/35) */}
        <FAQLayout
          mainContent={
            /* Main Content (65%) - FAQ Accordion */
            <div className="space-y-4">
              <Accordion type="multiple" className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem
                    key={index}
                    value={`item-${index}`}
                    className="border border-slate-200 rounded-md overflow-hidden transition-colors duration-200 hover:border-blue-600"
                  >
                    <AccordionTrigger className="w-full px-6 py-5 text-left bg-white text-base font-semibold text-slate-900 hover:bg-slate-50 hover:no-underline">
                      <span>{faq.question}</span>
                      <svg className="w-5 h-5 text-slate-500 transition-transform duration-200 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </AccordionTrigger>
                    <AccordionContent className="bg-slate-50">
                      <div className="px-6 pb-6 pt-0">
                        <p className="text-sm text-slate-500 leading-relaxed m-0">
                          {faq.answer}
                        </p>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          }
          sidebarContent={
            /* Sidebar (35%) - Legal Reference + Related Resources */
            <div className="space-y-6">
              <LegalReferenceCard county={county} />
              <RelatedResourcesCard />
            </div>
          }
        />
      </div>
    </section>
  )
}
