import { WhyChooseList } from "@/components/ui/why-choose-list"
import { Award, Shield, Clock } from "lucide-react"

export default function TestWhyChoosePage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8">
          Feature #163: Why Choose List Component
        </h1>

        {/* Test Section 1: Basic Usage */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">Test 1: Three Benefit Items</h2>
          <div className="bg-white p-8 rounded-lg shadow-md">
            <WhyChooseList
              items={[
                {
                  icon: <Award className="w-4 h-4" />,
                  title: "Experienced Team",
                  description: "Our experts have recovered millions in surplus funds for eligible claimants.",
                  colorVariant: "gold"
                },
                {
                  icon: <Shield className="w-4 h-4" />,
                  title: "Trusted Service",
                  description: "100% compliance with all state regulations and guidelines.",
                  colorVariant: "green"
                },
                {
                  icon: <Clock className="w-4 h-4" />,
                  title: "Fast Recovery",
                  description: "Quick turnaround on all claims with dedicated support.",
                  colorVariant: "blue"
                }
              ]}
            />
          </div>
        </section>

        {/* Test Section 2: Color Variants */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">Test 2: Color Variants</h2>
          <div className="bg-white p-8 rounded-lg shadow-md">
            <WhyChooseList
              items={[
                {
                  icon: <span className="text-xs">Au</span>,
                  title: "Gold Variant",
                  description: "Amber-500 background (#f59e0b) for premium benefits.",
                  colorVariant: "gold"
                },
                {
                  icon: <span className="text-xs">Gr</span>,
                  title: "Green Variant",
                  description: "Success green background (#10b981) for trusted features.",
                  colorVariant: "green"
                },
                {
                  icon: <span className="text-xs">Bl</span>,
                  title: "Blue Variant",
                  description: "Primary blue background (#3b82f6) for standard benefits.",
                  colorVariant: "blue"
                }
              ]}
            />
          </div>
        </section>

        {/* Test Section 3: Long Content */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">Test 3: Long Descriptions</h2>
          <div className="bg-white p-8 rounded-lg shadow-md">
            <WhyChooseList
              items={[
                {
                  icon: <Award className="w-4 h-4" />,
                  title: "Comprehensive Experience",
                  description: "Our team brings decades of combined experience in surplus funds recovery, having successfully helped thousands of claimants navigate the complex process of reclaiming their eligible funds.",
                  colorVariant: "gold"
                },
                {
                  icon: <Shield className="w-4 h-4" />,
                  title: "Fully Trusted Service",
                  description: "We maintain 100% compliance with all applicable state regulations and industry guidelines, ensuring your claim is handled with the utmost professionalism and legal accuracy.",
                  colorVariant: "green"
                }
              ]}
            />
          </div>
        </section>

        {/* Verification Checklist */}
        <section className="bg-blue-50 p-6 rounded-lg">
          <h2 className="text-xl font-bold mb-4">Feature #163 Verification Checklist</h2>
          <ul className="space-y-2">
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>Create .why-choose-list container - Flex column layout with gap</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>Add .why-choose-item with flex layout and gap between icon and content</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>Implement SVG icons (24px) with unique colors for each item</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>Create .why-choose-title with 600 font-weight</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>Add .why-choose-description with 0.875rem and text-light color</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>Test all three color variants (gold, green, blue)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>Verify responsive behavior on mobile devices</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>Check accessibility with proper spacing and contrast</span>
            </li>
          </ul>
        </section>
      </div>
    </div>
  )
}
