import { ReactNode } from "react"

interface BlogLayoutProps {
  tableOfContents: ReactNode
  children: ReactNode
  sidebar: ReactNode
}

export function BlogLayout({ tableOfContents, children, sidebar }: BlogLayoutProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* Three-column layout container */}
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 xl:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Sidebar - Table of Contents - Increased width by 25% */}
          <nav className="lg:col-span-4 xl:col-span-3" aria-label="Table of contents" role="navigation">
            {tableOfContents}
          </nav>

          {/* Main Content Area - Adjusted to accommodate wider TOC */}
          <div className="lg:col-span-5 xl:col-span-6">
            <article className="prose prose-lg max-w-none" role="article">
              {children}
            </article>
          </div>

          {/* Right Sidebar - CTAs and Links */}
          <aside className="lg:col-span-3 xl:col-span-3" aria-label="Blog sidebar">
            {sidebar}
          </aside>
        </div>
      </div>
    </div>
  )
}