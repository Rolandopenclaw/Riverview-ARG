import React from 'react'
import { Scale } from 'lucide-react'

interface LegalStatute {
  citation: string
  description: string
  category: 'tax_deed' | 'foreclosure' | 'general'
}

interface LegalStatutesCardProps {
  legalStatutes?: LegalStatute[]
  className?: string
}

/**
 * LegalStatutesCard - Sidebar card displaying legal statutes
 *
 * Features:
 * - Uses sidebar-card CSS class for consistent styling
 * - Displays 3 Florida statutes with citation and description
 * - Citation in bold (600 weight)
 * - Description in 0.875rem with muted color
 * - Data from county database (unclaimedProperty, taxDeed, foreclosure)
 *
 * @param legalStatutes - Array of legal statutes from county data
 * @param className - Optional additional CSS classes
 */
export default function LegalStatutesCard({
  legalStatutes,
  className = ''
}: LegalStatutesCardProps) {
  // Default statutes for Florida (fallback)
  const defaultStatutes: LegalStatute[] = [
    {
      citation: 'FL Stat § 197.502',
      description: 'Tax deed sales - county must hold surplus funds for former owner',
      category: 'tax_deed'
    },
    {
      citation: 'FL Stat § 45.033',
      description: 'Foreclosure surplus funds claim procedures and deadlines',
      category: 'foreclosure'
    },
    {
      citation: 'FL Stat § 197.582',
      description: 'Surplus funds from tax deed sales must be returned to rightful owners',
      category: 'general'
    }
  ]

  const displayStatutes = legalStatutes || defaultStatutes

  return (
    <div className={`sidebar-card ${className}`}>
      <div className="sidebar-card-header">
        <Scale className="sidebar-card-icon" aria-hidden="true" />
        <h3 className="sidebar-card-title">Florida Statutes</h3>
      </div>

      <div className="legal-statutes">
        {displayStatutes.slice(0, 3).map((statute, index) => (
          <div key={index} className="statute">
            <p className="statute-citation">{statute.citation}</p>
            <p className="statute-description">{statute.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
