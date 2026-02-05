"use client"

import { CheckCircle2, MapPin, Building2, Calendar, Phone } from "lucide-react"
import { AnimatedCounter } from "@/components/ui/animated-counter"
import { LocationAwareMessage } from "@/components/sections/location-aware-message"

export interface TrustIndicator {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
  ariaLabel?: string
  numericValue?: number // For animated counters
  prefix?: string
  suffix?: string
  animate?: boolean // Whether to animate this value
}

const trustIndicators: TrustIndicator[] = [
  {
    icon: MapPin,
    label: "States Served",
    value: "12",
    ariaLabel: "We serve 12 states",
    numericValue: 12,
    animate: true
  },
  {
    icon: Building2,
    label: "Counties Covered",
    value: "500+",
    ariaLabel: "We cover over 500 counties",
    numericValue: 500,
    suffix: "+",
    animate: true
  },
  {
    icon: Calendar,
    label: "Years Experience",
    value: "15+",
    ariaLabel: "Over 15 years of experience",
    numericValue: 15,
    suffix: "+",
    animate: true
  },
  {
    icon: CheckCircle2,
    label: "Success Rate",
    value: "94%",
    ariaLabel: "94 percent success rate",
    numericValue: 94,
    suffix: "%",
    animate: true
  },
  {
    icon: Phone,
    label: "Call Us",
    value: "(813) 444-4241",
    ariaLabel: "Call us at 813-444-4241",
    animate: false // Phone number doesn't need animation
  }
]

interface TrustBarProps {
  className?: string
}

export function TrustBar({ className = "" }: TrustBarProps) {
  return (
    <section
      className="bg-blue-50 border-y border-blue-200 py-6 sm:py-8"
      aria-label="Trust indicators and credentials"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Location-Aware Message */}
        <div className="text-center mb-6">
          <LocationAwareMessage
            detectedMessage="Serving {state} residents"
            genericMessage="Serving residents nationwide"
            variant="subtle"
            className="justify-center"
          />
        </div>
        {/* Mobile: Horizontal scrollable */}
        <div className="sm:hidden">
          <div
            className="flex gap-6 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-hide"
            role="list"
            aria-label="Trust indicators"
          >
            {trustIndicators.map((indicator, index) => (
              <div
                key={index}
                className="flex-none w-[140px] snap-center"
                role="listitem"
              >
                <div className="text-center">
                  <indicator.icon
                    className="h-6 w-6 text-blue-600 mx-auto mb-2"
                    aria-hidden="true"
                  />
                  <div className="text-xl font-bold text-gray-900 mb-1">
                    {indicator.animate && indicator.numericValue !== undefined ? (
                      <AnimatedCounter
                        end={indicator.numericValue}
                        duration={2000}
                        prefix={indicator.prefix || ""}
                        suffix={indicator.suffix || ""}
                      />
                    ) : (
                      indicator.value
                    )}
                  </div>
                  <div className="text-xs font-medium text-gray-600">
                    {indicator.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* Scroll hint indicator */}
          <div className="flex justify-center mt-3">
            <div className="flex gap-1">
              {trustIndicators.slice(0, 3).map((_, i) => (
                <div
                  key={i}
                  className="h-1 rounded-full bg-blue-200"
                  style={{
                    width: i === 0 ? '20px' : '6px',
                    backgroundColor: i === 0 ? '#3b82f6' : '#bfdbfe'
                  }}
                  aria-hidden="true"
                />
              ))}
            </div>
          </div>
        </div>

        {/* Desktop: Grid layout */}
        <div
          className="hidden sm:grid sm:grid-cols-3 lg:grid-cols-5 gap-6"
          role="list"
          aria-label="Trust indicators"
        >
          {trustIndicators.map((indicator, index) => (
            <div
              key={index}
              className="text-center"
              role="listitem"
            >
              <indicator.icon
                className="h-6 w-6 text-blue-600 mx-auto mb-2"
                aria-hidden="true"
              />
              <div className="text-xl font-bold text-gray-900 mb-1">
                {indicator.animate && indicator.numericValue !== undefined ? (
                  <AnimatedCounter
                    end={indicator.numericValue}
                    duration={2000}
                    prefix={indicator.prefix || ""}
                    suffix={indicator.suffix || ""}
                  />
                ) : (
                  indicator.value
                )}
              </div>
              <div className="text-sm font-medium text-gray-600">
                {indicator.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
