"use client"

import { ReactNode } from "react"
import { MapPin, Users } from "lucide-react"

export interface HeroMetaItem {
  icon: ReactNode
  text: string
  label?: string
}

interface HeroGradientPatternProps {
  /**
   * County or state name to display as the main title
   */
  countyName: string

  /**
   * Subtitle text (e.g., description or tagline)
   */
  subtitle: string

  /**
   * Optional meta information to display below subtitle
   */
  metaInfo?: ReactNode

  /**
   * Optional structured meta items for county seat and population
   */
  metaItems?: HeroMetaItem[]

  /**
   * Optional background gradient colors (defaults to primary theme colors)
   */
  gradientFrom?: string
  gradientTo?: string

  /**
   * Optional CSS class name for additional styling
   */
  className?: string
}

/**
 * Hero section with gradient background and decorative SVG wave pattern
 *
 * Features:
 * - Linear gradient background (135deg angle)
 * - Decorative SVG wave pattern overlay at 40% opacity
 * - White text with text shadows for readability
 * - Responsive typography (2.5rem mobile, 3.5rem desktop)
 * - Configurable county name, subtitle, and meta info
 * - Structured meta items with icons for county seat and population
 *
 * Usage:
 * ```tsx
 * <HeroGradientPattern
 *   countyName="Miami-Dade County"
 *   subtitle="Florida Surplus Funds Recovery"
 *   metaItems={[
 *     { icon: <MapPin />, text: "Miami, FL", label: "County Seat" },
 *     { icon: <Users />, text: "2.7M residents", label: "Population" }
 *   ]}
 * />
 * ```
 */
export function HeroGradientPattern({
  countyName,
  subtitle,
  metaInfo,
  metaItems,
  gradientFrom = "hsl(var(--color-primary))",
  gradientTo = "hsl(var(--color-primary-light))",
  className = "",
}: HeroGradientPatternProps) {
  return (
    <section
      className={`hero relative ${className}`}
      aria-labelledby="hero-title"
    >
      {/* Decorative SVG Wave Pattern Overlay */}
      <div
        className="hero-pattern"
        aria-hidden="true"
      >
        <svg
          className="w-full h-full"
          viewBox="0 0 1440 320"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(255, 255, 255, 0.1)" />
              <stop offset="100%" stopColor="rgba(255, 255, 255, 0.3)" />
            </linearGradient>
          </defs>
          <path
            fill="url(#wave-gradient)"
            d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          />
          <path
            fill="rgba(255, 255, 255, 0.05)"
            d="M0,256L48,245.3C96,235,192,213,288,197.3C384,181,480,171,576,165.3C672,160,768,160,864,176C960,192,1056,224,1152,218.7C1248,213,1344,171,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          />
        </svg>
      </div>

      {/* Hero Content */}
      <div className="hero-content">
        <h1
          id="hero-title"
          className="hero-title"
        >
          {countyName}
        </h1>
        <p className="hero-subtitle">
          {subtitle}
        </p>

        {/* Structured Meta Items with Icons */}
        {metaItems && metaItems.length > 0 && (
          <div className="hero-meta">
            {metaItems.map((item, index) => (
              <div key={index} className="hero-meta-item">
                <div className="hero-meta-icon">
                  {item.icon}
                </div>
                <div className="hero-meta-text">
                  {item.label && (
                    <span className="hero-meta-label">{item.label}</span>
                  )}
                  <span className="hero-meta-value">{item.text}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Legacy metaInfo support */}
        {metaInfo && !metaItems && (
          <div className="hero-meta">
            {metaInfo}
          </div>
        )}
      </div>
    </section>
  )
}
