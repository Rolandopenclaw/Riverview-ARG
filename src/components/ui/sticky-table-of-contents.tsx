"use client"

import { useEffect, useState, useRef } from "react"
import { ChevronDown, List } from "lucide-react"
import { cn } from "@/lib/utils"

export interface TableOfContentsItem {
  id: string
  text: string
  level: number
}

interface StickyTableOfContentsProps {
  items: TableOfContentsItem[]
}

export function StickyTableOfContents({ items }: StickyTableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>("")
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    // Set up intersection observer to track active section
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      {
        rootMargin: "-20% 0px -70% 0px", // Active when section is near top of viewport
        threshold: 0
      }
    )

    observerRef.current = observer

    // Observe all sections
    items.forEach((item) => {
      const element = document.getElementById(item.id)
      if (element) {
        observer.observe(element)
      }
    })

    return () => {
      items.forEach((item) => {
        const element = document.getElementById(item.id)
        if (element) {
          observer.unobserve(element)
        }
      })
      observer.disconnect()
    }
  }, [items])

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    const element = document.getElementById(id)
    if (element) {
      // Close mobile menu after click
      setIsMobileMenuOpen(false)

      // Smooth scroll to element with offset for fixed header
      const offset = 80 // Header height
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      })

      // Set active ID
      setActiveId(id)
    }
  }

  if (items.length === 0) {
    return null
  }

  return (
    <>
      {/* Mobile Dropdown */}
      <div className="lg:hidden mb-6">
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className={cn(
            "w-full flex items-center justify-between px-4 py-3 bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-50 transition-colors",
            "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          )}
          aria-expanded={isMobileMenuOpen}
          aria-haspopup="true"
        >
          <div className="flex items-center gap-2">
            <List className="h-5 w-5 text-gray-600" />
            <span className="font-semibold text-gray-900">Table of Contents</span>
          </div>
          <ChevronDown
            className={cn(
              "h-5 w-5 text-gray-600 transition-transform duration-200",
              isMobileMenuOpen && "rotate-180"
            )}
          />
        </button>

        {isMobileMenuOpen && (
          <nav
            className="mt-2 bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden"
            aria-label="Table of Contents"
          >
            <ul className="divide-y divide-gray-100">
              {items.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleClick(e, item.id)}
                    className={cn(
                      "block px-4 py-3 text-sm transition-colors",
                      item.level === 3 && "pl-8",
                      activeId === item.id
                        ? "bg-blue-50 text-blue-700 font-semibold border-l-4 border-blue-600"
                        : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                    )}
                    aria-current={activeId === item.id ? "location" : undefined}
                  >
                    {item.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>

      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block">
        <nav
          className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto"
          aria-label="Table of Contents"
        >
          <div className="pb-8">
            <h3 className="text-sm font-semibold text-gray-900 mb-4 px-4">
              On This Page
            </h3>
            <ul className="space-y-1">
              {items.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleClick(e, item.id)}
                    className={cn(
                      "block px-4 py-2 text-sm rounded-md transition-colors border-l-2",
                      item.level === 3 && "pl-8",
                      activeId === item.id
                        ? "bg-blue-50 text-blue-700 font-medium border-blue-600"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900 border-transparent"
                    )}
                    aria-current={activeId === item.id ? "location" : undefined}
                  >
                    {item.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </aside>
    </>
  )
}

/**
 * Hook to automatically extract headings from a page
 * Usage: const tocItems = useTableOfContents()
 *
 * This hook parses the DOM for h2 and h3 headings with IDs
 * and generates a table of contents structure.
 */
export function useTableOfContents(): TableOfContentsItem[] {
  const [items, setItems] = useState<TableOfContentsItem[]>([])

  useEffect(() => {
    // Wait for DOM to be ready
    const timer = setTimeout(() => {
      const headings = document.querySelectorAll("h2[id], h3[id]")
      const tocItems: TableOfContentsItem[] = []

      headings.forEach((heading) => {
        if (heading.id && heading.textContent) {
          tocItems.push({
            id: heading.id,
            text: heading.textContent,
            level: parseInt(heading.tagName.substring(1))
          })
        }
      })

      setItems(tocItems)
    }, 100)

    return () => clearTimeout(timer)
  }, [])

  return items
}
