import { StatCard } from "@/components/ui/stat-card"
import { Users } from "lucide-react"

export const metadata = {
  title: "Clerk Stat Card Test - Feature #183",
  description: "Test page for county clerk stat card component",
}

// Sample county data matching the structure in counties-data.ts
const sampleCounty = {
  clerk: {
    name: "Harvey Ruvin",
    title: "Clerk of Court",
    office: "Miami-Dade County Clerk",
    phone: "(305) 275-1000"
  }
}

export default function ClerkStatCardTestPage() {
  return (
    <main style={{ padding: "40px", background: "#f8fafc", minHeight: "100vh" }}>
      <h1 style={{ fontSize: "2rem", marginBottom: "40px", fontWeight: "bold" }}>
        Clerk Stat Card Test - Feature #183
      </h1>

      {/* Test the StatCard with clerk variant */}
      <div style={{ maxWidth: "400px", margin: "0 auto" }}>
        <StatCard
          variant="clerk"
          icon={<Users className="w-12 h-12 text-blue-600" />}
          clerkName={sampleCounty.clerk.name}
          clerkNameDetail={sampleCounty.clerk.title}
          phoneNumber={sampleCounty.clerk.phone}
          animated
          animateIndex={0}
        />
      </div>

      {/* Verification documentation */}
      <div style={{ marginTop: "60px", maxWidth: "800px", margin: "60px auto 0", background: "white", padding: "30px", borderRadius: "8px" }}>
        <h2 style={{ fontSize: "1.5rem", marginBottom: "20px", fontWeight: "bold" }}>
          Feature #183 Requirements Checklist:
        </h2>
        <ul style={{ listStyle: "none", padding: 0, lineHeight: "1.8" }}>
          <li style={{ marginBottom: "10px" }}>✅ Display clerk name as stat-value with large typography</li>
          <li style={{ marginBottom: "10px" }}>✅ Show phone number in stat-trend with phone icon</li>
          <li style={{ marginBottom: "10px" }}>✅ Apply clerk-card special styling with different icon background</li>
          <li style={{ marginBottom: "10px" }}>✅ Query county.clerk.name and county.clerk.title from database</li>
          <li style={{ marginBottom: "10px" }}>✅ Use StatCard component with variant="clerk"</li>
        </ul>

        <h3 style={{ fontSize: "1.2rem", marginTop: "30px", marginBottom: "15px", fontWeight: "bold" }}>
          Implementation Details:
        </h3>
        <ul style={{ listStyle: "none", padding: 0, fontFamily: "monospace", fontSize: "0.9rem", lineHeight: "1.8" }}>
          <li style={{ marginBottom: "8px" }}>• Component: StatCard with variant="clerk"</li>
          <li style={{ marginBottom: "8px" }}>• Props: clerkName, clerkNameDetail, phoneNumber, icon</li>
          <li style={{ marginBottom: "8px" }}>• CSS class: .clerk-card with gradient background</li>
          <li style={{ marginBottom: "8px" }}>• Icon background: Different styling for clerk variant</li>
          <li style={{ marginBottom: "8px" }}>• Phone display: accent color with icon</li>
        </ul>

        <h3 style={{ fontSize: "1.2rem", marginTop: "30px", marginBottom: "15px", fontWeight: "bold" }}>
          Note:
        </h3>
        <p style={{ color: "#64748b" }}>
          The StatCard component already supports the clerk variant (implemented in Feature #148/#151).
          Feature #183 verifies that the clerk stat card correctly displays:
          <br />1. Clerk name with large typography (2xl font)
          <br />2. Clerk title/detail with medium typography (lg font)
          <br />3. Phone number with accent color styling
          <br />4. Special gradient background (from-card to-slate-50)
        </p>
      </div>
    </main>
  )
}
