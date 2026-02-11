import { InfoItem } from "@/components/ui/info-item"
import { CitiesNeighborsCard } from "@/components/ui/cities-neighbors-card"

export default function TestComponentsPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-16">
        <h1 className="text-4xl font-bold text-center mb-4">
          Feature #155 & #156 Test Page
        </h1>
        <p className="text-center text-muted-foreground mb-12">
          Testing InfoItem and CitiesNeighborsCard components
        </p>

        {/* Feature #155: InfoItem Component Tests */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">InfoItem Component</h2>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {/* Test 1: Address info */}
            <InfoItem
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              }
              label="Address"
              value="123 Main Street, Suite 100"
            />

            {/* Test 2: Phone with link */}
            <InfoItem
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M22 16.92v3a2 2 0 01-2-2H6a2 2 0 01-2-2V9.31l6.14-6.15a2 2 0 012.12-.65l2.91 2.9a2 2 0 01.59-.28V7a2 2 0 00-2-2h-2.17zM9 14h6" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l-4 4 6-6" />
                </svg>
              }
              label="Phone"
              value="(555) 123-4567"
              href="tel:5551234567"
              variant="hoverable"
            />

            {/* Test 3: Hours */}
            <InfoItem
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" strokeWidth={2} />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6l4 2" />
                </svg>
              }
              label="Hours"
              value="Mon-Fri: 9:00 AM - 5:00 PM"
            />

            {/* Test 4: Website link */}
            <InfoItem
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" strokeWidth={2} />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2 12h20" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2a15.3 15.3 0 0115 15.3 0 01-4 0 12 2 2 0 01-4-4zm0 0h-4m4 0h-4m4 0h-4" />
                </svg>
              }
              label="Website"
              value="clerk.example.com"
              href="https://clerk.example.com"
              variant="hoverable"
            />

            {/* Test 5: Email */}
            <InfoItem
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M22 6l-10 7L2 6" />
                </svg>
              }
              label="Email"
              value="contact@example.com"
              href="mailto:contact@example.com"
              variant="hoverable"
            />

            {/* Test 6: Multiple line address */}
            <InfoItem
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              }
              label="Mailing Address"
              value="PO Box 12345, City, FL 33330"
            />
          </div>
        </section>

        {/* Feature #156: CitiesNeighborsCard Component Tests */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">CitiesNeighborsCard Component</h2>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Test 1: Cities only */}
            <div>
              <h3 className="text-lg font-medium mb-3 text-muted-foreground">
                Cities Only (6 cities)
              </h3>
              <CitiesNeighborsCard
                cities={[
                  { name: "Miami" },
                  { name: "Fort Lauderdale" },
                  { name: "Hollywood" },
                  { name: "Miramar" },
                  { name: "Pembroke Pines" },
                  { name: "Davie" }
                ]}
              />
            </div>

            {/* Test 2: Neighbors only */}
            <div>
              <h3 className="text-lg font-medium mb-3 text-muted-foreground">
                Neighbors Only
              </h3>
              <CitiesNeighborsCard
                neighbors={[
                  { name: "Broward County", slug: "broward" },
                  { name: "Palm Beach County", slug: "palm-beach" },
                  { name: "Miami-Dade County", slug: "miami-dade" }
                ]}
                stateSlug="florida"
              />
            </div>

            {/* Test 3: Both cities and neighbors */}
            <div>
              <h3 className="text-lg font-medium mb-3 text-muted-foreground">
                Cities + Neighbors (with title)
              </h3>
              <CitiesNeighborsCard
                title="Nearby Areas"
                cities={[
                  { name: "Tampa" },
                  { name: "St. Petersburg" },
                  { name: "Clearwater" },
                  { name: "Orlando" },
                  { name: "Jacksonville" },
                  { name: "Miami" }
                ]}
                neighbors={[
                  { name: "Orange County", slug: "orange" },
                  { name: "Seminole County", slug: "seminole" },
                  { name: "Volusia County", slug: "volusia" }
                ]}
                stateSlug="florida"
              />
            </div>

            {/* Test 4: Less than 6 cities */}
            <div>
              <h3 className="text-lg font-medium mb-3 text-muted-foreground">
                Less Than 6 Cities
              </h3>
              <CitiesNeighborsCard
                cities={[
                  { name: "Tallahassee" },
                  { name: "Jacksonville" }
                ]}
                neighbors={[
                  { name: "Gadsden County", slug: "gadsden" },
                  { name: "Duval County", slug: "duval" }
                ]}
                stateSlug="florida"
              />
            </div>
          </div>
        </section>

        {/* Combined Layout Test */}
        <section>
          <h2 className="text-2xl font-semibold mb-6">
            Combined Layout Test (Real-world usage)
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Left: InfoItems */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Contact Information</h3>
              <InfoItem
                icon={
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                }
                label="Address"
                value="100 SE Ocean Blvd, Stuart, FL 34994"
              />
              <InfoItem
                icon={
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M22 16.92v3a2 2 0 01-2-2H6a2 2 0 01-2-2V9.31l6.14-6.15a2 2 0 012.12-.65l2.91 2.9a2 2 0 01.59-.28V7a2 2 0 00-2-2h-2.17zM9 14h6" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l-4 4 6-6" />
                  </svg>
                }
                label="Phone"
                value="(772) 288-5700"
                href="tel:7722885700"
                variant="hoverable"
              />
              <InfoItem
                icon={
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" strokeWidth={2} />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6l4 2" />
                  </svg>
                }
                label="Hours"
                value="Mon-Fri: 8:30 AM - 5:00 PM"
              />
              <InfoItem
                icon={
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" strokeWidth={2} />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2 12h20" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2a15.3 15.3 0 0115 15.3 0 01-4 0 12 2 2 2 0 01-4-4zm0 0h-4m4 0h-4m4 0h-4" />
                  </svg>
                }
                label="Website"
                value="www.martinclerk.com"
                href="https://www.martinclerk.com"
                variant="hoverable"
              />
            </div>

            {/* Right: CitiesNeighborsCard */}
            <div>
              <h3 className="text-lg font-semibold mb-3">Local Area</h3>
              <CitiesNeighborsCard
                title="Major Cities & Neighbors"
                cities={[
                  { name: "Stuart" },
                  { name: "Jensen Beach" },
                  { name: "Palm City" },
                  { name: "Hobe Sound" },
                  { name: "Indiantown" },
                  { name: "Port Salerno" }
                ]}
                neighbors={[
                  { name: "St. Lucie County", slug: "st-lucie" },
                  { name: "Palm Beach County", slug: "palm-beach" },
                  { name: "Okeechobee County", slug: "okeechobee" }
                ]}
                stateSlug="florida"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
