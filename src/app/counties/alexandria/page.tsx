import { Metadata } from "next"
import { CountyPageTemplate, generateCountyMetadata } from "@/components/county"
import { getAllCounties } from "@/lib/counties-data"

// Get county data
const allCounties = getAllCounties()
const county = allCounties.find(c => c.id === "va-alexandria")!

export const metadata: Metadata = generateCountyMetadata(county, "https://riverviewassetsrecoverygroup.com")

export default function AlexandriaCityPage() {
  return (
    <CountyPageTemplate
      county={county}
      baseUrl="https://riverviewassetsrecoverygroup.com"
    />
  )
}
