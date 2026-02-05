"use client"

import { useState, useEffect } from "react"
import { ChevronRight, List } from "lucide-react"

interface TocItem {
  id: string
  title: string
  level: number
}

interface StickyTableOfContentsProps {
  items: TocItem[]
  className?: string
}

export function StickyTableOfContents({ items, className = "" }: StickyTableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>("")
  const [isOpen, setIsOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(Math.round(progress));
      } else {
        setScrollProgress(100);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial calculation

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || items.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries.filter(entry => entry.isIntersecting)
        if (visibleEntries.length > 0) {
          // Get the first visible heading
          const firstVisible = visibleEntries[0]
          setActiveId(firstVisible.target.id)
        }
      },
      {
        rootMargin: '-80px 0px -80% 0px',
        threshold: 0
      }
    )

    // Observe all headings
    items.forEach(item => {
      const element = document.getElementById(item.id)
      if (element) {
        observer.observe(element)
      }
    })

    return () => observer.disconnect()
  }, [items])

  const handleClick = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      const offset = 100 // Account for sticky header
      const elementPosition = element.offsetTop - offset
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      })
    }
    setIsOpen(false) // Close mobile menu after click
  }

  if (items.length === 0) return null

  return (
    <>
      {/* Mobile Toggle Button */}
      <div className="lg:hidden sticky top-4 z-40 mb-6">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-4 py-3 shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 min-h-[44px]"
        >
          <List className="h-5 w-5" aria-hidden="true" />
          Table of Contents
          <ChevronRight className={`h-5 w-5 transition-transform ${isOpen ? 'rotate-90' : ''}`} aria-hidden="true" />
        </button>

        {/* Mobile Dropdown */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg max-h-96 overflow-y-auto z-50">
            <nav className="p-4" aria-label="Table of contents">
              <h4 className="text-sm font-bold text-gray-900 mb-3">Table of Contents</h4>
              <ul className="space-y-1">
                {items.map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => handleClick(item.id)}
                      className={`block w-full text-left text-sm transition-colors py-2 px-2 -mx-2 rounded ${
                        activeId === item.id
                          ? 'text-blue-600 font-medium bg-blue-50'
                          : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                      } ${
                        item.level === 3 ? 'ml-4' : ''
                      }`}
                    >
                      {item.title}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        )}
      </div>

      {/* Desktop Sticky Sidebar */}
      <div className={`hidden lg:block ${className}`}>
        <div className="sticky top-24">
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h4 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wide">
              Table of Contents
            </h4>
            <nav aria-label="Table of contents">
              <ul className="space-y-1">
                {items.map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => handleClick(item.id)}
                      className={`block w-full text-left text-sm transition-colors duration-200 py-2 px-2 -mx-2 rounded ${
                        activeId === item.id
                          ? 'text-blue-600 font-medium bg-blue-50'
                          : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                      } ${
                        item.level === 3 ? 'ml-4' : ''
                      }`}
                    >
                      <span className="flex items-center">
                        {item.level === 3 && (
                          <span className="w-2 h-px bg-gray-300 mr-2 flex-shrink-0" />
                        )}
                        {item.title}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Progress indicator */}
            <div className="mt-6 pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                <span>Reading Progress</span>
                <span>{scrollProgress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-1">
                <div
                  className="bg-blue-600 h-1 rounded-full transition-all duration-300"
                  style={{
                    width: `${scrollProgress}%`
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}