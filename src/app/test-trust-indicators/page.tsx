import { Check } from "lucide-react"

export const metadata = {
  title: "Trust Indicators Test - Feature #174",
  description: "Test page for trust indicators component",
}

export default function TrustIndicatorsTestPage() {
  return (
    <main style={{ padding: "40px", background: "#0F172A", minHeight: "100vh" }}>
      <h1 style={{ color: "white", marginBottom: "40px", fontSize: "2rem" }}>
        Trust Indicators Test - Feature #174
      </h1>

      {/* Trust Indicators Component */}
      <div className="trust-indicators">
        <div className="trust-indicator">
          <Check className="trust-indicator__icon" aria-hidden="true" />
          <span className="trust-indicator__text">No upfront fees</span>
        </div>

        <div className="trust-indicator">
          <Check className="trust-indicator__icon" aria-hidden="true" />
          <span className="trust-indicator__text">County procedure experts</span>
        </div>

        <div className="trust-indicator">
          <Check className="trust-indicator__icon" aria-hidden="true" />
          <span className="trust-indicator__text">Florida Statutes Chapter 197 compliant</span>
        </div>
      </div>

      {/* Testing documentation */}
      <div style={{ marginTop: "60px", color: "white", opacity: 0.8 }}>
        <h2 style={{ fontSize: "1.5rem", marginBottom: "20px" }}>
          Feature #174 Requirements Checklist:
        </h2>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li style={{ marginBottom: "10px" }}>✅ Create .trust-indicator with flex layout and gap</li>
          <li style={{ marginBottom: "10px" }}>✅ Add SVG checkmark icon (18px) in green</li>
          <li style={{ marginBottom: "10px" }}>✅ Implement text with 0.875rem and white color</li>
          <li style={{ marginBottom: "10px" }}>✅ Add top border and padding to trust indicators container</li>
          <li style={{ marginBottom: "10px" }}>✅ Display messages: 'No upfront fees', 'County procedure experts', statute reference</li>
        </ul>

        <h3 style={{ fontSize: "1.2rem", marginTop: "30px", marginBottom: "15px" }}>
          CSS Classes Created:
        </h3>
        <ul style={{ listStyle: "none", padding: 0, fontFamily: "monospace", fontSize: "0.9rem" }}>
          <li style={{ marginBottom: "8px" }}>.trust-indicators (container with flex layout, top border, padding)</li>
          <li style={{ marginBottom: "8px" }}>.trust-indicator (individual indicator with flex and gap)</li>
          <li style={{ marginBottom: "8px" }}>.trust-indicator__icon (18px green checkmark)</li>
          <li style={{ marginBottom: "8px" }}>.trust-indicator__text (14px white text)</li>
        </ul>
      </div>
    </main>
  )
}
