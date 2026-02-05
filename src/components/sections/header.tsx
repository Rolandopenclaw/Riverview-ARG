"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Phone, Menu, X } from "lucide-react"
import { useState, useEffect, useRef } from "react"

const navigation = [
  { name: "How It Works", href: "/how-it-works" },
  { name: "Services", href: "/services" },
  { name: "Counties", href: "/counties" },
  { name: "FAQ", href: "/faq" },
  { name: "Blog", href: "/blog" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const menuToggleRef = useRef<HTMLButtonElement>(null)
  const menuContainerRef = useRef<HTMLDivElement>(null)
  const firstFocusableRef = useRef<HTMLAnchorElement | null>(null)
  const lastFocusableRef = useRef<HTMLAnchorElement | null>(null)

  // Handle Escape key to close menu
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false)
        // Return focus to toggle button after closing
        menuToggleRef.current?.focus()
      }
    }

    if (mobileMenuOpen) {
      document.addEventListener("keydown", handleEscape)
      // Focus first menu item when menu opens
      firstFocusableRef.current?.focus()
    }

    return () => {
      document.removeEventListener("keydown", handleEscape)
    }
  }, [mobileMenuOpen])

  // Focus trap within menu
  useEffect(() => {
    if (!mobileMenuOpen || !menuContainerRef.current) return

    const handleTab = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return

      const focusableElements = menuContainerRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )

      if (!focusableElements || focusableElements.length === 0) return

      const firstElement = focusableElements[0] as HTMLElement
      const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement

      // Update refs for first and last focusable elements
      firstFocusableRef.current = firstElement as HTMLAnchorElement
      lastFocusableRef.current = lastElement as HTMLAnchorElement

      if (event.shiftKey) {
        // Shift + Tab
        if (document.activeElement === firstElement) {
          event.preventDefault()
          lastElement.focus()
        }
      } else {
        // Tab
        if (document.activeElement === lastElement) {
          event.preventDefault()
          firstElement.focus()
        }
      }
    }

    document.addEventListener("keydown", handleTab)

    return () => {
      document.removeEventListener("keydown", handleTab)
    }
  }, [mobileMenuOpen])

  // Close menu and return focus to toggle button
  const closeMobileMenu = () => {
    setMobileMenuOpen(false)
    setTimeout(() => {
      menuToggleRef.current?.focus()
    }, 0)
  }

  // Handle menu toggle
  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  return (
    <>
      {/* Skip to main content link for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded-md focus:font-medium"
      >
        Skip to main content
      </a>
      <header role="banner" className="bg-white shadow-sm">
      <nav role="navigation" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex w-full items-center justify-between border-b border-blue-500 py-6 lg:border-none">
          <div className="flex items-center">
            <Link href="/">
              <span className="text-2xl font-bold text-blue-900">
                Riverview Assets Recovery
              </span>
            </Link>
          </div>
          <div className="ml-10 space-x-4 hidden lg:block">
            {navigation.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-base font-medium text-blue-900 hover:text-blue-700 transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="ml-10 space-x-4 hidden lg:flex">
            <Button asChild>
              <Link href="/eligibility-checker">Check Eligibility</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="tel:+1-813-444-4241" className="flex items-center">
                <Phone className="h-4 w-4 mr-2" aria-hidden="true" />
                Call Now
              </Link>
            </Button>
          </div>
          <div className="lg:hidden">
            <Button
              ref={menuToggleRef}
              variant="ghost"
              size="icon"
              onClick={toggleMobileMenu}
              aria-expanded={mobileMenuOpen}
              aria-haspopup="menu"
              aria-controls="mobile-menu"
              aria-label={mobileMenuOpen ? "Close mobile menu" : "Open mobile menu"}
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" aria-hidden="true" />
              )}
            </Button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div
            ref={menuContainerRef}
            id="mobile-menu"
            className="lg:hidden"
            role="menu"
            aria-label="Mobile navigation"
          >
            <div className="space-y-1 px-2 pb-3 pt-2">
              {navigation.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="block rounded-md px-3 py-2 text-base font-medium text-blue-900 hover:bg-gray-50 hover:text-blue-700"
                  onClick={closeMobileMenu}
                  role="menuitem"
                >
                  {link.name}
                </Link>
              ))}
              <div className="mt-4 space-y-2">
                <Button asChild className="w-full">
                  <Link
                    href="/eligibility-checker"
                    onClick={closeMobileMenu}
                    role="menuitem"
                  >
                    Check Eligibility
                  </Link>
                </Button>
                <Button variant="outline" asChild className="w-full">
                  <Link
                    href="tel:+1-813-444-4241"
                    className="flex items-center justify-center"
                    onClick={closeMobileMenu}
                    role="menuitem"
                  >
                    <Phone className="h-4 w-4 mr-2" aria-hidden="true" />
                    Call Now
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
    </>
  )
}