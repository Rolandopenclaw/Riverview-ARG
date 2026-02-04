import { Metadata } from "next"
import { CountyPageTemplate, generateCountyMetadata } from "@/components/county"
import { getAllCounties } from "@/lib/counties-data"

// Get county data
const allCounties = getAllCounties()
const county = allCounties.find(c => c.id === "sc-florence")!

export const metadata: Metadata = generateCountyMetadata(county, "https://riverviewassetsrecoverygroup.com")

export default function FlorenceCountyPage() {
  return (
    <CountyPageTemplate
      county={county}
      baseUrl="https://riverviewassetsrecoverygroup.com"
    />
  )
}
