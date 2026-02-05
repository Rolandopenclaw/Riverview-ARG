"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface MobileFloatingCTAProps {
  countyName: string
  statePath?: string
}

/**
 * MobileFloatingCTA - A floating CTA button optimized for thumb zone on mobile
 *
 * Features:
 * - Positioned at bottom center for easy thumb access
 * - Hides when scrolling down, shows when stopped or scrolling up
 * - Safe area inset support for notched devices (iPhone X+)
 * - Only visible on mobile devices (< 640px)
 * - Prevents covering important content with bottom padding
 */
export function MobileFloatingCTA({ countyName, statePath }: MobileFloatingCTAProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [isScrolling, setIsScrolling] = useState(false)
  let scrollTimeout: NodeJS.Timeout

  useEffect(() => {
    // Only enable on mobile devices
    if (typeof window === 'undefined' || window.innerWidth >= 640) {
      return
    }

    const handleScroll = () => {
      const currentScrollY = window.scrollY
      const scrollDirection = currentScrollY > lastScrollY ? 'down' : 'up'

      // Clear existing timeout
      if (scrollTimeout) {
        clearTimeout(scrollTimeout)
      }

      // Show on scroll up, hide on scroll down
      if (scrollDirection === 'up') {
        setIsVisible(true)
      } else if (currentScrollY > 100) {
        // Only hide when scrolling down if we're past the hero section
        setIsVisible(false)
      }

      // Set scrolling state for animation
      setIsScrolling(true)

      // Clear scrolling state after 150ms of no scroll
      scrollTimeout = setTimeout(() => {
        setIsScrolling(false)
        // Show when scrolling stops
        if (currentScrollY > 100) {
          setIsVisible(true)
        }
      }, 150)

      setLastScrollY(currentScrollY)
    }

    // Show after initial page load if scrolled down
    if (window.scrollY > 100) {
      setIsVisible(true)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (scrollTimeout) {
        clearTimeout(scrollTimeout)
      }
    }
  }, [lastScrollY])

  // Don't render on desktop
  if (typeof window !== 'undefined' && window.innerWidth >= 640) {
    return null
  }

  const eligibilityPath = statePath
    ? `${statePath}/eligibility-checker`
    : "/eligibility-checker"

  return (
    <>
      {/* Add padding to body to prevent content from being covered */}
      <style jsx global>{`
        @media (max-width: 639px) {
          body {
            padding-bottom: env(safe-area-inset-bottom, 20px) + 80px;
          }
        }
      `}</style>

      {/* Floating CTA Button */}
      <div
        className={`
          fixed bottom-0 left-0 right-0 z-50
          transition-transform duration-300 ease-in-out
          sm:hidden
          ${isVisible ? 'translate-y-0' : 'translate-y-full'}
          ${isScrolling ? '' : 'transition-transform duration-300'}
        `}
        style={{
          paddingBottom: 'env(safe-area-inset-bottom, 20px)',
          background: 'linear-gradient(to top, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.8) 100%)',
          backdropFilter: 'blur(10px)',
        }}
      >
        <div className="mx-4 mb-4">
          <Button
            size="lg"
            variant="cta"
            asChild
            className="w-full shadow-lg"
            style={{
              minHeight: '56px', // Touch target size
              fontSize: '18px',
            }}
          >
            <Link href={eligibilityPath}>
              Check Your Eligibility
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </>
  )
}
