import React from 'react'
import { Link as LinkIcon } from 'lucide-react'
import Link from 'next/link'

interface Resource {
  title: string
  href: string
  description?: string
}

interface RelatedResourcesCardProps {
  resources?: Resource[]
  className?: string
}

/**
 * RelatedResourcesCard - Sidebar card with helpful resource links
 *
 * Features:
 * - White background with border
 * - List of clickable resource links
 * - Customizable resource list
 * - External link indicators
 *
 * @param resources - Array of resource links (defaults to standard resources)
 * @param className - Optional additional CSS classes
 */
export default function RelatedResourcesCard({
  resources,
  className = ''
}: RelatedResourcesCardProps) {
  // Default related resources
  const defaultResources: Resource[] = [
    {
      title: 'How It Works',
      href: '/how-it-works',
      description: 'Learn about our recovery process'
    },
    {
      title: 'Eligibility Checker',
      href: '/eligibility-checker',
      description: 'Check if you qualify for free'
    },
    {
      title: 'FAQ',
      href: '/faq',
      description: 'Common questions answered'
    },
    {
      title: 'Contact Us',
      href: '/contact',
      description: 'Get in touch with our team'
    }
  ]

  const displayResources = resources || defaultResources

  return (
    <div className={`bg-white border border-gray-200 rounded-xl shadow-lg p-6 lg:p-8 ${className}`}>
      <div className="flex items-center mb-4">
        <LinkIcon className="h-5 w-5 text-blue-600 mr-2" aria-hidden="true" />
        <h4 className="text-lg font-bold text-gray-900 uppercase tracking-wide">
          Related Resources
        </h4>
      </div>
      <div className="space-y-3">
        {displayResources.map((resource, index) => (
          <Link
            key={index}
            href={resource.href}
            className="block group hover:bg-gray-50 -mx-2 px-2 py-2 rounded-lg transition-colors duration-150"
          >
            <div className="flex items-start">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-blue-600 group-hover:text-blue-700 transition-colors">
                  {resource.title}
                </p>
                {resource.description && (
                  <p className="text-xs text-gray-600 mt-0.5">
                    {resource.description}
                  </p>
                )}
              </div>
              <div className="ml-2 flex-shrink-0">
                <svg
                  className="h-4 w-4 text-gray-400 group-hover:text-gray-600 transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
