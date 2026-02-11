import React from 'react'
import { Link as LinkIcon, FileText, CheckCircle, HelpCircle, Phone, FolderOpen } from 'lucide-react'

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
    <div className={`sidebar-card ${className}`}>
      <div className="sidebar-card-header">
        <FolderOpen className="sidebar-card-icon" aria-hidden="true" />
        <h3 className="sidebar-card-title">Related Resources</h3>
      </div>

      <div className="related-resources-list">
        {displayResources.map((resource, index) => {
          const ResourceIcon = iconMap[resource.icon || 'link']
          const isExternal = resource.href.startsWith('http')

          return (
            <a
              key={index}
              href={resource.href}
              className="related-resource-link"
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
            >
              <ResourceIcon className="h-4 w-4" aria-hidden="true" />
              <span>{resource.title}</span>
            </a>
          )
        })}
      </div>
    </div>
  )
}
