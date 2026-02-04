import { Metadata } from "next"
import { CountyPageTemplate, generateCountyMetadata } from "@/components/county"
import { getAllCounties } from "@/lib/counties-data"

// Get county data
const allCounties = getAllCounties()
const county = allCounties.find(c => c.id === "la-east-baton-rouge")!

export const metadata: Metadata = generateCountyMetadata(county, "https://riverviewassetsrecoverygroup.com")

export default function EastBatonRougeParishPage() {
  return (
    <CountyPageTemplate
      county={county}
      baseUrl="https://riverviewassetsrecoverygroup.com"
    />
  )
}
