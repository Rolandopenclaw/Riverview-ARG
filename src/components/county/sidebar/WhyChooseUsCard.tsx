import React from 'react'
import { DollarSign, Clock, Users } from 'lucide-react'

interface Benefit {
  icon: 'dollar' | 'clock' | 'users' | 'check' | 'star'
  title: string
  description: string
}

interface WhyChooseUsCardProps {
  benefits?: Benefit[]
  className?: string
}

/**
 * WhyChooseUsCard - Sidebar card highlighting key benefits
 *
 * Features:
 * - White background with border
 * - Icon list with benefits
 * - Customizable benefits
 * - Responsive design
 *
 * @param benefits - Array of benefits to display (defaults to 3 standard benefits)
 * @param className - Optional additional CSS classes
 */
export default function WhyChooseUsCard({
  benefits,
  className = ''
}: WhyChooseUsCardProps) {
  // Default benefits if none provided
  const defaultBenefits: Benefit[] = [
    {
      icon: 'dollar',
      title: 'No Upfront Fees',
      description: 'We only get paid when you do'
    },
    {
      icon: 'clock',
      title: 'Fast Processing',
      description: 'Most cases resolved in 60-90 days'
    },
    {
      icon: 'users',
      title: 'All Counties Covered',
      description: 'Serving multiple states'
    }
  ]

  const displayBenefits = benefits || defaultBenefits

  const getIcon = (iconType: Benefit['icon']) => {
    const iconProps = { className: "h-5 w-5 mr-3 mt-0.5 flex-shrink-0", "aria-hidden": true as const }

    switch (iconType) {
      case 'dollar':
        return <DollarSign {...iconProps} style={{ color: '#16a34a' }} /> // green-600
      case 'clock':
        return <Clock {...iconProps} style={{ color: '#2563eb' }} /> // blue-600
      case 'users':
        return <Users {...iconProps} style={{ color: '#ea580c' }} /> // orange-600
      case 'check':
        return <DollarSign {...iconProps} style={{ color: '#16a34a' }} />
      case 'star':
        return <DollarSign {...iconProps} style={{ color: '#2563eb' }} />
      default:
        return <DollarSign {...iconProps} />
    }
  }

  return (
    <div className={`bg-white border border-gray-200 rounded-xl shadow-lg p-6 lg:p-8 ${className}`}>
      <h4 className="text-lg font-bold text-gray-900 mb-4 uppercase tracking-wide">
        Why Choose Us
      </h4>
      <div className="space-y-4">
        {displayBenefits.map((benefit, index) => (
          <div key={index} className="flex items-start">
            {getIcon(benefit.icon)}
            <div>
              <p className="text-sm font-semibold text-gray-900">{benefit.title}</p>
              <p className="text-xs text-gray-600">{benefit.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
