import { Metadata } from "next"
import { generateSEO } from "@/lib/seo"
import HowItWorksClient from "./how-it-works-client"

export const metadata: Metadata = generateSEO({
  title: "How Surplus Funds Recovery Works - Step by Step Process",
  description: "Learn our proven 4-step process for recovering surplus funds from Florida tax deed sales and foreclosures. Free eligibility check, document retrieval, claim filing, and funds recovery.",
  path: "/how-it-works",
  keywords: [
    "surplus funds recovery process",
    "how to recover surplus funds Florida",
    "tax deed surplus recovery steps",
    "foreclosure surplus recovery process",
    "surplus funds claim process"
  ]
})

export default function HowItWorksPage() {
  return <HowItWorksClient />
}