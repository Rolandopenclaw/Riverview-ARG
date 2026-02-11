import React from 'react'
import { Link as LinkIcon, FileText, CheckCircle, HelpCircle, Phone, FolderOpen } from 'lucide-react'
import Link from 'next/link'

interface Resource {
  title: string
  href: string
  description?: string
  icon?: 'file' | 'check' | 'help' | 'phone' | 'folder' | 'link'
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
 * - Customizable resource list with specific icons
 * - External link indicators
 * - Enhanced accessibility with focus states
 * - Smooth hover animations
 *
 * @param resources - Array of resource links (defaults to standard resources)
 * @param className - Optional additional CSS classes
 */
export default function RelatedResourcesCard({
  resources,
  className = ''
}: RelatedResourcesCardProps) {
  // Icon mapping for resource types
  const iconMap = {
    file: FileText,
    check: CheckCircle,
    help: HelpCircle,
    phone: Phone,
    folder: FolderOpen,
    link: LinkIcon
  }

  // Default related resources with specific icons
  const defaultResources: Resource[] = [
    {
      title: 'How It Works',
      href: '/how-it-works',
      description: 'Learn about our recovery process',
      icon: 'file'
    },
    {
      title: 'Eligibility Checker',
      href: '/eligibility-checker',
      description: 'Check if you qualify for free',
      icon: 'check'
    },
    {
      title: 'FAQ',
      href: '/faq',
      description: 'Common questions answered',
      icon: 'help'
    },
    {
      title: 'Contact Us',
      href: '/contact',
      description: 'Get in touch with our team',
      icon: 'phone'
    }
  ]

  const displayResources = resources || defaultResources

  return (
    <div className={`bg-white border border-gray-200 rounded-xl shadow-lg p-6 lg:p-8 ${className}`}>
      <div className="flex items-center mb-4">
        <FolderOpen className="h-5 w-5 text-blue-600 mr-2" aria-hidden="true" />
        <h4 className="text-lg font-bold text-gray-900 uppercase tracking-wide">
          Related Resources
        </h4>
      </div>
      <div className="space-y-3">
        {displayResources.map((resource, index) => {
          const ResourceIcon = iconMap[resource.icon || 'link']
          return (
            <Link
              key={index}
              href={resource.href}
              className="block group hover:bg-blue-50 -mx-2 px-2 py-2 rounded-lg transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
            >
              <div className="flex items-start">
                <div className="flex-shrink-0 mr-3">
                  <ResourceIcon
                    className="h-5 w-5 text-blue-600 group-hover:text-blue-700 transition-colors"
                    aria-hidden="true"
                  />
                </div>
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
                <div className="ml-2 flex-shrink-0 self-center">
                  <svg
                    className="h-4 w-4 text-gray-400 group-hover:text-gray-600 group-hover:translate-x-0.5 transition-all"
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
          )
        })}
      </div>
    </div>
  )
}
