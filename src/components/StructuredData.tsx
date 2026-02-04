/**
 * Structured Data Component
 *
 * Injects JSON-LD schema markup into the <head> of pages.
 * Usage: <StructuredData data={schemaObject} />
 */

import React from 'react'

interface StructuredDataProps {
  data: Record<string, unknown> | Record<string, unknown>[]
}

export default function StructuredData({ data }: StructuredDataProps) {
  // Handle single schema object or array of schemas
  const schemas = Array.isArray(data) ? data : [data]

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema, null, 2),
          }}
        />
      ))}
    </>
  )
}

/**
 * Helper to generate schema for the main domain homepage
 */
export function MainDomainStructuredData() {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const {
    generateMultiLocationOrganizationSchema,
    generateServiceSchema,
    generateFAQSchema,
    generateHowToSchema,
    DEFAULT_FAQS,
    DEFAULT_HOWTO_STEPS,
  } = require('@/lib/schema')

  const schemas = [
    generateMultiLocationOrganizationSchema(),
    generateServiceSchema(
      'Tax Deed Surplus Recovery',
      'Professional recovery of surplus funds from tax deed sales for former property owners'
    ),
    generateServiceSchema(
      'Foreclosure Surplus Recovery',
      'Professional recovery of surplus funds from foreclosure sales for former property owners'
    ),
    generateFAQSchema(DEFAULT_FAQS),
    generateHowToSchema(
      'How to Recover Surplus Funds',
      'Step-by-step guide to claiming surplus funds from tax deed or foreclosure sales',
      DEFAULT_HOWTO_STEPS
    ),
  ]

  return <StructuredData data={schemas} />
}

/**
 * Helper to generate schema for state subdomain homepages
 */
export function StateSubdomainStructuredData(stateCode: string) {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const {
    generateStateLocalBusinessSchema,
    generateServiceSchema,
    generateFAQSchema,
    generateHowToSchema,
    DEFAULT_FAQS,
    DEFAULT_HOWTO_STEPS,
  } = require('@/lib/schema')

  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { STATE_METADATA } = require('@/lib/subdomain')
  const stateMetadata = STATE_METADATA[stateCode]

  if (!stateMetadata) return null

  const schemas = [
    generateStateLocalBusinessSchema(stateCode),
    generateServiceSchema(
      `${stateMetadata.name} Tax Deed Surplus Recovery`,
      `Recover surplus funds from tax deed sales in ${stateMetadata.name}. No upfront fees.`
    ),
    generateFAQSchema(DEFAULT_FAQS),
    generateHowToSchema(
      `How to Recover Surplus Funds in ${stateMetadata.name}`,
      `Step-by-step guide to claiming surplus funds in ${stateMetadata.name}`,
      DEFAULT_HOWTO_STEPS
    ),
  ].filter(Boolean)

  return <StructuredData data={schemas} />
}

/**
 * Helper to generate schema for county pages
 */
export function CountyPageStructuredData(stateCode: string, countyName: string) {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const {
    generateCountyLocalBusinessSchema,
  } = require('@/lib/schema')

  const schema = generateCountyLocalBusinessSchema(stateCode, countyName)

  return schema ? <StructuredData data={schema} /> : null
}
