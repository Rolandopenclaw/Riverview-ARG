import { Callout } from "@/components/ui/callout"

export const metadata = {
  title: "Callout Component Test - Feature #52",
  description: "Testing callout component variants for WCAG AA compliance",
}

export default function CalloutTestPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-4xl font-bold mb-2">Callout Component Test</h1>
        <p className="text-muted-foreground mb-8">Feature #52: Key information callout boxes</p>

        {/* Info Callout */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Info Callout</h2>
          <Callout variant="info" title="Important Information">
            This is an info callout box designed to draw attention to important information.
            It uses a blue color scheme with an info icon to indicate informational content.
            The contrast ratio meets WCAG AA standards for accessibility.
          </Callout>
        </section>

        {/* Warning Callout */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Warning Callout</h2>
          <Callout variant="warning" title="Warning Notice">
            This is a warning callout box designed to alert users to potential issues or important cautions.
            It uses an amber color scheme with a warning triangle icon.
            The high contrast ensures readability while conveying urgency.
          </Callout>
        </section>

        {/* Success Callout */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Success Callout</h2>
          <Callout variant="success" title="Success Message">
            This is a success callout box designed to confirm successful actions or positive outcomes.
            It uses a green color scheme with a checkmark icon.
            The soothing green color indicates successful completion.
          </Callout>
        </section>

        {/* Callout without title */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Callout Without Title</h2>
          <Callout variant="info">
            This callout doesn't have a title. It's useful for simple informational messages
            that don't require a heading. The icon is still displayed to indicate the type of message.
          </Callout>
        </section>

        {/* Callout without icon */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Callout Without Icon</h2>
          <Callout variant="warning" title="Note" icon={false}>
            This callout has the icon disabled. Sometimes you may want to display a callout
            without an icon for a cleaner, simpler appearance.
          </Callout>
        </section>

        {/* Multiple callouts in sequence */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Multiple Callouts</h2>
          <Callout variant="info" title="Step 1">
            First, ensure you have all necessary documentation ready before beginning the process.
          </Callout>
          <Callout variant="warning" title="Step 2">
            Next, carefully review all requirements to avoid any delays in processing.
          </Callout>
          <Callout variant="success" title="Step 3">
            Finally, submit your application and wait for confirmation within 24-48 hours.
          </Callout>
        </section>

        {/* Long content test */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Long Content Test</h2>
          <Callout variant="info" title="Detailed Information">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
            Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            This tests how the callout component handles longer content while maintaining readability and visual appeal.
          </Callout>
        </section>
      </div>
    </div>
  )
}
