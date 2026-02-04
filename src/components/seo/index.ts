/**
 * SEO Components Index
 *
 * Exports all LLM and SEO optimization components for easy importing
 */

export { Breadcrumbs, generateCountyBreadcrumbs, generateStateBreadcrumbs, generateServiceBreadcrumbs } from './Breadcrumbs'
export type { BreadcrumbItem } from './Breadcrumbs'

export { FAQAccordion, DEFAULT_SURPLUS_RECOVERY_FAQS, generateFAQSchema } from './FAQAccordion'
export type { FAQItem, FAQCategory } from './FAQAccordion'

export { StateComparisonTable, TwoStateComparison } from './StateComparisonTable'

export {
  RelatedCounties,
  NeighboringCounties,
  PopularCounties,
  RegionalCounties
} from './RelatedCounties'
export type { CountyLink, RegionData } from './RelatedCounties'
