import React from 'react'

interface TwoColumnLayoutProps {
  mainContent: React.ReactNode
  sidebar: React.ReactNode
  className?: string
}

/**
 * TwoColumnLayout - A reusable 65/35 two-column layout component
 *
 * Features:
 * - 65% main content area, 35% sidebar on desktop (≥1024px)
 * - Single column layout on mobile and tablet
 * - Responsive CSS Grid with proper gap spacing
 * - Full TypeScript type safety
 *
 * @param mainContent - The main content (65% width on desktop)
 * @param sidebar - The sidebar content (35% width on desktop)
 * @param className - Optional additional CSS classes
 */
export default function TwoColumnLayout({
  mainContent,
  sidebar,
  className = ''
}: TwoColumnLayoutProps) {
  return (
    <div className={`grid grid-cols-1 lg:grid-cols-[65fr_35fr] gap-8 ${className}`}>
      {/* Main Content Area (65% on desktop) */}
      <div className="min-w-0">
        {mainContent}
      </div>

      {/* Sidebar Area (35% on desktop) */}
      <div className="min-w-0">
        {sidebar}
      </div>
    </div>
  )
}
