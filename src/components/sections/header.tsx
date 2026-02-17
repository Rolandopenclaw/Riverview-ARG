"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Phone, Menu, X } from "lucide-react"
import { useState, useEffect, useRef } from "react"
// Feature #54: Removed dark mode - ThemeToggle removed

const navigation = [
  { name: "How It Works", href: "/how-it-works" },
  { name: "Services", href: "/services" },
  { name: "FAQ", href: "/faq" },
  { name: "Blog", href: "/blog" },
]

export function Header() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const menuToggleRef = useRef<HTMLButtonElement>(null)
  const menuContainerRef = useRef<HTMLDivElement>(null)
  const firstFocusableRef = useRef<HTMLAnchorElement | null>(null)
  const lastFocusableRef = useRef<HTMLAnchorElement | null>(null)

  // Helper function to check if a link is active
  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/"
    }
    return pathname === href || pathname?.startsWith(href + "/")
  }

  // Handle Escape key to close menu
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false)
        // Return focus to toggle button after closing
        setTimeout(() => {
          menuToggleRef.current?.focus()
        }, 0)
      }
    }

    document.addEventListener("keydown", handleEscape)

    return () => {
      document.removeEventListener("keydown", handleEscape)
    }
  }, [mobileMenuOpen])

  // Set inert attribute on main content when menu is open
  useEffect(() => {
    const mainContent = document.getElementById('main-content')
    if (mobileMenuOpen) {
      mainContent?.setAttribute('inert', '')
    } else {
      mainContent?.removeAttribute('inert')
    }

    return () => {
      mainContent?.removeAttribute('inert')
    }
  }, [mobileMenuOpen])

  // Focus trap within menu
  useEffect(() => {
    if (!mobileMenuOpen) return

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

      // Check if current active element is within the menu
      const isFocusInMenu = menuContainerRef.current?.contains(document.activeElement as Node)

      if (event.shiftKey) {
        // Shift + Tab - if at first element or focus not in menu, wrap to last
        if (document.activeElement === firstElement || !isFocusInMenu) {
          event.preventDefault()
          lastElement.focus()
        }
      } else {
        // Tab - if at last element or focus not in menu, wrap to first
        if (document.activeElement === lastElement || !isFocusInMenu) {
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
    // Focus first menu item when menu opens
    if (!mobileMenuOpen) {
      setTimeout(() => {
        firstFocusableRef.current?.focus()
      }, 100)
    }
  }

  return (
    <>
      {/* Skip to main content link for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md focus:font-medium"
      >
        Skip to main content
      </a>
      <header
        role="banner"
        className="bg-white shadow-sm"
        style={{
          paddingTop: 'env(safe-area-inset-top, 0px)',
        }}
      >
      <nav role="navigation" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex w-full items-center justify-between border-b border-primary py-6 lg:border-none">
          <div className="flex items-center">
            <Link href="/">
              <Image
                src="/images/logo.webp"
                alt="Riverview Assets Recovery"
                width={180}
                height={50}
                className="h-10 w-auto"
                priority
              />
            </Link>
          </div>
          <div className="ml-10 space-x-4 hidden lg:block">
            {navigation.map((link) => {
              const active = isActive(link.href)
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-base font-medium transition-colors relative ${
                    active
                      ? "text-primary hover:font-semibold"
                      : "text-foreground hover:text-primary"
                  }`}
                  aria-current={active ? "page" : undefined}
                >
                  {link.name}
                  {active && (
                    <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full" />
                  )}
                </Link>
              )
            })}
          </div>
          <div className="ml-10 space-x-4 hidden lg:flex items-center">
            {/* Feature #54: Removed dark mode toggle */}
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
        {/* Backdrop with fade-in animation */}
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-40 lg:hidden fade-in-backdrop"
            onClick={closeMobileMenu}
            aria-hidden="true"
          />
        )}

        {/* Mobile menu with slide-in animation */}
        {mobileMenuOpen && (
          <div
            ref={menuContainerRef}
            id="mobile-menu"
            className="fixed inset-y-0 right-0 w-full max-w-sm bg-white shadow-xl z-50 lg:hidden transform transition-transform duration-300 ease-out translate-x-0"
            role="menu"
            aria-label="Mobile navigation"
            style={{
              paddingTop: 'env(safe-area-inset-top, 0px)',
              paddingBottom: 'env(safe-area-inset-bottom, 0px)',
              willChange: 'transform',
            }}
          >
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between px-4 py-6 border-b border-gray-200">
              <Link href="/" onClick={closeMobileMenu}>
                <Image
                  src="/images/logo.webp"
                  alt="Riverview Assets Recovery"
                  width={150}
                  height={42}
                  className="h-8 w-auto"
                />
              </Link>
              <Button
                variant="ghost"
                size="icon"
                onClick={closeMobileMenu}
                aria-label="Close mobile menu"
              >
                <X className="h-6 w-6" aria-hidden="true" />
              </Button>
            </div>
            <div className="flex-1 overflow-y-auto px-2 py-6 space-y-1">
              {navigation.map((link) => {
                const active = isActive(link.href)
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`block rounded-md px-3 py-3 text-base font-medium transition-colors duration-150 relative ${
                      active
                        ? "bg-blue-50 text-blue-700 font-semibold"
                        : "text-blue-900 hover:bg-gray-50 hover:text-blue-700"
                    }`}
                    onClick={closeMobileMenu}
                    role="menuitem"
                    aria-current={active ? "page" : undefined}
                  >
                    <span className="flex items-center">
                      {link.name}
                      {active && (
                        <span className="ml-2 h-2 w-2 rounded-full bg-blue-700" aria-hidden="true" />
                      )}
                    </span>
                  </Link>
                )
              })}
              {/* Feature #54: Removed dark mode toggle from mobile menu */}
              <div className="mt-6 space-y-3 pt-6 border-t border-gray-200">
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
        </div>
        )}
      </nav>
    </header>
    </>
  )
}