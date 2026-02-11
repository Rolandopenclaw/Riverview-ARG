import React from 'react'
import { CheckCircle, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

interface EligibilityCardProps {
  countyName?: string
  eligibilityLink?: string
  className?: string
}

/**
 * EligibilityCard - Sidebar card for free eligibility check CTA
 *
 * Features:
 * - Gradient background for visual prominence
 * - Two CTA buttons (eligibility checker + phone)
 * - County-specific messaging
 * - Responsive design
 *
 * @param countyName - Optional county name for personalized message
 * @param eligibilityLink - Link to eligibility checker page
 * @param className - Optional additional CSS classes
 */
export default function EligibilityCard({
  countyName = '',
  eligibilityLink = '/eligibility-checker',
  className = ''
}: EligibilityCardProps) {
  return (
    <div className={`bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-xl shadow-xl p-6 lg:p-8 ${className}`}>
      <div className="flex items-center mb-4">
        <CheckCircle className="h-6 w-6 text-blue-200 mr-3" aria-hidden="true" />
        <h3 className="text-xl font-bold">Free Eligibility Check</h3>
      </div>
      <p className="text-blue-100 mb-6 text-sm leading-relaxed">
        Don&apos;t wait - strict deadlines apply. Get a free eligibility check to see if you have
        unclaimed surplus funds from a tax deed sale or foreclosure auction
        {countyName && ` in ${countyName}`}.
      </p>
      <div className="space-y-3">
        <Button size="lg" variant="secondary" className="w-full" asChild>
          <Link href={eligibilityLink}>
            Check Your Eligibility Free
          </Link>
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="w-full bg-transparent border-blue-200 text-blue-100 hover:bg-blue-600 hover:text-white"
          asChild
        >
          <Link href="tel:+1-813-444-4241" className="flex items-center justify-center">
            <Phone className="h-4 w-4 mr-2" aria-hidden="true" />
            Call (813) 444-4241
          </Link>
        </Button>
      </div>
    </div>
  )
}
