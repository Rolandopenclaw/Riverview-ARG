import React from 'react'

interface TwoColumnLayoutProps {
  mainContent: React.ReactNode
  sidebar: React.ReactNode
  className?: string
}

/**
 * TwoColumnLayout - A reusable 85/15 two-column layout component
 *
 * Features:
 * - 85% main content area (17 of 20 columns), 15% sidebar (3 of 20 columns) on desktop (≥1024px)
 * - Single column layout on mobile and tablet
 * - Responsive CSS Grid with proper gap spacing
 * - Full TypeScript type safety
 * - Proper padding for main content area
 *
 * @param mainContent - The main content (85% width on desktop)
 * @param sidebar - The sidebar content (15% width on desktop)
 * @param className - Optional additional CSS classes
 */
export default function TwoColumnLayout({
  mainContent,
  sidebar,
  className = ''
}: TwoColumnLayoutProps) {
  return (
    <div className={`grid grid-cols-1 lg:grid-cols-[17fr_3fr] gap-8 ${className}`}>
      {/* Main Content Area (85% on desktop - 17 of 20 columns) */}
      <div className="min-w-0 px-4 lg:px-6 xl:px-8">
        {mainContent}
      </div>

      {/* Sidebar Area (15% on desktop - 3 of 20 columns) */}
      <div className="min-w-0">
        {sidebar}
      </div>
    </div>
  )
}
