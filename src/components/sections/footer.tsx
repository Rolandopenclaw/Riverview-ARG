"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Phone, Mail, MapPin } from "lucide-react"
import { LocationAwareMessage } from "@/components/sections/location-aware-message"

const services = [
  { name: "Surplus Recovery", href: "/services/surplus-recovery" },
  { name: "Tax Deed Surplus", href: "/services/tax-deed-surplus" },
  { name: "Foreclosure Surplus", href: "/services/foreclosure-surplus" },
]

const states = [
  { name: "Florida", href: "/states/florida" },
  { name: "Texas", href: "/states/texas" },
  { name: "Georgia", href: "/states/georgia" },
  { name: "California", href: "/states/california" },
]

const company = [
  { name: "About Us", href: "/about" },
  { name: "How It Works", href: "/how-it-works" },
  { name: "FAQ", href: "/faq" },
  { name: "Contact", href: "/contact" },
]

const legal = [
  { name: "Privacy Policy", href: "/privacy" },
  { name: "Terms of Service", href: "/terms" },
  { name: "Sitemap", href: "/site-map" },
]

export function Footer() {
  const pathname = usePathname()

  // Helper function to check if a link is active
  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/"
    }
    return pathname === href || pathname?.startsWith(href + "/")
  }

  return (
    <footer
      role="contentinfo"
      className="bg-gray-900"
      aria-labelledby="footer-heading"
      style={{
        paddingBottom: 'env(safe-area-inset-bottom, 0px)',
      }}
    >
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-16 sm:pt-24 lg:px-8 lg:pt-32">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8">
            <div>
              <Image
                src="/images/logo-footer.webp"
                alt="Riverview Assets Recovery"
                width={60}
                height={60}
                className="h-14 w-auto"
              />
              <p className="mt-4 text-sm leading-6 text-gray-300">
                Professional surplus funds recovery services. Florida-based company providing nationwide surplus funds recovery assistance from tax deed sales and foreclosures.
              </p>
              {/* Location-Aware Message in Footer */}
              <div className="mt-4">
                <LocationAwareMessage
                  detectedMessage="Trusted by {state} residents"
                  genericMessage="Trusted by residents nationwide"
                  variant="compact"
                  className="text-gray-400"
                />
              </div>
            </div>
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center text-gray-300 min-w-0">
                <Phone className="h-5 w-5 mr-2 flex-shrink-0" aria-hidden="true" />
                <a href="tel:+1-813-444-4241" className="hover:text-white break-all min-w-0">
                  (813) 444-4241
                </a>
              </div>
            </div>
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center text-gray-300 min-w-0">
                <Mail className="h-5 w-5 mr-2 flex-shrink-0" aria-hidden="true" />
                <a href="mailto:contact@riverviewassetsrecoverygroup.com" className="hover:text-white break-all min-w-0">
                  contact@riverviewassetsrecoverygroup.com
                </a>
              </div>
            </div>
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center text-gray-300 min-w-0">
                <MapPin className="h-5 w-5 mr-2 flex-shrink-0" aria-hidden="true" />
                <span className="break-all min-w-0">Florida, United States</span>
              </div>
            </div>
          </div>
          <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold leading-6 text-white">Services</h3>
                <ul role="list" className="mt-6 space-y-4">
                  {services.map((item) => {
                    const active = isActive(item.href)
                    return (
                      <li key={item.name}>
                        <Link
                          href={item.href}
                          className={`text-sm leading-6 transition-colors relative ${
                            active
                              ? "text-white font-semibold"
                              : "text-gray-300 hover:text-white"
                          }`}
                          aria-current={active ? "page" : undefined}
                        >
                          {item.name}
                          {active && (
                            <span className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-white rounded-full" aria-hidden="true" />
                          )}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-semibold leading-6 text-white">States We Serve</h3>
                <ul role="list" className="mt-6 space-y-4">
                  {states.map((item) => {
                    const active = isActive(item.href)
                    return (
                      <li key={item.name}>
                        <Link
                          href={item.href}
                          className={`text-sm leading-6 transition-colors relative ${
                            active
                              ? "text-white font-semibold"
                              : "text-gray-300 hover:text-white"
                          }`}
                          aria-current={active ? "page" : undefined}
                        >
                          {item.name}
                          {active && (
                            <span className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-white rounded-full" aria-hidden="true" />
                          )}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold leading-6 text-white">Company</h3>
                <ul role="list" className="mt-6 space-y-4">
                  {company.map((item) => {
                    const active = isActive(item.href)
                    return (
                      <li key={item.name}>
                        <Link
                          href={item.href}
                          className={`text-sm leading-6 transition-colors relative ${
                            active
                              ? "text-white font-semibold"
                              : "text-gray-300 hover:text-white"
                          }`}
                          aria-current={active ? "page" : undefined}
                        >
                          {item.name}
                          {active && (
                            <span className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-white rounded-full" aria-hidden="true" />
                          )}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-semibold leading-6 text-white">Legal</h3>
                <ul role="list" className="mt-6 space-y-4">
                  {legal.map((item) => {
                    const active = isActive(item.href)
                    return (
                      <li key={item.name}>
                        <Link
                          href={item.href}
                          className={`text-sm leading-6 transition-colors relative ${
                            active
                              ? "text-white font-semibold"
                              : "text-gray-300 hover:text-white"
                          }`}
                          aria-current={active ? "page" : undefined}
                        >
                          {item.name}
                          {active && (
                            <span className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-white rounded-full" aria-hidden="true" />
                          )}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-16 border-t border-white/10 pt-8 sm:mt-20 lg:mt-24">
          <div className="text-xs leading-5 text-gray-400">
            <p className="mb-4">
              <strong>DISCLAIMER:</strong> Riverview Assets Recovery is not a law firm and does not provide legal advice. 
              We are a professional service company that assists with surplus funds recovery. Results are not guaranteed, 
              and fees are contingency-based only upon successful recovery.
            </p>
            <p>&copy; {new Date().getFullYear()} Riverview Assets Recovery. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}