import React from 'react'

interface SidebarCardProps {
  children: React.ReactNode
  className?: string
  variant?: 'white' | 'gradient' | 'bordered'
}

/**
 * SidebarCard - Base component for sidebar cards
 *
 * Features:
 * - Consistent spacing and padding
 * - Multiple visual variants
 * - Rounded corners and shadows
 * - Responsive design
 *
 * @param children - Card content
 * @param className - Optional additional CSS classes
 * @param variant - Visual style variant
 */
export default function SidebarCard({
  children,
  className = '',
  variant = 'white'
}: SidebarCardProps) {
  const baseClasses = 'rounded-xl shadow-lg p-6 lg:p-8'

  const variantClasses = {
    white: 'bg-white',
    gradient: 'bg-gradient-to-br from-blue-600 to-blue-700 text-white',
    bordered: 'bg-white border border-gray-200'
  }

  return (
    <div className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
      {children}
    </div>
  )
}
