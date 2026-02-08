'use client'

import { useState, useEffect } from 'react'
import { ChevronUp } from 'lucide-react'
import { cn } from '@/lib/utils'

export function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      // Show button when user scrolls down 33% of the page
      const scrolled = document.documentElement.scrollTop
      const maxHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrollPercent = scrolled / maxHeight

      if (scrollPercent > 0.33) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    // Throttle scroll events for better performance
    let ticking = false
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          toggleVisibility()
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener('scroll', handleScroll)

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <button
      className={cn(
        // Base styling matching website design system
        'fixed bottom-24 right-8 z-[60]',
        'h-[58px] w-[58px] rounded-full', // Feature #53: Match chat button size (58px)
        'bg-gradient-to-r from-blue-600 to-blue-700',
        'text-white shadow-lg hover:shadow-xl',
        'transition-all duration-300',
        'hover:scale-105 hover:from-blue-700 hover:to-blue-800',
        'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
        'flex items-center justify-center',
        // Visibility transitions
        isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-2 pointer-events-none'
      )}
      onClick={scrollToTop}
      aria-label="Scroll to top of page"
      title="Scroll to top"
    >
      <ChevronUp className="h-6 w-6" aria-hidden="true" /> {/* Feature #53: Slightly larger icon */}
    </button>
  )
}