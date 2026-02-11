import { Timeline, TimelineItem } from "@/components/ui/timeline"

export default function TestTimelinePage() {
  return (
    <div className="container mx-auto py-16">
      <h1 className="text-4xl font-bold mb-8">Timeline Component Test</h1>

      <h2 className="text-2xl font-semibold mb-4">5-Step Recovery Process</h2>

      <Timeline>
        <TimelineItem status="completed">
          <span className="timeline-step">Step 1</span>
          <h3 className="timeline-title">Confirm Surplus Funds Exist</h3>
          <p className="timeline-description">
            Contact county clerk where your property was located to verify surplus funds exist and confirm deadline.
          </p>
        </TimelineItem>

        <TimelineItem status="completed">
          <span className="timeline-step">Step 2</span>
          <h3 className="timeline-title">Gather Required Documentation</h3>
          <p className="timeline-description">
            Collect property ownership proof, identification, and any additional documents required by your specific county.
          </p>
        </TimelineItem>

        <TimelineItem status="active">
          <span className="timeline-step">Step 3</span>
          <h3 className="timeline-title">Complete Claim Forms</h3>
          <p className="timeline-description">
            Fill out county-specific surplus fund claim forms with accurate information matching your supporting documents.
          </p>
        </TimelineItem>

        <TimelineItem status="default">
          <span className="timeline-step">Step 4</span>
          <h3 className="timeline-title">File Claim with County</h3>
          <p className="timeline-description">
            Submit your completed claim forms and supporting documentation to appropriate county clerk's office.
          </p>
        </TimelineItem>

        <TimelineItem status="default">
          <span className="timeline-step">Step 5</span>
          <h3 className="timeline-title">Receive Disbursement</h3>
          <p className="timeline-description">
            Once approved, receive your surplus funds payment via check or electronic transfer.
          </p>
        </TimelineItem>
      </Timeline>

      <div className="mt-16">
        <h2 className="text-2xl font-semibold mb-4">Component Features</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>✅ Vertical line (2px) created with ::before pseudo-element</li>
          <li>✅ Circular markers (16px) positioned at left: -7px, top: 4px</li>
          <li>✅ Three marker states: completed (filled), active (green), default (white)</li>
          <li>✅ Timeline content with proper padding-left for spacing</li>
          <li>✅ Step label (0.75rem, uppercase, letter-spacing)</li>
          <li>✅ Title (1.125rem, 600 font-weight)</li>
          <li>✅ Description (0.9375rem, muted-foreground color)</li>
          <li>✅ Reduced motion support</li>
          <li>✅ Responsive design</li>
        </ul>
      </div>
    </div>
  )
}
