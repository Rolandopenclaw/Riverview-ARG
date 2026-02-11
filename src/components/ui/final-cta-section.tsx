import { Button } from "./button"
import { Check } from "lucide-react"

export interface FinalCTASectionProps {
  title?: string
  subtitle?: string
  primaryButtonText?: string
  primaryButtonHref?: string
  secondaryButtonText?: string
  secondaryButtonHref?: string
  trustIndicators?: string[]
}

export function FinalCTASection({
  title = "Ready to Recover Your Surplus Funds?",
  subtitle = "Don't miss your chance to claim funds from tax deed sales or foreclosures. Our team is ready to help you navigate the recovery process.",
  primaryButtonText = "Check Eligibility",
  primaryButtonHref = "/eligibility-checker",
  secondaryButtonText = "Call (813) 444-4241",
  secondaryButtonHref = "tel:+1-813-444-4241",
  trustIndicators = [
    "No upfront fees required",
    "Contingency-based pricing",
    "Professional recovery team"
  ]
}: FinalCTASectionProps) {
  return (
    <section className="county-section county-section--cta">
      <div className="county-section__container">
        {/* Trust indicators at the top */}
        <div className="cta-trust-indicators">
          {trustIndicators.map((indicator, index) => (
            <div key={index} className="cta-trust-indicator">
              <Check className="cta-trust-indicator__icon" aria-hidden="true" />
              <span>{indicator}</span>
            </div>
          ))}
        </div>

        {/* Main CTA content */}
        <div className="cta-content">
          <h2 className="county-section__title">{title}</h2>
          <p className="county-section__subtitle">{subtitle}</p>

          {/* CTA buttons */}
          <div className="cta-buttons">
            <Button
              variant="default"
              size="lg"
              href={primaryButtonHref}
              className="btn--primary"
            >
              {primaryButtonText}
            </Button>
            <Button
              variant="phone"
              size="lg"
              href={secondaryButtonHref}
              className="btn--success"
            >
              {secondaryButtonText}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
