import { Metadata } from "next"
import { CountyPageTemplate, generateCountyMetadata } from "@/components/county"
import { getCountyBySlug } from "@/lib/counties-db-data"

// Get county data from database
async function getCountyData() {
  return await getCountyBySlug('miami-dade');
}

export const metadata: Metadata = {
  title: 'Miami-Dade County, Florida - Surplus Funds Recovery',
  description: 'Recover surplus funds from Miami-Dade County foreclosures and tax deeds. Expert help with Florida surplus claims.',
}

export default async function MiamiDadeCountyPage() {
  const county = await getCountyData();

  if (!county) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h1>❌ County Not Found</h1>
        <p>Miami-Dade county data not found in database.</p>
      </div>
    );
  }

  return (
    <CountyPageTemplate
      county={county}
      baseUrl="https://riverviewassetsrecoverygroup.com"
    />
  );
}
