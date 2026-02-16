import Fuse from 'fuse.js'

export type Region = 'South' | 'Midwest' | 'Northeast' | 'West'

export type SortOption = 'name-asc' | 'name-desc' | 'population-desc' | 'population-asc' | 'counties-desc' | 'counties-asc'

export interface LegalStatute {
  citation: string
  description: string
  category: 'tax_deed' | 'foreclosure' | 'general'
  url?: string // Optional link to full statute text
}

export interface StateData {
  id: string
  name: string
  abbreviation: string
  slug: string
  subdomain: string
  population: string
  countiesCount: number
  description: string
  image: string
  capital: string
  topCounties: string[]
  deadline: string
  color: string
  region: Region
  nearbyStates: string[] // Array of state IDs that are geographically adjacent
  legalStatutes: LegalStatute[] // State-specific legal statutes for surplus recovery
}

export const statesData: StateData[] = [
  {
    id: "florida",
    name: "Florida",
    abbreviation: "FL",
    slug: "florida",
    subdomain: "florida",
    population: "23.3M",
    countiesCount: 67,
    description: "Comprehensive surplus funds recovery across all 67 Florida counties. From Miami to Pensacola, we help property owners recover tax deed and foreclosure surplus funds.",
    image: "/images/states/florida.jpg",
    capital: "Tallahassee",
    topCounties: ["Miami-Dade", "Broward", "Palm Beach", "Hillsborough", "Orange"],
    deadline: "Varies by county (1-4 years)",
    color: "from-blue-600 to-blue-800",
    region: "South",
    nearbyStates: ["georgia", "alabama"],
    legalStatutes: [
      {
        citation: "Fla. Stat. § 197.502",
        description: "Tax deed sales - county must hold surplus funds for former owner or claimant. Surplus funds are any amount received from the sale in excess of the tax deed amount, costs, and fees.",
        category: "tax_deed",
        url: "http://www.leg.state.fl.us/statutes/index.cfm?App=Mode&Search_String=&URL=0100-0199/0197/Sections/0197.502.html"
      },
      {
        citation: "Fla. Stat. § 197.403",
        description: "Tax deed application process - establishes timeline for claiming excess funds. Claim must be made within specified timeframe after sale.",
        category: "tax_deed",
        url: "http://www.leg.state.fl.us/statutes/index.cfm?App=Mode&Search_String=&URL=0100-0199/0197/Sections/0197.403.html"
      },
      {
        citation: "Fla. Stat. § 702.06",
        description: "Foreclosure surplus - distribution of excess funds from mortgage foreclosure sales to former owner or lienholders.",
        category: "foreclosure",
        url: "http://www.leg.state.fl.us/statutes/index.cfm?App=Mode&Search_String=&URL=0600-0699/0702/Sections/0702.06.html"
      },
      {
        citation: "Fla. Stat. § 45.031",
        description: "Judicial sale surplus - court must distribute excess funds from judicial sales (including foreclosures) to proper parties.",
        category: "foreclosure",
        url: "http://www.leg.state.fl.us/statutes/index.cfm?App=Mode&Search_String=&URL=0030-0039/0045/Sections/0045.031.html"
      },
      {
        citation: "Fla. Stat. § 717.101",
        description: "Disposal of surplus funds from tax deed sales - county procedures for holding and distributing surplus to eligible claimants.",
        category: "tax_deed",
        url: "http://www.leg.state.fl.us/statutes/index.cfm?App=Mode&Search_String=&URL=0700-0799/0717/Sections/0717.101.html"
      }
    ]
  },
  {
    id: "texas",
    name: "Texas",
    abbreviation: "TX",
    slug: "texas",
    subdomain: "texas",
    population: "30.5M",
    countiesCount: 254,
    description: "Expert surplus recovery services across Texas. We navigate the unique county-specific procedures to help you recover your excess funds.",
    image: "/images/states/texas.jpg",
    capital: "Austin",
    topCounties: ["Harris", "Dallas", "Tarrant", "Bexar", "Travis"],
    deadline: "Varies by county (1-2 years)",
    color: "from-red-600 to-red-800",
    region: "South",
    nearbyStates: ["louisiana"],
    legalStatutes: [
      {
        citation: "Tex. Prop Code § 24.003",
        description: "Tax foreclosure surplus funds belong to former owner at time of foreclosure. County must distribute excess proceeds to entitled parties.",
        category: "tax_deed",
        url: "https://statutes.capitol.texas.gov/Docs/PR/htm/PR.24.htm"
      },
      {
        citation: "Tex. Prop Code § 24.007",
        description: "Distribution of excess proceeds from tax foreclosure sales. Constable must pay surplus to former owner or lienholders.",
        category: "tax_deed",
        url: "https://statutes.capitol.texas.gov/Docs/PR/htm/PR.24.htm"
      },
      {
        citation: "Tex. Prop Code § 51.012",
        description: "Sheriff's sale surplus - excess funds from foreclosure sales belong to former property owner.",
        category: "foreclosure",
        url: "https://statutes.capitol.texas.gov/Docs/PR/htm/PR.51.htm"
      },
      {
        citation: "Tex. Civ. Prac. & Rem. Code § 34.021",
        description: "Judgment sale surplus - court must determine entitlement to excess funds from foreclosure sales.",
        category: "foreclosure",
        url: "https://statutes.capitol.texas.gov/Docs/CP/htm/CP.34.htm"
      }
    ]
  },
  {
    id: "georgia",
    name: "Georgia",
    abbreviation: "GA",
    slug: "georgia",
    subdomain: "georgia",
    population: "11.0M",
    countiesCount: 159,
    description: "Helping Georgia property owners recover surplus funds from tax sales and foreclosures across all 159 counties.",
    image: "/images/states/georgia.jpg",
    capital: "Atlanta",
    topCounties: ["Fulton", "Gwinnett", "Cobb", "DeKalb", "Chatham"],
    deadline: "Varies by county",
    color: "from-green-600 to-green-800",
    region: "South",
    nearbyStates: ["florida", "alabama", "tennessee", "north-carolina", "south-carolina"],
    legalStatutes: [
      {
        citation: "OCGA § 48-4-95",
        description: "Tax deed surplus - county must pay excess to former owner or lienholder after tax sale. Tax commissioner must determine rightful claimant.",
        category: "tax_deed",
        url: "https://law.justia.com/codes/georgia/2022/title-48/chapter-4/section-48-4-95/"
      },
      {
        citation: "OCGA § 9-13-60",
        description: "Foreclosure sale surplus - distribution of excess funds from foreclosure sales to former owner or senior lienholders.",
        category: "foreclosure",
        url: "https://law.justia.com/codes/georgia/2022/title-9/chapter-13/section-9-13-60/"
      },
      {
        citation: "OCGA § 48-4-20",
        description: "Tax levy and sale procedures - establishes timeline for claiming surplus funds from tax executions.",
        category: "tax_deed",
        url: "https://law.justia.com/codes/georgia/2022/title-48/chapter-4/section-48-4-20/"
      }
    ]
  },
  {
    id: "alabama",
    name: "Alabama",
    abbreviation: "AL",
    slug: "alabama",
    subdomain: "alabama",
    population: "5.1M",
    countiesCount: 67,
    description: "Professional surplus recovery services throughout Alabama. We understand local procedures and help maximize your recovery.",
    image: "/images/states/alabama.jpg",
    capital: "Montgomery",
    topCounties: ["Jefferson", "Mobile", "Madison", "Baldwin", "Shelby"],
    deadline: "Varies by county (6-12 months)",
    color: "from-yellow-600 to-yellow-800",
    region: "South",
    nearbyStates: ["florida", "georgia", "tennessee"],
    legalStatutes: [
      {
        citation: "ALA CODE § 40-10-130",
        description: "Tax sale surplus - distribution to former owner. Probate judge must order distribution of excess funds after payment of all costs.",
        category: "tax_deed",
        url: "https://law.justia.com/codes/alabama/2022/title-40/chapter-10/section-40-10-130/"
      },
      {
        citation: "ALA CODE § 6-5-247",
        description: "Foreclosure sale surplus - mortgage foreclosure excess funds belong to former owner, not mortgagee.",
        category: "foreclosure",
        url: "https://law.justia.com/codes/alabama/2022/title-6/chapter-5/section-6-5-247/"
      }
    ]
  },
  {
    id: "north-carolina",
    name: "North Carolina",
    abbreviation: "NC",
    slug: "north-carolina",
    subdomain: "northcarolina",
    population: "10.7M",
    countiesCount: 100,
    description: "North Carolina surplus fund recovery experts. We handle the complex procedures to help you recover what's rightfully yours.",
    image: "/images/states/north-carolina.jpg",
    capital: "Raleigh",
    topCounties: ["Wake", "Mecklenburg", "Guilford", "Forsyth", "Durham"],
    deadline: "Varies by county",
    color: "from-blue-500 to-blue-700",
    region: "South",
    nearbyStates: ["virginia", "tennessee", "georgia", "south-carolina"],
    legalStatutes: [
      {
        citation: "NC Gen Stat § 105-375",
        description: "Tax foreclosure surplus - distribution to interested parties. Clerk of superior court must distribute excess funds after foreclosure sale.",
        category: "tax_deed",
        url: "https://www.ncleg.net/EnactedLegislation/Statutes/HTML/BySection/Chapter_105/GS_105-375.html"
      },
      {
        citation: "NC Gen Stat § 105-374",
        description: "Tax collection and foreclosure procedures - establishes process for claiming surplus from tax foreclosures.",
        category: "tax_deed",
        url: "https://www.ncleg.net/EnactedLegislation/Statutes/HTML/BySection/Chapter_105/GS_105-374.html"
      }
    ]
  },
  {
    id: "tennessee",
    name: "Tennessee",
    abbreviation: "TN",
    slug: "tennessee",
    subdomain: "tennessee",
    population: "7.1M",
    countiesCount: 95,
    description: "Expert surplus recovery across Tennessee. From Nashville to Memphis, we help property owners navigate the recovery process.",
    image: "/images/states/tennessee.jpg",
    capital: "Nashville",
    topCounties: ["Shelby", "Davidson", "Knox", "Hamilton", "Sumner"],
    deadline: "Varies by county",
    color: "from-indigo-600 to-indigo-800",
    region: "South",
    nearbyStates: ["virginia", "north-carolina", "georgia", "alabama"],
    legalStatutes: [
      {
        citation: "Tenn. Code Ann. § 67-5-2507",
        description: "Tax sale surplus - excess funds belong to former owner. County trustee must distribute surplus to proper parties.",
        category: "tax_deed",
        url: "https://www.tn.gov/assets/entities/treasury/attachments/tn_code_67-5-2507.pdf"
      },
      {
        citation: "Tenn. Code Ann. § 66-8-205",
        description: "Trustee's sale surplus - distribution of excess proceeds from foreclosure sales to former owner or lienholders.",
        category: "foreclosure",
        url: "https://www.tncourts.gov/sites/default/files/articles/trustee_deed_sales.pdf"
      }
    ]
  },
  {
    id: "california",
    name: "California",
    abbreviation: "CA",
    slug: "california",
    subdomain: "california",
    population: "39.0M",
    countiesCount: 58,
    description: "California surplus fund recovery specialists. We navigate the complex county procedures to help you recover excess funds.",
    image: "/images/states/california.jpg",
    capital: "Sacramento",
    topCounties: ["Los Angeles", "San Diego", "Orange", "Riverside", "San Bernardino"],
    deadline: "Varies by county (1-3 years)",
    color: "from-yellow-500 to-orange-600",
    region: "West",
    nearbyStates: ["colorado"],
    legalStatutes: [
      {
        citation: "Cal. Rev. & Tax. Code § 3701",
        description: "Tax sale surplus - excess proceeds deposited with county treasurer. Must be distributed to former owner or entitled parties.",
        category: "tax_deed",
        url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=RTC&sectionNum=3701"
      },
      {
        citation: "Cal. Rev. & Tax. Code § 3703",
        description: "Claim procedures for tax sale surplus - establishes claim filing requirements and distribution timeline.",
        category: "tax_deed",
        url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=RTC&sectionNum=3703"
      },
      {
        citation: "Cal. Code Civ. Proc. § 729.080",
        description: "Foreclosure sale surplus - distribution of excess funds from trustee's sale to former owner or lienholders.",
        category: "foreclosure",
        url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CCP&sectionNum=729.080"
      }
    ]
  },
  {
    id: "colorado",
    name: "Colorado",
    abbreviation: "CO",
    slug: "colorado",
    subdomain: "colorado",
    population: "5.9M",
    countiesCount: 64,
    description: "Professional surplus recovery services across Colorado. We help property owners recover funds from tax sales and foreclosures.",
    image: "/images/states/colorado.jpg",
    capital: "Denver",
    topCounties: ["Denver", "El Paso", "Arapahoe", "Jefferson", "Douglas"],
    deadline: "Varies by county",
    color: "from-cyan-600 to-cyan-800",
    region: "West",
    nearbyStates: ["texas"],
    legalStatutes: [
      {
        citation: "Colo. Rev. Stat. § 39-11-138",
        description: "Tax sale surplus - treasurer must hold and distribute excess funds to former owner or entitled parties.",
        category: "tax_deed",
        url: "https://codes.findlaw.com/co/title-39-taxation/co-rev-st-sect-39-11-138.html"
      },
      {
        citation: "Colo. Rev. Stat. § 38-38-307",
        description: "Foreclosure sale surplus - public trustee must distribute excess proceeds from foreclosure sales.",
        category: "foreclosure",
        url: "https://codes.findlaw.com/co/title-38-property-real-and-personal/co-rev-st-sect-38-38-307.html"
      }
    ]
  },
  {
    id: "louisiana",
    name: "Louisiana",
    abbreviation: "LA",
    slug: "louisiana",
    subdomain: "louisiana",
    population: "4.6M",
    countiesCount: 64,
    description: "Louisiana surplus recovery specialists. We understand the unique parish system and Civil Code procedures to help you recover excess funds.",
    image: "/images/states/louisiana.jpg",
    capital: "Baton Rouge",
    topCounties: ["East Baton Rouge", "Jefferson", "Orleans", "St. Tammany", "Lafayette"],
    deadline: "Varies by parish (up to 7 years)",
    color: "from-blue-700 to-purple-700",
    region: "South",
    nearbyStates: ["texas"],
    legalStatutes: [
      {
        citation: "La. Stat. Ann. § 47:2250",
        description: "Tax sale surplus - excess funds deposited with parish sheriff. Former owner may claim surplus within specified timeframe.",
        category: "tax_deed",
        url: "https://law.justia.com/codes/louisiana/2022/title-47/chapter-8/section-47-2250/"
      },
      {
        citation: "La. Civ. Code Art. 2699",
        description: "Foreclosure surplus - Louisiana Civil Code provisions for distribution of excess funds from judicial sales.",
        category: "foreclosure",
        url: "https://law.justia.com/codes/louisiana/2020/code-civil/iii-title-4/chapter-6/"
      }
    ]
  },
  {
    id: "virginia",
    name: "Virginia",
    abbreviation: "VA",
    slug: "virginia",
    subdomain: "virginia",
    population: "8.6M",
    countiesCount: 133,
    description: "Virginia surplus fund recovery experts. We navigate the county-specific procedures to help you recover what's rightfully yours.",
    image: "/images/states/virginia.jpg",
    capital: "Richmond",
    topCounties: ["Fairfax", "Virginia Beach", "Prince William", "Loudoun", "Chesterfield"],
    deadline: "Varies by county (1-2 years)",
    color: "from-red-700 to-red-900",
    region: "South",
    nearbyStates: ["north-carolina", "tennessee"],
    legalStatutes: [
      {
        citation: "Va. Code Ann. § 58.1-3965",
        description: "Tax sale surplus - excess funds held by treasurer. Former owner may claim surplus within specified period.",
        category: "tax_deed",
        url: "https://law.lis.virginia.gov/vacodefull/title58.1/chapter32/section58.1-3965/"
      },
      {
        citation: "Va. Code Ann. § 8.01-472",
        description: "Foreclosure sale surplus - commissioner must account for and distribute excess proceeds from foreclosure sales.",
        category: "foreclosure",
        url: "https://law.lis.virginia.gov/vacodefull/title8.01/chapter5/section8.01-472/"
      }
    ]
  },
  {
    id: "south-carolina",
    name: "South Carolina",
    abbreviation: "SC",
    slug: "south-carolina",
    subdomain: "southcarolina",
    population: "5.2M",
    countiesCount: 46,
    description: "South Carolina surplus recovery professionals. We understand local procedures including Master in Equity courts.",
    image: "/images/states/south-carolina.jpg",
    capital: "Columbia",
    topCounties: ["Greenville", "Richland", "Charleston", "Spartanburg", "Lexington"],
    deadline: "45 days from sale",
    color: "from-blue-800 to-blue-900",
    region: "South",
    nearbyStates: ["north-carolina", "georgia"],
    legalStatutes: [
      {
        citation: "S.C. Code Ann. § 12-51-50",
        description: "Tax sale surplus - county must hold excess funds for former owner. Master in Equity handles foreclosure surplus claims.",
        category: "tax_deed",
        url: "https://www.scstatehouse.gov/code/t12c051.php"
      },
      {
        citation: "S.C. Code Ann. § 29-15-30",
        description: "Judicial sale surplus - Master in Equity must account for and distribute excess proceeds from foreclosure sales.",
        category: "foreclosure",
        url: "https://www.scstatehouse.gov/code/t29c015.php"
      }
    ]
  },
  {
    id: "ohio",
    name: "Ohio",
    abbreviation: "OH",
    slug: "ohio",
    subdomain: "ohio",
    population: "11.8M",
    countiesCount: 88,
    description: "Ohio surplus fund recovery specialists. We help property owners recover funds from tax foreclosures and sheriff sales.",
    image: "/images/states/ohio.jpg",
    capital: "Columbus",
    topCounties: ["Franklin", "Cuyahoga", "Hamilton", "Summit", "Montgomery"],
    deadline: "Act immediately upon discovery",
    color: "from-red-600 to-slate-700",
    region: "Midwest",
    nearbyStates: [],
    legalStatutes: [
      {
        citation: "Ohio Rev. Code § 5721.23",
        description: "Tax foreclosure surplus - county auditor must hold excess funds for former owner. Claim must be filed within specified timeframe.",
        category: "tax_deed",
        url: "https://codes.ohio.gov/ohio-revised-code/section-5721.23"
      },
      {
        citation: "Ohio Rev. Code § 2329.17",
        description: "Sheriff's sale surplus - distribution of excess proceeds from foreclosure sales to former owner or lienholders.",
        category: "foreclosure",
        url: "https://codes.ohio.gov/ohio-revised-code/section-2329.17"
      }
    ]
  }
]

export function getStateById(id: string): StateData | undefined {
  return statesData.find(state => state.id === id)
}

export function getStateBySlug(slug: string): StateData | undefined {
  return statesData.find(state => state.slug === slug)
}

export function getStateByAbbreviation(abbreviation: string): StateData | undefined {
  return statesData.find(state => state.abbreviation === abbreviation)
}

export function getStatesBySearch(query: string): StateData[] {
  if (!query.trim()) {
    return statesData
  }

  // Configure Fuse.js for fuzzy search with typo tolerance
  const fuse = new Fuse(statesData, {
    keys: [
      { name: 'name', weight: 2.0 },      // State name has highest priority
      { name: 'abbreviation', weight: 1.5 }, // Abbreviation is second priority
      { name: 'topCounties', weight: 1.0 },  // Counties are referenced
    ],
    threshold: 0.3,        // 0.0 = perfect match, 1.0 = match anything. 0.3 is forgiving but precise
    distance: 100,         // Maximum distance to match pattern (higher = more lenient)
    minMatchCharLength: 2, // Minimum character length to trigger matching
    ignoreLocation: true,  // Ignore where in the string the match appears
    includeScore: false,   // Don't include score in results for performance
  })

  const results = fuse.search(query)
  return results.map(result => result.item)
}

export const REGIONS: Region[] = ['South', 'Midwest', 'Northeast', 'West']

export interface RegionGroup {
  region: Region
  states: StateData[]
}

export function getStatesByRegion(): RegionGroup[] {
  const grouped = statesData.reduce((acc, state) => {
    if (!acc[state.region]) {
      acc[state.region] = []
    }
    acc[state.region].push(state)
    return acc
  }, {} as Record<Region, StateData[]>)

  return REGIONS.map(region => ({
    region,
    states: grouped[region] || []
  })).filter(group => group.states.length > 0)
}

export function getStatesByRegionFiltered(filteredStates: StateData[]): RegionGroup[] {
  const grouped = filteredStates.reduce((acc, state) => {
    if (!acc[state.region]) {
      acc[state.region] = []
    }
    acc[state.region].push(state)
    return acc
  }, {} as Record<Region, StateData[]>)

  return REGIONS.map(region => ({
    region,
    states: grouped[region] || []
  })).filter(group => group.states.length > 0)
}

export function getNearbyStates(stateId: string): StateData[] {
  const state = getStateById(stateId)
  if (!state || !state.nearbyStates || state.nearbyStates.length === 0) {
    return []
  }

  return state.nearbyStates
    .map(nearbyId => getStateById(nearbyId))
    .filter((nearby): nearby is StateData => nearby !== undefined)
}

// Helper function to parse population string (e.g., "23.3M" -> 23.3)
function parsePopulation(popStr: string): number {
  const match = popStr.match(/^([\d.]+)(M|K)?$/)
  if (!match) return 0

  const value = parseFloat(match[1])
  const unit = match[2]

  if (unit === 'M') return value
  if (unit === 'K') return value / 1000
  return value
}

// Filter states by population range
export function getStatesByPopulationRange(
  states: StateData[],
  min: number | null,
  max: number | null
): StateData[] {
  if (min === null && max === null) return states

  return states.filter(state => {
    const population = parsePopulation(state.population)

    if (min !== null && max !== null) {
      return population >= min && population <= max
    } else if (min !== null) {
      return population >= min
    } else if (max !== null) {
      return population <= max
    }

    return true
  })
}

// Filter states by county count range
export function getStatesByCountyCountRange(
  states: StateData[],
  min: number | null,
  max: number | null
): StateData[] {
  if (min === null && max === null) return states

  return states.filter(state => {
    const count = state.countiesCount

    if (min !== null && max !== null) {
      return count >= min && count <= max
    } else if (min !== null) {
      return count >= min
    } else if (max !== null) {
      return count <= max
    }

    return true
  })
}

// Sort states by various criteria
export function sortStates(states: StateData[], sortBy: SortOption): StateData[] {
  const sorted = [...states]

  switch (sortBy) {
    case 'name-asc':
      return sorted.sort((a, b) => a.name.localeCompare(b.name))
    case 'name-desc':
      return sorted.sort((a, b) => b.name.localeCompare(a.name))
    case 'population-desc':
      return sorted.sort((a, b) => parsePopulation(b.population) - parsePopulation(a.population))
    case 'population-asc':
      return sorted.sort((a, b) => parsePopulation(a.population) - parsePopulation(b.population))
    case 'counties-desc':
      return sorted.sort((a, b) => b.countiesCount - a.countiesCount)
    case 'counties-asc':
      return sorted.sort((a, b) => a.countiesCount - b.countiesCount)
    default:
      return sorted
  }
}

// Get sort option label for display
export function getSortOptionLabel(sortBy: SortOption): string {
  switch (sortBy) {
    case 'name-asc':
      return 'A-Z'
    case 'name-desc':
      return 'Z-A'
    case 'population-desc':
      return 'Population (High-Low)'
    case 'population-asc':
      return 'Population (Low-High)'
    case 'counties-desc':
      return 'County Count (High-Low)'
    case 'counties-asc':
      return 'County Count (Low-High)'
    default:
      return 'A-Z'
  }
}
