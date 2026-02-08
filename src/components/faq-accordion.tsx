"use client"

import * as React from "react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

interface FAQ {
  question: string
  answer: string
}

interface FAQCategory {
  title: string
  faqs: FAQ[]
}

interface FAQAccordionProps {
  categories: FAQCategory[]
}

export function FAQAccordion({ categories }: FAQAccordionProps) {
  return (
    <div className="space-y-16">
      {categories.map((category) => (
        <div key={category.title}>
          <h2 className="text-2xl font-bold text-gray-900 mb-8 pb-4 border-b border-gray-200">
            {category.title}
          </h2>
          <Accordion type="single" collapsible className="space-y-4">
            {category.faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`${category.title}-${index}`}
                className="bg-gray-50 px-6 rounded-lg border-0"
              >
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
  )
}
