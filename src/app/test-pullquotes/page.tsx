import { PullQuote } from "@/components/ui/pullquote"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "PullQuote Component Test",
  description: "Testing pull quote variants and styles",
}

export default function PullQuoteTestPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-4xl font-bold mb-8">PullQuote Component Test</h1>

      <section className="space-y-8">
        <div>
          <h2 className="text-2xl font-semibold mb-4">Default Variant (Primary)</h2>
          <PullQuote>
            We&apos;ve helped over 10,000 Floridians recover their surplus funds
            from county foreclosure sales. Our expertise spans all 67 counties.
          </PullQuote>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">Default with Citation</h2>
          <PullQuote citation="John Smith, Miami-Dade County">
            Riverview Assets Recovery made the entire process seamless. I received
            my surplus funds in just 4 weeks. Highly recommend their services!
          </PullQuote>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">Accent Variant (Green)</h2>
          <PullQuote variant="accent">
            Florida law gives former property owners up to 2 years from the
            foreclosure sale date to claim their surplus funds. Don&apos;t miss
            your deadline!
          </PullQuote>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">Accent with Citation</h2>
          <PullQuote variant="accent" citation="Sarah Johnson, Broward County">
            Professional, efficient, and transparent. They kept me informed every
            step of the way and got me back $12,000 I didn&apos;t know I was entitled to.
          </PullQuote>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">Muted Variant (Gray)</h2>
          <PullQuote variant="muted">
            Our team of specialists handles all paperwork, court filings, and
            follow-up with county clerks. You pay nothing upfront.
          </PullQuote>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">Size Variants</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium mb-2">Small Size</h3>
              <PullQuote size="sm">
                Compact pull quote for smaller spaces or sidebars.
              </PullQuote>
            </div>
            <div>
              <h3 className="text-lg font-medium mb-2">Medium Size (Default)</h3>
              <PullQuote size="md">
                Standard pull quote size for most content sections.
              </PullQuote>
            </div>
            <div>
              <h3 className="text-lg font-medium mb-2">Large Size</h3>
              <PullQuote size="lg">
                Large, impactful pull quote for hero sections or featured content.
                Perfect for emphasizing key statistics or important testimonials.
              </PullQuote>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">Without Icon</h2>
          <PullQuote icon={false}>
            Sometimes you want a cleaner look without the decorative quotation mark.
            The icon is optional.
          </PullQuote>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">Multi-Paragraph Content</h2>
          <PullQuote citation="Maria Garcia, Harris County">
            I had no idea I could claim surplus funds after my property was sold
            at a foreclosure auction. Riverview Assets Recovery found me and
            explained the entire process.{"\n\n"}
            They handled everything professionally and I received my funds
            within 6 weeks. I can&apos;t thank them enough for their help
            during a difficult time.
          </PullQuote>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">Key Statistics Example</h2>
          <PullQuote variant="accent" size="lg">
            Over $50 million in surplus funds go unclaimed in Florida every year.
            Don&apos;t let your county&apos;s surplus become part of that statistic.
          </PullQuote>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">Dark Mode Support</h2>
          <p className="text-muted-foreground mb-4">
            All pull quote variants automatically adapt to dark mode with proper
            contrast and visibility.
          </p>
        </div>
      </section>
    </div>
  )
}
