import { ServicesSection } from "@/components/ui/services-section"
import { FileSearch, Gavel, Users } from "lucide-react"

export default function TestServicesSectionPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Test Section 1: Full Services Section */}
      <ServicesSection
        title="Our Services"
        services={[
          {
            icon: <FileSearch className="w-8 h-8" />,
            title: "Surplus Recovery",
            description: "We help recover surplus funds from tax deed sales and foreclosures. Our team navigates the complex legal process to maximize your recovery.",
            href: "/services/surplus-recovery"
          },
          {
            icon: <Gavel className="w-8 h-8" />,
            title: "Legal Guidance",
            description: "Expert guidance through the legal recovery process. We ensure all documentation is properly filed and deadlines are met.",
            href: "/services/legal-guidance"
          },
          {
            icon: <Users className="w-8 h-8" />,
            title: "Claim Assistance",
            description: "Full-service support for your claim from start to finish. Our dedicated team keeps you informed every step of the way.",
            href: "/services/claim-assistance"
          }
        ]}
      />

      {/* Test Section 2: Without Title */}
      <div className="py-8 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-semibold mb-6">Test 2: Services Without Title</h2>
        </div>
      </div>

      <ServicesSection
        services={[
          {
            icon: <FileSearch className="w-8 h-8" />,
            title: "Tax Deed Recovery",
            description: "Specialized recovery services for tax deed sales.",
            href: "/services/tax-deed"
          },
          {
            icon: <Gavel className="w-8 h-8" />,
            title: "Foreclosure Recovery",
            description: "Expert assistance with foreclosure surplus claims.",
            href: "/services/foreclosure"
          },
          {
            icon: <Users className="w-8 h-8" />,
            title: "Consultation",
            description: "Free initial consultation to assess eligibility.",
            href: "/services/consultation"
          }
        ]}
      />

      {/* Test Section 3: Custom Background */}
      <div className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-semibold mb-6">Feature #164 Verification Checklist</h2>
          <ul className="space-y-2">
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>Apply .county-section--services with blue background (#EFF6FF)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>Implement .service-cards-grid with 3-column layout at 768px</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>Create .service-card with white background, rounded-lg, shadow-md</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>Add hover lift effect with translateY(-4px) and shadow-xl</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>Ensure full height with flex layout</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>Icon container with circular blue background</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>Learn More link with arrow icon and hover animation</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>Responsive behavior: single column on mobile, 3 columns on tablet+</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>Smooth transitions and hover effects</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>Accessibility: keyboard navigation and screen reader support</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
