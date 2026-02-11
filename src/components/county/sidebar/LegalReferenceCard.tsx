import React from 'react'
import { Scale } from 'lucide-react'

interface LegalStatute {
  citation: string
  description: string
  category: 'tax_deed' | 'foreclosure' | 'general'
}

interface LegalReferenceCardProps {
  legalStatutes?: LegalStatute[]
  stateName?: string
  className?: string
}

/**
 * LegalReferenceCard - Sidebar card displaying legal references and statutes
 *
 * Features:
 * - White background with border
 * - List of relevant legal statutes from county data
 * - State-specific customization
 * - Professional legal appearance
 *
 * @param legalStatutes - Array of legal statutes from county data
 * @param stateName - State name for customization
 * @param className - Optional additional CSS classes
 */
export default function LegalReferenceCard({
  legalStatutes,
  stateName = 'Florida',
  className = ''
}: LegalReferenceCardProps) {
  // Default legal references for Florida (fallback)
  const defaultReferences: LegalStatute[] = [
    {
      citation: 'Florida Statute 197.582',
      description: 'Surplus funds from tax deed sales must be returned to rightful owners',
      category: 'tax_deed'
    },
    {
      citation: 'Florida Statute 45.033',
      description: 'Foreclosure surplus funds claim procedures and deadlines',
      category: 'foreclosure'
    },
    {
      citation: 'County Clerk Procedures',
      description: 'Specific filing requirements vary by county',
      category: 'general'
    }
  ]

  const displayReferences = legalStatutes || defaultReferences

  return (
    <div className={`bg-white border border-gray-200 rounded-xl shadow-lg p-6 lg:p-8 ${className}`}>
      <div className="flex items-center mb-4">
        <Scale className="h-5 w-5 text-blue-600 mr-2" aria-hidden="true" />
        <h4 className="text-lg font-bold text-gray-900 uppercase tracking-wide">
          Legal References
        </h4>
      </div>
      <div className="space-y-4">
        {displayReferences.map((statute, index) => (
          <div
            key={index}
            className="border-l-4 border-blue-600 pl-4 py-2 transition-all duration-200 hover:bg-blue-50 hover:border-blue-700 hover:shadow-md cursor-default"
          >
            <p className="text-sm font-semibold text-gray-900 italic" style={{ fontFamily: 'Georgia, serif' }}>{statute.citation}</p>
            <p className="text-xs text-gray-600 leading-relaxed mt-1">{statute.description}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-xs text-gray-500 italic">
          Note: Laws vary by state and county. Consult legal professionals for specific cases.
        </p>
      </div>
    </div>
  )
}
