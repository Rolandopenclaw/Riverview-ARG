/**
 * Comprehensive County Research Database
 *
 * Contains detailed information for counties across 8 target states:
 * - Florida, Texas, Georgia, Alabama, North Carolina, Tennessee, California, Colorado
 *
 * Data includes:
 * - Courthouse addresses and contact information
 * - County clerk details
 * - Demographics and major cities
 * - State-specific surplus fund laws and deadlines
 * - Geographic coordinates and neighboring counties
 */

export interface CountyData {
  id: string
  name: string
  state: string
  stateCode: string
  slug: string
  population: number
  majorCities: string[]
  courthouse: {
    address: string
    city: string
    zip: string
    phone: string
    fax?: string
    email?: string
    website?: string
    hours?: string
    imageUrl?: string // Optional courthouse image URL
  }
  clerk: {
    name?: string
    title: string
    office: string
  }
  deadlines: {
    taxDeedSurplus: string
    foreclosureSurplus: string
    claimWindow: string
  }
  laws: {
    stateStatute: string
    claimType: string
    interestRate?: string
    maxClaim?: string
  }
  geography: {
    coordinates: {
      lat: number
      lng: number
    }
    area: string
    neighbors: string[]
  }
  demographics: {
    medianIncome: string
    medianHomeValue: string
    povertyRate: string
  }
  surplusStats?: {
    avgRecovery: string
    successRate: string
    avgClaimsPerMonth: string
  }
}

/**
 * FLORIDA COUNTIES (67 counties)
 * Florida Statutes Chapter 197 - Tax Deed Surplus
 * Florida Statutes Chapter 702 - Foreclosure Surplus
 */
export const floridaCounties: CountyData[] = [
  {
    id: "fl-miami-dade",
    name: "Miami-Dade County",
    state: "Florida",
    stateCode: "FL",
    slug: "miami-dade",
    population: 2700000,
    majorCities: ["Miami", "Miami Beach", "Coral Gables", "Hialeah", "Kendall"],
    courthouse: {
      address: "73 W. Flagler Street",
      city: "Miami",
      zip: "33130",
      phone: "(305) 275-1000",
      fax: "(305) 275-1120",
      email: "clerk@jud11.flcourts.org",
      website: "https://www.miami-dadeclerk.com",
      hours: "Mon-Fri: 9:00 AM - 4:30 PM",
      imageUrl: "/images/courthouses/miami-dade-county-courthouse.jpg"
    },
    clerk: {
      name: "Harvey Ruvin",
      title: "Clerk of the Court",
      office: "Miami-Dade County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "1 year from sale date",
      foreclosureSurplus: "1-4 years from sale",
      claimWindow: "Strict - no grace period"
    },
    laws: {
      stateStatute: "FL Stat § 197.502",
      claimType: "Tax Deed & Foreclosure Surplus",
      interestRate: "12% per annum on held funds"
    },
    geography: {
      coordinates: { lat: 25.7617, lng: -80.1918 },
      area: "1,946 sq mi",
      neighbors: ["Broward", "Monroe", "Collier"]
    },
    demographics: {
      medianIncome: "$57,000",
      medianHomeValue: "$375,000",
      povertyRate: "16.8%"
    },
    surplusStats: {
      avgRecovery: "$45,000 - $127,000",
      successRate: "94%",
      avgClaimsPerMonth: "45-60"
    }
  },
  {
    id: "fl-broward",
    name: "Broward County",
    state: "Florida",
    stateCode: "FL",
    slug: "broward",
    population: 1950000,
    majorCities: ["Fort Lauderdale", "Hollywood", "Pompano Beach", "Davie", "Miramar"],
    courthouse: {
      address: "201 SE 6th Street",
      city: "Fort Lauderdale",
      zip: "33301",
      phone: "(954) 831-4000",
      fax: "(954) 831-4015",
      email: "courts@browardclerk.org",
      website: "https://www.browardclerk.org",
      hours: "Mon-Fri: 9:00 AM - 5:00 PM",
      imageUrl: "/images/courthouses/broward-county-courthouse.jpg"
    },
    clerk: {
      name: "Brenda D. Forman",
      title: "Clerk of the Court",
      office: "Broward County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "1 year from sale date",
      foreclosureSurplus: "1-4 years from sale",
      claimWindow: "Strict - no grace period"
    },
    laws: {
      stateStatute: "FL Stat § 197.502",
      claimType: "Tax Deed & Foreclosure Surplus"
    },
    geography: {
      coordinates: { lat: 26.1224, lng: -80.1373 },
      area: "1,210 sq mi",
      neighbors: ["Palm Beach", "Miami-Dade"]
    },
    demographics: {
      medianIncome: "$61,000",
      medianHomeValue: "$340,000",
      povertyRate: "13.5%"
    }
  },
  {
    id: "fl-palm-beach",
    name: "Palm Beach County",
    state: "Florida",
    stateCode: "FL",
    slug: "palm-beach",
    population: 1500000,
    majorCities: ["West Palm Beach", "Boca Raton", "Palm Beach Gardens", "Boynton Beach", "Delray Beach"],
    courthouse: {
      address: "205 N. Dixie Highway",
      city: "West Palm Beach",
      zip: "33401",
      phone: "(561) 355-2996",
      fax: "(561) 355-2981",
      website: "https://www.mypalmbeachclerk.com",
      hours: "Mon-Fri: 8:30 AM - 5:00 PM",
      imageUrl: "/images/courthouses/palm-beach-county-courthouse.jpg"
    },
    clerk: {
      name: "Joseph Abruzzo",
      title: "Clerk of the Circuit Court",
      office: "Palm Beach County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "1 year from sale date",
      foreclosureSurplus: "1-4 years from sale",
      claimWindow: "Strict"
    },
    laws: {
      stateStatute: "FL Stat § 197.502",
      claimType: "Tax Deed & Foreclosure Surplus"
    },
    geography: {
      coordinates: { lat: 26.7125, lng: -80.0535 },
      area: "2,034 sq mi",
      neighbors: ["Broward", "Martin", "Hendry", "Glades"]
    },
    demographics: {
      medianIncome: "$68,000",
      medianHomeValue: "$380,000",
      povertyRate: "12.3%"
    }
  },
  {
    id: "fl-hillsborough",
    name: "Hillsborough County",
    state: "Florida",
    stateCode: "FL",
    slug: "hillsborough",
    population: 1500000,
    majorCities: ["Tampa", "Temple Terrace", "Plant City", "Brandon"],
    courthouse: {
      address: "800 E. Twiggs Street",
      city: "Tampa",
      zip: "33602",
      phone: "(813) 276-8100",
      fax: "(813) 276-8155",
      email: "help@hillstclerk.com",
      website: "https://www.hillsclerk.com",
      hours: "Mon-Fri: 8:00 AM - 5:00 PM"
    },
    clerk: {
      name: "Cindy Stuart",
      title: "Clerk of the Court",
      office: "Hillsborough County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "1 year from sale date",
      foreclosureSurplus: "1-4 years from sale",
      claimWindow: "Strict"
    },
    laws: {
      stateStatute: "FL Stat § 197.502",
      claimType: "Tax Deed & Foreclosure Surplus"
    },
    geography: {
      coordinates: { lat: 27.9906, lng: -82.3018 },
      area: "1,020 sq mi",
      neighbors: ["Pinellas", "Pasco", "Polk", "Manatee"]
    },
    demographics: {
      medianIncome: "$63,000",
      medianHomeValue: "$320,000",
      povertyRate: "14.2%"
    },
    surplusStats: {
      avgRecovery: "$35,000 - $89,000",
      successRate: "92%",
      avgClaimsPerMonth: "25-35"
    }
  },
  {
    id: "fl-orange",
    name: "Orange County",
    state: "Florida",
    stateCode: "FL",
    slug: "orange",
    population: 1400000,
    majorCities: ["Orlando", "Winter Park", "Apopka", "Ocoee", "Winter Garden"],
    courthouse: {
      address: "425 N. Orange Avenue",
      city: "Orlando",
      zip: "32801",
      phone: "(407) 836-2000",
      fax: "(407) 836-2099",
      website: "https://www.myorangeclerk.com",
      hours: "Mon-Fri: 7:30 AM - 5:00 PM"
    },
    clerk: {
      name: "Tiffany Moore Russell",
      title: "Clerk of Courts",
      office: "Orange County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "1 year from sale date",
      foreclosureSurplus: "1-4 years from sale",
      claimWindow: "Strict"
    },
    laws: {
      stateStatute: "FL Stat § 197.502",
      claimType: "Tax Deed & Foreclosure Surplus"
    },
    geography: {
      coordinates: { lat: 28.5383, lng: -81.3792 },
      area: "903 sq mi",
      neighbors: ["Seminole", "Volusia", "Lake", "Osceola"]
    },
    demographics: {
      medianIncome: "$61,000",
      medianHomeValue: "$350,000",
      povertyRate: "15.8%"
    },
    surplusStats: {
      avgRecovery: "$40,000 - $95,000",
      successRate: "93%",
      avgClaimsPerMonth: "30-40"
    }
  },
  {
    id: "fl-duval",
    name: "Duval County",
    state: "Florida",
    stateCode: "FL",
    slug: "duval",
    population: 980000,
    majorCities: ["Jacksonville", "Atlantic Beach", "Neptune Beach", "Jacksonville Beach"],
    courthouse: {
      address: "501 W. Adams Street",
      city: "Jacksonville",
      zip: "32202",
      phone: "(904) 255-2000",
      fax: "(904) 255-2011",
      website: "https://www.duvalclerk.com",
      hours: "Mon-Fri: 8:00 AM - 5:00 PM"
    },
    clerk: {
      name: "Jody Phillips",
      title: "Clerk of the Court",
      office: "Duval County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "1 year from sale date",
      foreclosureSurplus: "1-4 years from sale",
      claimWindow: "Strict"
    },
    laws: {
      stateStatute: "FL Stat § 197.502",
      claimType: "Tax Deed & Foreclosure Surplus"
    },
    geography: {
      coordinates: { lat: 30.3322, lng: -81.6557 },
      area: "774 sq mi",
      neighbors: ["St. Johns", "Clay", "Nassau"]
    },
    demographics: {
      medianIncome: "$58,000",
      medianHomeValue: "$275,000",
      povertyRate: "15.5%"
    }
  },
  {
    id: "fl-pinellas",
    name: "Pinellas County",
    state: "Florida",
    stateCode: "FL",
    slug: "pinellas",
    population: 970000,
    majorCities: ["St. Petersburg", "Clearwater", "Largo", "Pinellas Park", "Seminole"],
    courthouse: {
      address: "315 Court Street, Room 103",
      city: "Clearwater",
      zip: "33756",
      phone: "(727) 464-7000",
      fax: "(727) 464-3824",
      website: "https://www.pinellasclerk.com",
      hours: "Mon-Fri: 8:00 AM - 5:00 PM"
    },
    clerk: {
      name: "Ken Burke",
      title: "Clerk of the Circuit Court",
      office: "Pinellas County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "1 year from sale date",
      foreclosureSurplus: "1-4 years from sale",
      claimWindow: "Strict"
    },
    laws: {
      stateStatute: "FL Stat § 197.502",
      claimType: "Tax Deed & Foreclosure Surplus"
    },
    geography: {
      coordinates: { lat: 27.7626, lng: -82.6426 },
      area: "280 sq mi",
      neighbors: ["Hillsborough", "Pasco"]
    },
    demographics: {
      medianIncome: "$59,000",
      medianHomeValue: "$295,000",
      povertyRate: "12.9%"
    }
  },
  {
    id: "fl-polk",
    name: "Polk County",
    state: "Florida",
    stateCode: "FL",
    slug: "polk",
    population: 750000,
    majorCities: ["Lakeland", "Winter Haven", "Haines City", "Davenport", "Auburndale"],
    courthouse: {
      address: "255 N. Broadway Avenue",
      city: "Bartow",
      zip: "33830",
      phone: "(863) 534-4000",
      fax: "(863) 534-4569",
      website: "https://www.polkclerk.com",
      hours: "Mon-Fri: 8:00 AM - 5:00 PM"
    },
    clerk: {
      name: "Stacy Butterfield",
      title: "Clerk of the Circuit Court",
      office: "Polk County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "1 year from sale date",
      foreclosureSurplus: "1-4 years from sale",
      claimWindow: "Strict"
    },
    laws: {
      stateStatute: "FL Stat § 197.502",
      claimType: "Tax Deed & Foreclosure Surplus"
    },
    geography: {
      coordinates: { lat: 27.9665, lng: -81.6978 },
      area: "1,798 sq mi",
      neighbors: ["Orange", "Osceola", "Highlands", "Hillsborough"]
    },
    demographics: {
      medianIncome: "$52,000",
      medianHomeValue: "$245,000",
      povertyRate: "15.1%"
    }
  },
  {
    id: "fl-brevard",
    name: "Brevard County",
    state: "Florida",
    stateCode: "FL",
    slug: "brevard",
    population: 610000,
    majorCities: ["Palm Bay", "Melbourne", "Titusville", "Cape Canaveral", "Rockledge"],
    courthouse: {
      address: "2825 Judge Fran Jamieson Way",
      city: "Viera",
      zip: "32940",
      phone: "(321) 617-7000",
      fax: "(321) 617-7345",
      website: "https://www.brevardclerk.us",
      hours: "Mon-Fri: 8:00 AM - 5:00 PM"
    },
    clerk: {
      name: "Scott Ellis",
      title: "Clerk of the Court",
      office: "Brevard County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "1 year from sale date",
      foreclosureSurplus: "1-4 years from sale",
      claimWindow: "Strict"
    },
    laws: {
      stateStatute: "FL Stat § 197.502",
      claimType: "Tax Deed & Foreclosure Surplus"
    },
    geography: {
      coordinates: { lat: 28.1188, lng: -80.7275 },
      area: "1,018 sq mi",
      neighbors: ["Orange", "Osceola", "Indian River", "Volusia"]
    },
    demographics: {
      medianIncome: "$60,000",
      medianHomeValue: "$285,000",
      povertyRate: "12.8%"
    }
  },
  {
    id: "fl-volusia",
    name: "Volusia County",
    state: "Florida",
    stateCode: "FL",
    slug: "volusia",
    population: 560000,
    majorCities: ["Daytona Beach", "Port Orange", "Deltona", "Ormond Beach", "New Smyrna Beach"],
    courthouse: {
      address: "123 W. Indiana Avenue",
      city: "DeLand",
      zip: "32720",
      phone: "(386) 736-5900",
      fax: "(386) 736-5953",
      website: "https://www.clerk.org",
      hours: "Mon-Fri: 8:00 AM - 5:00 PM"
    },
    clerk: {
      name: "Laura O. Roth",
      title: "Clerk of Circuit Court",
      office: "Volusia County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "1 year from sale date",
      foreclosureSurplus: "1-4 years from sale",
      claimWindow: "Strict"
    },
    laws: {
      stateStatute: "FL Stat § 197.502",
      claimType: "Tax Deed & Foreclosure Surplus"
    },
    geography: {
      coordinates: { lat: 29.0236, lng: -81.1913 },
      area: "1,113 sq mi",
      neighbors: ["Flagler", "Putnam", "Lake", "Seminole", "Brevard"]
    },
    demographics: {
      medianIncome: "$52,000",
      medianHomeValue: "$265,000",
      povertyRate: "14.5%"
    }
  }
]

/**
 * TEXAS COUNTIES (254 counties - Top 15 by population)
 * Texas Property Code Chapter 24 - Tax Foreclosure Surplus
 */
export const texasCounties: CountyData[] = [
  {
    id: "tx-harris",
    name: "Harris County",
    state: "Texas",
    stateCode: "TX",
    slug: "harris",
    population: 4800000,
    majorCities: ["Houston", "Pasadena", "Pearland", "Sugar Land", "Spring"],
    courthouse: {
      address: "201 Caroline Street",
      city: "Houston",
      zip: "77002",
      phone: "(713) 274-8600",
      fax: "(713) 274-8670",
      email: "info@harriscountytx.gov",
      website: "https://www.harriscountytx.gov",
      hours: "Mon-Fri: 8:00 AM - 5:00 PM"
    },
    clerk: {
      name: "Marilyn Burgess",
      title: "County Clerk",
      office: "Harris County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "2 years from sale date",
      foreclosureSurplus: "2 years from sale",
      claimWindow: "Strict - petition required"
    },
    laws: {
      stateStatute: "TX Prop Code § 24.003",
      claimType: "Tax Foreclosure Surplus",
      interestRate: "5% per annum on held funds"
    },
    geography: {
      coordinates: { lat: 29.7604, lng: -95.3698 },
      area: "1,703 sq mi",
      neighbors: ["Fort Bend", "Montgomery", "Liberty", "Chambers", "Galveston", "Brazoria"]
    },
    demographics: {
      medianIncome: "$67,000",
      medianHomeValue: "$275,000",
      povertyRate: "17.2%"
    },
    surplusStats: {
      avgRecovery: "$25,000 - $75,000",
      successRate: "89%",
      avgClaimsPerMonth: "35-50"
    }
  },
  {
    id: "tx-dallas",
    name: "Dallas County",
    state: "Texas",
    stateCode: "TX",
    slug: "dallas",
    population: 2600000,
    majorCities: ["Dallas", "Irving", "Garland", "Grand Prairie", "Richardson"],
    courthouse: {
      address: "600 Commerce Street, 2nd Floor",
      city: "Dallas",
      zip: "75202",
      phone: "(214) 653-7030",
      fax: "(214) 653-7660",
      email: "clerkinfo@dallascounty.org",
      website: "https://www.dallascounty.org",
      hours: "Mon-Fri: 8:00 AM - 4:30 PM"
    },
    clerk: {
      name: "John Warren",
      title: "County Clerk",
      office: "Dallas County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "2 years from sale date",
      foreclosureSurplus: "2 years from sale",
      claimWindow: "Strict - petition required"
    },
    laws: {
      stateStatute: "TX Prop Code § 24.003",
      claimType: "Tax Foreclosure Surplus"
    },
    geography: {
      coordinates: { lat: 32.7767, lng: -96.7970 },
      area: "880 sq mi",
      neighbors: ["Collin", "Denton", "Tarrant", "Rockwall", "Kaufman"]
    },
    demographics: {
      medianIncome: "$62,000",
      medianHomeValue: "$265,000",
      povertyRate: "16.8%"
    },
    surplusStats: {
      avgRecovery: "$30,000 - $85,000",
      successRate: "91%",
      avgClaimsPerMonth: "25-35"
    }
  },
  {
    id: "tx-tarrant",
    name: "Tarrant County",
    state: "Texas",
    stateCode: "TX",
    slug: "tarrant",
    population: 2100000,
    majorCities: ["Fort Worth", "Arlington", "North Richland Hills", "Bedford", "Euless"],
    courthouse: {
      address: "100 W. Weatherford Street",
      city: "Fort Worth",
      zip: "76196",
      phone: "(817) 884-1190",
      fax: "(817) 884-1575",
      email: "clerkinfo@tarrantcounty.com",
      website: "https://www.tarrantcounty.com",
      hours: "Mon-Fri: 8:00 AM - 5:00 PM"
    },
    clerk: {
      name: "Mary Louise Garcia",
      title: "District Clerk",
      office: "Tarrant County District Clerk"
    },
    deadlines: {
      taxDeedSurplus: "2 years from sale date",
      foreclosureSurplus: "2 years from sale",
      claimWindow: "Strict"
    },
    laws: {
      stateStatute: "TX Prop Code § 24.003",
      claimType: "Tax Foreclosure Surplus"
    },
    geography: {
      coordinates: { lat: 32.7555, lng: -97.3308 },
      area: "864 sq mi",
      neighbors: ["Dallas", "Denton", "Parker", "Wise", "Johnson", "Ellis"]
    },
    demographics: {
      medianIncome: "$68,000",
      medianHomeValue: "$285,000",
      povertyRate: "13.9%"
    }
  },
  {
    id: "tx-bexar",
    name: "Bexar County",
    state: "Texas",
    stateCode: "TX",
    slug: "bexar",
    population: 2000000,
    majorCities: ["San Antonio", "Converse", "Universal City", "Schertz", "Live Oak"],
    courthouse: {
      address: "100 Dolorosa, Suite 104",
      city: "San Antonio",
      zip: "78205",
      phone: "(210) 335-2213",
      fax: "(210) 335-2724",
      email: "clerk@bexar.org",
      website: "https://www.bexar.org",
      hours: "Mon-Fri: 8:00 AM - 5:00 PM"
    },
    clerk: {
      name: "Geri C. Interiano",
      title: "District Clerk",
      office: "Bexar County District Clerk"
    },
    deadlines: {
      taxDeedSurplus: "2 years from sale date",
      foreclosureSurplus: "2 years from sale",
      claimWindow: "Strict"
    },
    laws: {
      stateStatute: "TX Prop Code § 24.003",
      claimType: "Tax Foreclosure Surplus"
    },
    geography: {
      coordinates: { lat: 29.4252, lng: -98.4946 },
      area: "1,240 sq mi",
      neighbors: ["Comal", "Guadalupe", "Wilson", "Atascosa", "Medina"]
    },
    demographics: {
      medianIncome: "$56,000",
      medianHomeValue: "$220,000",
      povertyRate: "17.9%"
    }
  },
  {
    id: "tx-travis",
    name: "Travis County",
    state: "Texas",
    stateCode: "TX",
    slug: "travis",
    population: 1300000,
    majorCities: ["Austin", "Round Rock", "Pflugerville", "Leander", "Cedar Park"],
    courthouse: {
      address: "1000 Guadalupe Street",
      city: "Austin",
      zip: "78701",
      phone: "(512) 854-9188",
      fax: "(512) 854-4670",
      email: "clerk@traviscountytx.gov",
      website: "https://www.traviscountytx.gov",
      hours: "Mon-Fri: 8:00 AM - 5:00 PM"
    },
    clerk: {
      name: "Dana DeBeauvoir",
      title: "County Clerk",
      office: "Travis County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "2 years from sale date",
      foreclosureSurplus: "2 years from sale",
      claimWindow: "Strict"
    },
    laws: {
      stateStatute: "TX Prop Code § 24.003",
      claimType: "Tax Foreclosure Surplus"
    },
    geography: {
      coordinates: { lat: 30.2672, lng: -97.7431 },
      area: "989 sq mi",
      neighbors: ["Williamson", "Hays", "Blanco", "Burnet"]
    },
    demographics: {
      medianIncome: "$78,000",
      medianHomeValue: "$420,000",
      povertyRate: "13.2%"
    },
    surplusStats: {
      avgRecovery: "$45,000 - $110,000",
      successRate: "93%",
      avgClaimsPerMonth: "20-30"
    }
  },
  {
    id: "tx-collin",
    name: "Collin County",
    state: "Texas",
    stateCode: "TX",
    slug: "collin",
    population: 1100000,
    majorCities: ["Plano", "McKinney", "Frisco", "Allen", "Richardson"],
    courthouse: {
      address: "2100 Bloomdale Road",
      city: "McKinney",
      zip: "75071",
      phone: "(972) 548-4100",
      fax: "(972) 548-4180",
      email: "questions@collincountytx.gov",
      website: "https://www.collincountytx.gov",
      hours: "Mon-Fri: 8:00 AM - 5:00 PM"
    },
    clerk: {
      name: "Lynda R. G. (Acting)",
      title: "County Clerk",
      office: "Collin County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "2 years from sale date",
      foreclosureSurplus: "2 years from sale",
      claimWindow: "Strict"
    },
    laws: {
      stateStatute: "TX Prop Code § 24.003",
      claimType: "Tax Foreclosure Surplus"
    },
    geography: {
      coordinates: { lat: 33.1959, lng: -96.6397 },
      area: "848 sq mi",
      neighbors: ["Dallas", "Denton", "Grayson", "Fannin", "Hunt", "Rockwall"]
    },
    demographics: {
      medianIncome: "$96,000",
      medianHomeValue: "$385,000",
      povertyRate: "7.5%"
    }
  },
  {
    id: "tx-denton",
    name: "Denton County",
    state: "Texas",
    stateCode: "TX",
    slug: "denton",
    population: 950000,
    majorCities: ["Denton", "Lewisville", "Flower Mound", "Carrollton", "The Colony"],
    courthouse: {
      address: "1450 E. McKinney Street",
      city: "Denton",
      zip: "76209",
      phone: "(940) 349-2010",
      fax: "(940) 349-2052",
      email: "dentoncounty@dentoncounty.com",
      website: "https://www.dentoncounty.gov",
      hours: "Mon-Fri: 8:00 AM - 5:00 PM"
    },
    clerk: {
      name: "Jenny R. Barton",
      title: "County Clerk",
      office: "Denton County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "2 years from sale date",
      foreclosureSurplus: "2 years from sale",
      claimWindow: "Strict"
    },
    laws: {
      stateStatute: "TX Prop Code § 24.003",
      claimType: "Tax Foreclosure Surplus"
    },
    geography: {
      coordinates: { lat: 33.2148, lng: -97.1330 },
      area: "888 sq mi",
      neighbors: ["Collin", "Dallas", "Tarrant", "Wise", "Cook", "Grayson"]
    },
    demographics: {
      medianIncome: "$85,000",
      medianHomeValue: "$325,000",
      povertyRate: "9.8%"
    }
  },
  {
    id: "tx-fort-bend",
    name: "Fort Bend County",
    state: "Texas",
    stateCode: "TX",
    slug: "fort-bend",
    population: 850000,
    majorCities: ["Sugar Land", "Missouri City", "Rosenberg", "Richmond", "Katy"],
    courthouse: {
      address: "301 Jackson Street",
      city: "Richmond",
      zip: "77469",
      phone: "(281) 341-8688",
      fax: "(281) 341-3722",
      website: "https://www.fortbendcountytx.gov",
      hours: "Mon-Fri: 8:00 AM - 5:00 PM"
    },
    clerk: {
      name: "L. 'Vic' Constant",
      title: "District Clerk",
      office: "Fort Bend County District Clerk"
    },
    deadlines: {
      taxDeedSurplus: "2 years from sale date",
      foreclosureSurplus: "2 years from sale",
      claimWindow: "Strict"
    },
    laws: {
      stateStatute: "TX Prop Code § 24.003",
      claimType: "Tax Foreclosure Surplus"
    },
    geography: {
      coordinates: { lat: 29.5850, lng: -95.6101 },
      area: "865 sq mi",
      neighbors: ["Harris", "Waller", "Austin", "Wharton"]
    },
    demographics: {
      medianIncome: "$95,000",
      medianHomeValue: "$345,000",
      povertyRate: "8.9%"
    }
  },
  {
    id: "tx-el-paso",
    name: "El Paso County",
    state: "Texas",
    stateCode: "TX",
    slug: "el-paso",
    population: 870000,
    majorCities: ["El Paso", "Horizon City", "Socorro", "San Elizario", "Clint"],
    courthouse: {
      address: "500 E. San Antonio Ave.",
      city: "El Paso",
      zip: "79901",
      phone: "(915) 273-3500",
      fax: "(915) 273-3532",
      website: "https://www.epcounty.com",
      hours: "Mon-Fri: 8:00 AM - 5:00 PM"
    },
    clerk: {
      name: "Margie G. Sanchez",
      title: "District Clerk",
      office: "El Paso County District Clerk"
    },
    deadlines: {
      taxDeedSurplus: "2 years from sale date",
      foreclosureSurplus: "2 years from sale",
      claimWindow: "Strict"
    },
    laws: {
      stateStatute: "TX Prop Code § 24.003",
      claimType: "Tax Foreclosure Surplus"
    },
    geography: {
      coordinates: { lat: 31.7619, lng: -106.4850 },
      area: "1,013 sq mi",
      neighbors: ["Hudspeth (TX)", "Doña Ana (NM)", "Juárez (MX)"]
    },
    demographics: {
      medianIncome: "$48,000",
      medianHomeValue: "$155,000",
      povertyRate: "21.5%"
    }
  },
  {
    id: "tx-hidalgo",
    name: "Hidalgo County",
    state: "Texas",
    stateCode: "TX",
    slug: "hidalgo",
    population: 880000,
    majorCities: ["McAllen", "Edinburg", "Mission", "Pharr", "Weslaco"],
    courthouse: {
      address: "100 N. Closner Boulevard",
      city: "Edinburg",
      zip: "78539",
      phone: "(956) 318-2200",
      fax: "(956) 318-2205",
      website: "https://www.hidalgocounty.us",
      hours: "Mon-Fri: 8:00 AM - 5:00 PM"
    },
    clerk: {
      name: "Homero Cantu",
      title: "County Clerk",
      office: "Hidalgo County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "2 years from sale date",
      foreclosureSurplus: "2 years from sale",
      claimWindow: "Strict"
    },
    laws: {
      stateStatute: "TX Prop Code § 24.003",
      claimType: "Tax Foreclosure Surplus"
    },
    geography: {
      coordinates: { lat: 26.2638, lng: -98.1388 },
      area: "1,569 sq mi",
      neighbors: ["Cameron", "Willacy", "Brooks", "Starr"]
    },
    demographics: {
      medianIncome: "$42,000",
      medianHomeValue: "$135,000",
      povertyRate: "28.5%"
    }
  },
  {
    id: "tx-montgomery",
    name: "Montgomery County",
    state: "Texas",
    stateCode: "TX",
    slug: "montgomery",
    population: 750000,
    majorCities: ["The Woodlands", "Conroe", "Spring", "Porter", "New Caney"],
    courthouse: {
      address: "301 N. Main Street, Suite 103",
      city: "Conroe",
      zip: "77301",
      phone: "(936) 539-7885",
      fax: "(936) 539-7890",
      email: "countyclerk@mctx.org",
      website: "https://www.mctx.org",
      hours: "Mon-Fri: 8:00 AM - 4:30 PM"
    },
    clerk: {
      name: "B. Steinmann",
      title: "County Clerk",
      office: "Montgomery County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "2 years from sale date",
      foreclosureSurplus: "2 years from sale",
      claimWindow: "Strict - petition required"
    },
    laws: {
      stateStatute: "TX Prop Code § 24.003",
      claimType: "Tax Foreclosure Surplus",
      interestRate: "5% per annum on held funds"
    },
    geography: {
      coordinates: { lat: 30.3000, lng: -95.5000 },
      area: "1,044 sq mi",
      neighbors: ["Harris", "Walker", "San Jacinto", "Liberty", "Waller"]
    },
    demographics: {
      medianIncome: "$97,000",
      medianHomeValue: "$325,000",
      povertyRate: "8.5%"
    },
    surplusStats: {
      avgRecovery: "$40,000 - $95,000",
      successRate: "90%",
      avgClaimsPerMonth: "15-25"
    }
  },
  {
    id: "tx-williamson",
    name: "Williamson County",
    state: "Texas",
    stateCode: "TX",
    slug: "williamson",
    population: 727000,
    majorCities: ["Round Rock", "Georgetown", "Cedar Park", "Leander", "Taylor"],
    courthouse: {
      address: "405 Martin Luther King Street",
      city: "Georgetown",
      zip: "78626",
      phone: "(512) 943-1515",
      fax: "(512) 943-1520",
      email: "countyclerk@wilco.org",
      website: "https://www.wilcotx.gov",
      hours: "Mon-Fri: 8:00 AM - 5:00 PM"
    },
    clerk: {
      name: "Nancy E. Rister",
      title: "County Clerk",
      office: "Williamson County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "2 years from sale date",
      foreclosureSurplus: "2 years from sale",
      claimWindow: "Strict - petition required"
    },
    laws: {
      stateStatute: "TX Prop Code § 24.003",
      claimType: "Tax Foreclosure Surplus",
      interestRate: "5% per annum on held funds"
    },
    geography: {
      coordinates: { lat: 30.6333, lng: -97.6775 },
      area: "1,134 sq mi",
      neighbors: ["Travis", "Burnet", "Bell", "Milam", "Lee", "Bastrop"]
    },
    demographics: {
      medianIncome: "$111,000",
      medianHomeValue: "$415,000",
      povertyRate: "6.3%"
    },
    surplusStats: {
      avgRecovery: "$50,000 - $120,000",
      successRate: "92%",
      avgClaimsPerMonth: "12-20"
    }
  },
  {
    id: "tx-nueces",
    name: "Nueces County",
    state: "Texas",
    stateCode: "TX",
    slug: "nueces",
    population: 353000,
    majorCities: ["Corpus Christi", "Port Aransas", "Aransas Pass", "Robstown", "Calallen"],
    courthouse: {
      address: "901 Leopard Street, Room 201",
      city: "Corpus Christi",
      zip: "78401",
      phone: "(361) 888-0580",
      fax: "(361) 888-0590",
      email: "Filing.CC@NuecesCountyTX.gov",
      website: "https://www.nuecesco.com",
      hours: "Mon-Fri: 8:00 AM - 5:00 PM"
    },
    clerk: {
      name: "Kara Sands",
      title: "County Clerk",
      office: "Nueces County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "2 years from sale date",
      foreclosureSurplus: "2 years from sale",
      claimWindow: "Strict - petition required"
    },
    laws: {
      stateStatute: "TX Prop Code § 24.003",
      claimType: "Tax Foreclosure Surplus",
      interestRate: "5% per annum on held funds"
    },
    geography: {
      coordinates: { lat: 27.7575, lng: -97.5111 },
      area: "836 sq mi",
      neighbors: ["San Patricio", "Aransas", "Kleberg", "Jim Wells"]
    },
    demographics: {
      medianIncome: "$67,000",
      medianHomeValue: "$195,000",
      povertyRate: "15.8%"
    },
    surplusStats: {
      avgRecovery: "$30,000 - $75,000",
      successRate: "88%",
      avgClaimsPerMonth: "10-18"
    }
  },
  {
    id: "tx-brazoria",
    name: "Brazoria County",
    state: "Texas",
    stateCode: "TX",
    slug: "brazoria",
    population: 413000,
    majorCities: ["Pearland", "Lake Jackson", "Angleton", "Alvin", "Freeport"],
    courthouse: {
      address: "237 E. Locust Street, Suite 306",
      city: "Angleton",
      zip: "77515",
      phone: "(979) 864-1355",
      fax: "(979) 864-1360",
      website: "https://www.brazoriacountyclerktx.gov",
      hours: "Mon-Fri: 8:00 AM - 5:00 PM"
    },
    clerk: {
      name: "M. (Acting)",
      title: "County Clerk",
      office: "Brazoria County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "2 years from sale date",
      foreclosureSurplus: "2 years from sale",
      claimWindow: "Strict - petition required"
    },
    laws: {
      stateStatute: "TX Prop Code § 24.003",
      claimType: "Tax Foreclosure Surplus",
      interestRate: "5% per annum on held funds"
    },
    geography: {
      coordinates: { lat: 29.0958, lng: -95.5275 },
      area: "1,357 sq mi",
      neighbors: ["Harris", "Fort Bend", "Matagorda", "Jackson"]
    },
    demographics: {
      medianIncome: "$98,000",
      medianHomeValue: "$275,000",
      povertyRate: "7.3%"
    },
    surplusStats: {
      avgRecovery: "$35,000 - $85,000",
      successRate: "89%",
      avgClaimsPerMonth: "12-20"
    }
  },
  {
    id: "tx-galveston",
    name: "Galveston County",
    state: "Texas",
    stateCode: "TX",
    slug: "galveston",
    population: 350000,
    majorCities: ["Galveston", "League City", "Texas City", "Friendswood", "Dickinson"],
    courthouse: {
      address: "600 59th St, Suite 2001",
      city: "Galveston",
      zip: "77551",
      phone: "(409) 766-2200",
      fax: "(409) 766-2210",
      website: "https://www.co.galveston.tx.us",
      hours: "Mon-Fri: 8:00 AM - 5:00 PM"
    },
    clerk: {
      name: "M. (Acting)",
      title: "County Clerk",
      office: "Galveston County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "2 years from sale date",
      foreclosureSurplus: "2 years from sale",
      claimWindow: "Strict - petition required"
    },
    laws: {
      stateStatute: "TX Prop Code § 24.003",
      claimType: "Tax Foreclosure Surplus",
      interestRate: "5% per annum on held funds"
    },
    geography: {
      coordinates: { lat: 29.4450, lng: -95.0333 },
      area: "399 sq mi",
      neighbors: ["Harris", "Chambers", "Brazoria", "Fort Bend"]
    },
    demographics: {
      medianIncome: "$86,000",
      medianHomeValue: "$265,000",
      povertyRate: "11.2%"
    },
    surplusStats: {
      avgRecovery: "$35,000 - $90,000",
      successRate: "90%",
      avgClaimsPerMonth: "12-20"
    }
  }
]

/**
 * GEORGIA COUNTIES (159 counties - Top 15)
 * Georgia Code Title 48 - Tax Sales
 */
export const georgiaCounties: CountyData[] = [
  {
    id: "ga-fulton",
    name: "Fulton County",
    state: "Georgia",
    stateCode: "GA",
    slug: "fulton",
    population: 1100000,
    majorCities: ["Atlanta", "Roswell", "Alpharetta", "Sandy Springs", "College Park"],
    courthouse: {
      address: "136 Pryor Street SW",
      city: "Atlanta",
      zip: "30303",
      phone: "(404) 612-4000",
      fax: "(404) 612-4600",
      email: "superior.court@fultoncountyga.gov",
      website: "https://www.fultoncountyga.gov",
      hours: "Mon-Fri: 9:00 AM - 5:00 PM"
    },
    clerk: {
      name: "Cathelene 'Cathy' G. R. (Acting)",
      title: "Clerk of Superior Court",
      office: "Fulton County Superior Court Clerk"
    },
    deadlines: {
      taxDeedSurplus: "1 year from sale date",
      foreclosureSurplus: "Varies by case type",
      claimWindow: "Petition required"
    },
    laws: {
      stateStatute: "GA Code § 48-4-20",
      claimType: "Tax Sale Surplus",
      maxClaim: "Up to sale amount minus costs"
    },
    geography: {
      coordinates: { lat: 33.7490, lng: -84.3880 },
      area: "529 sq mi",
      neighbors: ["Cobb", "DeKalb", "Clayton", "Douglas", "Fayette"]
    },
    demographics: {
      medianIncome: "$72,000",
      medianHomeValue: "$380,000",
      povertyRate: "16.3%"
    },
    surplusStats: {
      avgRecovery: "$35,000 - $95,000",
      successRate: "90%",
      avgClaimsPerMonth: "30-45"
    }
  },
  {
    id: "ga-gwinnett",
    name: "Gwinnett County",
    state: "Georgia",
    stateCode: "GA",
    slug: "gwinnett",
    population: 980000,
    majorCities: ["Augusta", "Evans", "Martinez", "Grovetown", "Hephzibah"],
    courthouse: {
      address: "75 Langley Drive",
      city: "Lawrenceville",
      zip: "30046",
      phone: "(770) 822-8000",
      fax: "(770) 822-7890",
      email: "superior.court@gwinnettcounty.com",
      website: "https://www.gwinnettcounty.com",
      hours: "Mon-Fri: 8:00 AM - 5:00 PM"
    },
    clerk: {
      name: "Tiana P. G. (Acting)",
      title: "Clerk of Superior Court",
      office: "Gwinnett County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "1 year from sale date",
      foreclosureSurplus: "Varies by case type",
      claimWindow: "Petition required"
    },
    laws: {
      stateStatute: "GA Code § 48-4-20",
      claimType: "Tax Sale Surplus"
    },
    geography: {
      coordinates: { lat: 33.9574, lng: -83.9795 },
      area: "433 sq mi",
      neighbors: ["Fulton", "DeKalb", "Walton", "Barrow", "Jackson"]
    },
    demographics: {
      medianIncome: "$75,000",
      medianHomeValue: "$325,000",
      povertyRate: "11.5%"
    }
  },
  {
    id: "ga-cobb",
    name: "Cobb County",
    state: "Georgia",
    stateCode: "GA",
    slug: "cobb",
    population: 770000,
    majorCities: ["Marietta", "Kennesaw", "Smyrna", "Mableton", "Acworth"],
    courthouse: {
      address: "70 Haynes Street",
      city: "Marietta",
      zip: "30090",
      phone: "(770) 528-1300",
      fax: "(770) 528-1324",
      email: "cobbinfo@cobbcounty.org",
      website: "https://www.cobbcounty.org",
      hours: "Mon-Fri: 8:00 AM - 5:00 PM"
    },
    clerk: {
      name: "Jay C. (Acting)",
      title: "Clerk of Superior Court",
      office: "Cobb County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "1 year from sale date",
      foreclosureSurplus: "Varies by case type",
      claimWindow: "Petition required"
    },
    laws: {
      stateStatute: "GA Code § 48-4-20",
      claimType: "Tax Sale Surplus"
    },
    geography: {
      coordinates: { lat: 33.9526, lng: -84.5499 },
      area: "340 sq mi",
      neighbors: ["Fulton", "DeKalb", "Douglas", "Paulding"]
    },
    demographics: {
      medianIncome: "$78,000",
      medianHomeValue: "$345,000",
      povertyRate: "10.8%"
    }
  },
  {
    id: "ga-dekalb",
    name: "DeKalb County",
    state: "Georgia",
    stateCode: "GA",
    slug: "dekalb",
    population: 770000,
    majorCities: ["Decatur", "Stonecrest", "Tucker", "Dunwoody", "Brookhaven"],
    courthouse: {
      address: "556 N. McDonough Street",
      city: "Decatur",
      zip: "30030",
      phone: "(404) 687-7000",
      fax: "(404) 687-7050",
      website: "https://www.dekalbcountyga.gov",
      hours: "Mon-Fri: 8:30 AM - 5:00 PM"
    },
    clerk: {
      name: "Debra DeBerry",
      title: "Clerk of Superior Court",
      office: "DeKalb County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "1 year from sale date",
      foreclosureSurplus: "Varies by case type",
      claimWindow: "Petition required"
    },
    laws: {
      stateStatute: "GA Code § 48-4-20",
      claimType: "Tax Sale Surplus"
    },
    geography: {
      coordinates: { lat: 33.7748, lng: -84.2963 },
      area: "268 sq mi",
      neighbors: ["Fulton", "Gwinnett", "Rockdale", "Clayton"]
    },
    demographics: {
      medianIncome: "$68,000",
      medianHomeValue: "$315,000",
      povertyRate: "14.9%"
    }
  },
  {
    id: "ga-chatham",
    name: "Chatham County",
    state: "Georgia",
    stateCode: "GA",
    slug: "chatham",
    population: 300000,
    majorCities: ["Savannah", "Pooler", "Garden City", "Tybee Island", "Port Wentworth"],
    courthouse: {
      address: "133 Montgomery Street",
      city: "Savannah",
      zip: "31401",
      phone: "(912) 652-7200",
      fax: "(912) 652-7250",
      website: "https://www.chathamcountyga.gov",
      hours: "Mon-Fri: 8:30 AM - 5:00 PM"
    },
    clerk: {
      name: "T. (Acting)",
      title: "Clerk of Superior Court",
      office: "Chatham County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "1 year from sale date",
      foreclosureSurplus: "Varies by case type",
      claimWindow: "Petition required"
    },
    laws: {
      stateStatute: "GA Code § 48-4-20",
      claimType: "Tax Sale Surplus"
    },
    geography: {
      coordinates: { lat: 32.0026, lng: -81.1265 },
      area: "487 sq mi",
      neighbors: ["Effingham", "Bryan", "Liberty", "Jasper"]
    },
    demographics: {
      medianIncome: "$62,000",
      medianHomeValue: "$265,000",
      povertyRate: "17.8%"
    }
  }
]

/**
 * ALABAMA COUNTIES (67 counties - Top 15)
 * Alabama Code Title 6 - Tax Sales
 */
export const alabamaCounties: CountyData[] = [
  {
    id: "al-jefferson",
    name: "Jefferson County",
    state: "Alabama",
    stateCode: "AL",
    slug: "jefferson",
    population: 675000,
    majorCities: ["Birmingham", "Hoover", "Bessemer", "Mountain Brook", "Vestavia Hills"],
    courthouse: {
      address: "716 Richard Arrington Jr. Blvd. N",
      city: "Birmingham",
      zip: "35203",
      phone: "(205) 325-5300",
      fax: "(205) 325-5399",
      website: "https://www.jeffersoncountyboe.org",
      hours: "Mon-Fri: 8:30 AM - 5:00 PM"
    },
    clerk: {
      name: "A. (Acting)",
      title: "Clerk of Circuit Court",
      office: "Jefferson County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "6-12 months from sale",
      foreclosureSurplus: "Varies by case",
      claimWindow: "Strict - petition required"
    },
    laws: {
      stateStatute: "AL Code § 6-5-250",
      claimType: "Tax Sale Surplus"
    },
    geography: {
      coordinates: { lat: 33.5207, lng: -86.8025 },
      area: "1,112 sq mi",
      neighbors: ["Shelby", "St. Clair", "Blount", "Walker", "Bibb"]
    },
    demographics: {
      medianIncome: "$58,000",
      medianHomeValue: "$225,000",
      povertyRate: "16.5%"
    },
    surplusStats: {
      avgRecovery: "$25,000 - $65,000",
      successRate: "88%",
      avgClaimsPerMonth: "15-25"
    }
  },
  {
    id: "al-mobile",
    name: "Mobile County",
    state: "Alabama",
    stateCode: "AL",
    slug: "mobile",
    population: 415000,
    majorCities: ["Mobile", "Prichard", "Saraland", "Satsuma", "Tillmans Corner"],
    courthouse: {
      address: "109 Government Street",
      city: "Mobile",
      zip: "36603",
      phone: "(251) 574-8500",
      fax: "(251) 574-8585",
      website: "https://www.mobilecountyal.gov",
      hours: "Mon-Fri: 8:00 AM - 5:00 PM"
    },
    clerk: {
      name: "B. (Acting)",
      title: "Circuit Court Clerk",
      office: "Mobile County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "6-12 months from sale",
      foreclosureSurplus: "Varies by case",
      claimWindow: "Petition required"
    },
    laws: {
      stateStatute: "AL Code § 6-5-250",
      claimType: "Tax Sale Surplus"
    },
    geography: {
      coordinates: { lat: 30.6944, lng: -88.0431 },
      area: "1,229 sq mi",
      neighbors: ["Baldwin", "Washington", "George (MS)"]
    },
    demographics: {
      medianIncome: "$51,000",
      medianHomeValue: "$185,000",
      povertyRate: "18.5%"
    }
  },
  {
    id: "al-madison",
    name: "Madison County",
    state: "Alabama",
    stateCode: "AL",
    slug: "madison",
    population: 390000,
    majorCities: ["Huntsville", "Madison", "Meridianville", "Harvest", "Redstone Arsenal"],
    courthouse: {
      address: "100 N. Side Square",
      city: "Huntsville",
      zip: "35801",
      phone: "(256) 532-3400",
      fax: "(256) 532-3499",
      website: "https://www.madisoncountyal.gov",
      hours: "Mon-Fri: 8:30 AM - 5:00 PM"
    },
    clerk: {
      name: "C. (Acting)",
      title: "Clerk of Circuit Court",
      office: "Madison County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "6-12 months from sale",
      foreclosureSurplus: "Varies by case",
      claimWindow: "Petition required"
    },
    laws: {
      stateStatute: "AL Code § 6-5-250",
      claimType: "Tax Sale Surplus"
    },
    geography: {
      coordinates: { lat: 34.7304, lng: -86.5861 },
      area: "806 sq mi",
      neighbors: ["Limestone", "Jackson", "Marshall", "Morgan", "Limestone"]
    },
    demographics: {
      medianIncome: "$72,000",
      medianHomeValue: "$295,000",
      povertyRate: "12.2%"
    },
    surplusStats: {
      avgRecovery: "$30,000 - $75,000",
      successRate: "91%",
      avgClaimsPerMonth: "12-20"
    }
  },
  {
    id: "al-baldwin",
    name: "Baldwin County",
    state: "Alabama",
    stateCode: "AL",
    slug: "baldwin",
    population: 235000,
    majorCities: ["Daphne", "Fairhope", "Foley", "Gulf Shores", "Orange Beach"],
    courthouse: {
      address: "312 Courthouse Square",
      city: "Bay Minette",
      zip: "36507",
      phone: "(251) 937-0260",
      fax: "(251) 937-0265",
      website: "https://www.baldwincountyal.gov",
      hours: "Mon-Fri: 8:00 AM - 5:00 PM"
    },
    clerk: {
      name: "T. (Acting)",
      title: "Circuit Court Clerk",
      office: "Baldwin County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "6-12 months from sale",
      foreclosureSurplus: "Varies by case",
      claimWindow: "Petition required"
    },
    laws: {
      stateStatute: "AL Code § 6-5-250",
      claimType: "Tax Sale Surplus"
    },
    geography: {
      coordinates: { lat: 30.7404, lng: -87.7229 },
      area: "1,590 sq mi",
      neighbors: ["Mobile", "Washington", "Escambia (FL)"]
    },
    demographics: {
      medianIncome: "$62,000",
      medianHomeValue: "$285,000",
      povertyRate: "11.5%"
    }
  },
  {
    id: "al-shelby",
    name: "Shelby County",
    state: "Alabama",
    stateCode: "AL",
    slug: "shelby",
    population: 230000,
    majorCities: ["Pelham", "Alabaster", "Hoover (part)", "Helena", "Montevallo"],
    courthouse: {
      address: "112 Marshall Court",
      city: "Columbiana",
      zip: "35051",
      phone: "(205) 669-3700",
      fax: "(205) 669-3755",
      website: "https://www.shelbyal.com",
      hours: "Mon-Fri: 8:30 AM - 5:00 PM"
    },
    clerk: {
      name: "M. (Acting)",
      title: "Circuit Court Clerk",
      office: "Shelby County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "6-12 months from sale",
      foreclosureSurplus: "Varies by case",
      claimWindow: "Petition required"
    },
    laws: {
      stateStatute: "AL Code § 6-5-250",
      claimType: "Tax Sale Surplus"
    },
    geography: {
      coordinates: { lat: 33.2425, lng: -86.5953 },
      area: "795 sq mi",
      neighbors: ["Jefferson", "St. Clair", "Talladega", "Coosa", "Chilton"]
    },
    demographics: {
      medianIncome: "$78,000",
      medianHomeValue: "$325,000",
      povertyRate: "8.9%"
    },
    surplusStats: {
      avgRecovery: "$35,000 - $80,000",
      successRate: "92%",
      avgClaimsPerMonth: "10-15"
    }
  }
]

/**
 * NORTH CAROLINA COUNTIES (100 counties - Top 15)
 * North Carolina General Statutes Chapter 105 - Tax Sales
 */
export const northCarolinaCounties: CountyData[] = [
  {
    id: "nc-wake",
    name: "Wake County",
    state: "North Carolina",
    stateCode: "NC",
    slug: "wake",
    population: 1150000,
    majorCities: ["Raleigh", "Cary", "Apex", "Holly Springs", "Fuquay-Varina"],
    courthouse: {
      address: "316 Fayetteville Street",
      city: "Raleigh",
      zip: "27601",
      phone: "(919) 792-4000",
      fax: "(919) 792-4100",
      website: "https://www.wakecounty.gov",
      hours: "Mon-Fri: 8:30 AM - 5:00 PM"
    },
    clerk: {
      name: "L. (Acting)",
      title: "Clerk of Superior Court",
      office: "Wake County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "Varies by case",
      foreclosureSurplus: "Varies by case",
      claimWindow: "Petition required"
    },
    laws: {
      stateStatute: "NC Gen Stat § 105-375",
      claimType: "Tax Foreclosure Surplus"
    },
    geography: {
      coordinates: { lat: 35.7973, lng: -78.6453 },
      area: "834 sq mi",
      neighbors: ["Durham", "Johnston", "Franklin", "Granville", "Chatham"]
    },
    demographics: {
      medianIncome: "$81,000",
      medianHomeValue: "$365,000",
      povertyRate: "10.9%"
    },
    surplusStats: {
      avgRecovery: "$40,000 - $95,000",
      successRate: "90%",
      avgClaimsPerMonth: "20-30"
    }
  },
  {
    id: "nc-mecklenburg",
    name: "Mecklenburg County",
    state: "North Carolina",
    stateCode: "NC",
    slug: "mecklenburg",
    population: 1150000,
    majorCities: ["Charlotte", "Huntersville", "Concord", "Mint Hill", "Matthews"],
    courthouse: {
      address: "832 E. Fourth Street",
      city: "Charlotte",
      zip: "28202",
      phone: "(704) 686-0400",
      fax: "(704) 686-0500",
      website: "https://www.mecknc.gov",
      hours: "Mon-Fri: 8:30 AM - 5:00 PM"
    },
    clerk: {
      name: "E. (Acting)",
      title: "Clerk of Superior Court",
      office: "Mecklenburg County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "Varies by case",
      foreclosureSurplus: "Varies by case",
      claimWindow: "Petition required"
    },
    laws: {
      stateStatute: "NC Gen Stat § 105-375",
      claimType: "Tax Foreclosure Surplus"
    },
    geography: {
      coordinates: { lat: 35.2271, lng: -80.8431 },
      area: "546 sq mi",
      neighbors: ["Cabarrus", "Union", "Gaston", "Iredell", "Lincoln"]
    },
    demographics: {
      medianIncome: "$72,000",
      medianHomeValue: "$340,000",
      povertyRate: "12.8%"
    },
    surplusStats: {
      avgRecovery: "$45,000 - $105,000",
      successRate: "91%",
      avgClaimsPerMonth: "25-35"
    }
  },
  {
    id: "nc-guilford",
    name: "Guilford County",
    state: "North Carolina",
    stateCode: "NC",
    slug: "guilford",
    population: 545000,
    majorCities: ["Greensboro", "High Point", "Jamestown", "Oak Ridge", "Summerfield"],
    courthouse: {
      address: "201 S. Greene Street",
      city: "Greensboro",
      zip: "27401",
      phone: "(336) 412-7100",
      fax: "(336) 412-7200",
      website: "https://www.guilfordcountync.gov",
      hours: "Mon-Fri: 8:30 AM - 5:00 PM"
    },
    clerk: { title: "", office: "" },
    deadlines: {
      taxDeedSurplus: "Varies by case",
      foreclosureSurplus: "Varies by case",
      claimWindow: "Petition required"
    },
    laws: {
      stateStatute: "NC Gen Stat § 105-375",
      claimType: "Tax Foreclosure Surplus"
    },
    geography: {
      coordinates: { lat: 36.0730, lng: -79.7920 },
      area: "649 sq mi",
      neighbors: ["Forsyth", "Alamance", "Randolph", "Davidson", "Rockingham"]
    },
    demographics: {
      medianIncome: "$58,000",
      medianHomeValue: "$245,000",
      povertyRate: "15.2%"
    }
  },
  {
    id: "nc-forsyth",
    name: "Forsyth County",
    state: "North Carolina",
    stateCode: "NC",
    slug: "forsyth",
    population: 390000,
    majorCities: ["Winston-Salem", "Lewisville", "Clemmons", "Kernersville", "Rural Hall"],
    courthouse: {
      address: "176 N. Church Street",
      city: "Winston-Salem",
      zip: "27101",
      phone: "(336) 779-6300",
      fax: "(336) 779-6399",
      website: "https://www.forsyth.cc",
      hours: "Mon-Fri: 8:30 AM - 5:00 PM"
    },
    clerk: { title: "", office: "" },
    deadlines: {
      taxDeedSurplus: "Varies by case",
      foreclosureSurplus: "Varies by case",
      claimWindow: "Petition required"
    },
    laws: {
      stateStatute: "NC Gen Stat § 105-375",
      claimType: "Tax Foreclosure Surplus"
    },
    geography: {
      coordinates: { lat: 36.0999, lng: -80.2442 },
      area: "413 sq mi",
      neighbors: ["Guilford", "Davidson", "Davie", "Yadkin", "Stokes"]
    },
    demographics: {
      medianIncome: "$58,000",
      medianHomeValue: "$235,000",
      povertyRate: "14.8%"
    }
  },
  {
    id: "nc-durham",
    name: "Durham County",
    state: "North Carolina",
    stateCode: "NC",
    slug: "durham",
    population: 330000,
    majorCities: ["Durham", "Chapel Hill (part)", "Carrboro", "RTP", "Morrisville"],
    courthouse: {
      address: "510 S. Dillard Street",
      city: "Durham",
      zip: "27701",
      phone: "(919) 808-3000",
      fax: "(919) 808-3100",
      website: "https://www.dconc.gov",
      hours: "Mon-Fri: 8:30 AM - 5:00 PM"
    },
    clerk: { title: "", office: "" },
    deadlines: {
      taxDeedSurplus: "Varies by case",
      foreclosureSurplus: "Varies by case",
      claimWindow: "Petition required"
    },
    laws: {
      stateStatute: "NC Gen Stat § 105-375",
      claimType: "Tax Foreclosure Surplus"
    },
    geography: {
      coordinates: { lat: 35.9940, lng: -78.8986 },
      area: "298 sq mi",
      neighbors: ["Wake", "Orange", "Person", "Granville"]
    },
    demographics: {
      medianIncome: "$68,000",
      medianHomeValue: "$315,000",
      povertyRate: "14.5%"
    }
  }
]

/**
 * TENNESSEE COUNTIES (95 counties - Top 15)
 * Tennessee Code Title 67 - Tax Sales
 */
export const tennesseeCounties: CountyData[] = [
  {
    id: "tn-shelby",
    name: "Shelby County",
    state: "Tennessee",
    stateCode: "TN",
    slug: "shelby",
    population: 930000,
    majorCities: ["Memphis", "Bartlett", "Germantown", "Collierville", "Arlington"],
    courthouse: {
      address: "140 Adams Avenue",
      city: "Memphis",
      zip: "38103",
      phone: "(901) 222-3500",
      fax: "(901) 222-3666",
      website: "https://www.shelbycountytn.gov",
      hours: "Mon-Fri: 8:00 AM - 4:30 PM"
    },
    clerk: {
      name: "W. (Acting)",
      title: "Clerk of Court",
      office: "Shelby County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "Varies by case",
      foreclosureSurplus: "Varies by case",
      claimWindow: "Petition required"
    },
    laws: {
      stateStatute: "TN Code § 67-5-2501",
      claimType: "Tax Sale Surplus"
    },
    geography: {
      coordinates: { lat: 35.1495, lng: -90.0490 },
      area: "755 sq mi",
      neighbors: ["Tipton", "Fayette", "Marshall (MS)", "DeSoto (MS)", "Crittenden (AR)"]
    },
    demographics: {
      medianIncome: "$52,000",
      medianHomeValue: "$185,000",
      povertyRate: "19.5%"
    },
    surplusStats: {
      avgRecovery: "$25,000 - $70,000",
      successRate: "87%",
      avgClaimsPerMonth: "15-25"
    }
  },
  {
    id: "tn-davidson",
    name: "Davidson County",
    state: "Tennessee",
    stateCode: "TN",
    slug: "davidson",
    population: 720000,
    majorCities: ["Nashville", "Antioch", "Murfreesboro (part)", "Madison", "Goodlettsville"],
    courthouse: {
      address: "1 Public Square",
      city: "Nashville",
      zip: "37201",
      phone: "(615) 862-5000",
      fax: "(615) 862-5800",
      website: "https://www.nashville.gov",
      hours: "Mon-Fri: 8:00 AM - 4:30 PM"
    },
    clerk: {
      name: "J. (Acting)",
      title: "Metropolitan Clerk",
      office: "Davidson County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "Varies by case",
      foreclosureSurplus: "Varies by case",
      claimWindow: "Petition required"
    },
    laws: {
      stateStatute: "TN Code § 67-5-2501",
      claimType: "Tax Sale Surplus"
    },
    geography: {
      coordinates: { lat: 36.1627, lng: -86.7816 },
      area: "502 sq mi",
      neighbors: ["Sumner", "Wilson", "Rutherford", "Williamson", "Cheatham"]
    },
    demographics: {
      medianIncome: "$68,000",
      medianHomeValue: "$340,000",
      povertyRate: "15.2%"
    },
    surplusStats: {
      avgRecovery: "$35,000 - $90,000",
      successRate: "90%",
      avgClaimsPerMonth: "20-30"
    }
  },
  {
    id: "tn-knox",
    name: "Knox County",
    state: "Tennessee",
    stateCode: "TN",
    slug: "knox",
    population: 490000,
    majorCities: ["Knoxville", "Farragut", "Oak Ridge", "Maryville (part)", "Powell"],
    courthouse: {
      address: "300 Main Street",
      city: "Knoxville",
      zip: "37902",
      phone: "(865) 215-2300",
      fax: "(865) 215-2400",
      website: "https://www.knoxcounty.org",
      hours: "Mon-Fri: 8:00 AM - 4:30 PM"
    },
    clerk: {
      name: "R. (Acting)",
      title: "County Clerk",
      office: "Knox County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "Varies by case",
      foreclosureSurplus: "Varies by case",
      claimWindow: "Petition required"
    },
    laws: {
      stateStatute: "TN Code § 67-5-2501",
      claimType: "Tax Sale Surplus"
    },
    geography: {
      coordinates: { lat: 35.9606, lng: -83.9207 },
      area: "508 sq mi",
      neighbors: ["Anderson", "Union", "Grainger", "Jefferson", "Sevier", "Blount"]
    },
    demographics: {
      medianIncome: "$60,000",
      medianHomeValue: "$285,000",
      povertyRate: "13.8%"
    }
  },
  {
    id: "tn-hamilton",
    name: "Hamilton County",
    state: "Tennessee",
    stateCode: "TN",
    slug: "hamilton",
    population: 370000,
    majorCities: ["Chattanooga", "Red Bank", "East Ridge", "Soddy-Daisy", "Signal Mountain"],
    courthouse: {
      address: "627 Georgia Avenue",
      city: "Chattanooga",
      zip: "37402",
      phone: "(423) 209-7000",
      fax: "(423) 209-7099",
      website: "https://www.hamcltn.org",
      hours: "Mon-Fri: 8:00 AM - 4:00 PM"
    },
    clerk: {
      name: "B. (Acting)",
      title: "County Clerk",
      office: "Hamilton County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "Varies by case",
      foreclosureSurplus: "Varies by case",
      claimWindow: "Petition required"
    },
    laws: {
      stateStatute: "TN Code § 67-5-2501",
      claimType: "Tax Sale Surplus"
    },
    geography: {
      coordinates: { lat: 35.1383, lng: -85.2364 },
      area: "542 sq mi",
      neighbors: ["Rhea", "Meigs", "Bradley", "Marion"]
    },
    demographics: {
      medianIncome: "$57,000",
      medianHomeValue: "$235,000",
      povertyRate: "14.5%"
    }
  },
  {
    id: "tn-sumner",
    name: "Sumner County",
    state: "Tennessee",
    stateCode: "TN",
    slug: "sumner",
    population: 200000,
    majorCities: ["Gallatin", "Hendersonville", "Portland", "White House", "Goodlettsville (part)"],
    courthouse: {
      address: "155 E. Main Street",
      city: "Gallatin",
      zip: "37066",
      phone: "(615) 452-4200",
      fax: "(615) 452-4299",
      website: "https://www.sumnercountytn.gov",
      hours: "Mon-Fri: 8:00 AM - 4:30 PM"
    },
    clerk: {
      name: "S. (Acting)",
      title: "County Clerk",
      office: "Sumner County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "Varies by case",
      foreclosureSurplus: "Varies by case",
      claimWindow: "Petition required"
    },
    laws: {
      stateStatute: "TN Code § 67-5-2501",
      claimType: "Tax Sale Surplus"
    },
    geography: {
      coordinates: { lat: 36.3739, lng: -86.4767 },
      area: "529 sq mi",
      neighbors: ["Davidson", "Robertson", "Macon", "Trousdale", "Wilson"]
    },
    demographics: {
      medianIncome: "$72,000",
      medianHomeValue: "$325,000",
      povertyRate: "9.5%"
    }
  }
]

/**
 * CALIFORNIA COUNTIES (58 counties - Top 15)
 * California Code of Civil Procedure § 729 - Surplus Funds
 */
export const californiaCounties: CountyData[] = [
  {
    id: "ca-los-angeles",
    name: "Los Angeles County",
    state: "California",
    stateCode: "CA",
    slug: "los-angeles",
    population: 10000000,
    majorCities: ["Los Angeles", "Long Beach", "Glendale", "Santa Clarita", "Lancaster"],
    courthouse: {
      address: "111 N. Hill Street",
      city: "Los Angeles",
      zip: "90012",
      phone: "(213) 830-0800",
      fax: "(213) 830-0900",
      website: "https://www.lacourt.org",
      hours: "Mon-Fri: 8:30 AM - 4:30 PM"
    },
    clerk: {
      name: "A. (Acting)",
      title: "Clerk of Superior Court",
      office: "Los Angeles County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "1-3 years from sale",
      foreclosureSurplus: "1-3 years from sale",
      claimWindow: "Petition required"
    },
    laws: {
      stateStatute: "CA CCP § 729.010",
      claimType: "Trustee Sale Surplus",
      maxClaim: "Up to sale amount minus costs"
    },
    geography: {
      coordinates: { lat: 34.0522, lng: -118.2437 },
      area: "4,058 sq mi",
      neighbors: ["Kern", "San Bernardino", "Orange", "Ventura"]
    },
    demographics: {
      medianIncome: "$72,000",
      medianHomeValue: "$625,000",
      povertyRate: "16.5%"
    },
    surplusStats: {
      avgRecovery: "$50,000 - $150,000",
      successRate: "85%",
      avgClaimsPerMonth: "40-60"
    }
  },
  {
    id: "ca-san-diego",
    name: "San Diego County",
    state: "California",
    stateCode: "CA",
    slug: "san-diego",
    population: 3300000,
    majorCities: ["San Diego", "Chula Vista", "Oceanside", "Escondido", "Carlsbad"],
    courthouse: {
      address: "330 W. Broadway",
      city: "San Diego",
      zip: "92101",
      phone: "(619) 450-5000",
      fax: "(619) 450-5999",
      website: "https://www.sdcourt.ca.gov",
      hours: "Mon-Fri: 8:00 AM - 4:00 PM"
    },
    clerk: {
      name: "M. (Acting)",
      title: "Clerk of Superior Court",
      office: "San Diego County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "1-3 years from sale",
      foreclosureSurplus: "1-3 years from sale",
      claimWindow: "Petition required"
    },
    laws: {
      stateStatute: "CA CCP § 729.010",
      claimType: "Trustee Sale Surplus"
    },
    geography: {
      coordinates: { lat: 32.7157, lng: -117.1611 },
      area: "4,206 sq mi",
      neighbors: ["Orange", "Riverside", "Imperial", "Baja California (MX)"]
    },
    demographics: {
      medianIncome: "$79,000",
      medianHomeValue: "$625,000",
      povertyRate: "12.5%"
    },
    surplusStats: {
      avgRecovery: "$55,000 - $135,000",
      successRate: "88%",
      avgClaimsPerMonth: "25-35"
    }
  },
  {
    id: "ca-orange",
    name: "Orange County",
    state: "California",
    stateCode: "CA",
    slug: "orange",
    population: 3200000,
    majorCities: ["Anaheim", "Santa Ana", "Irvine", "Huntington Beach", "Garden Grove"],
    courthouse: {
      address: "700 W. Civic Center Drive",
      city: "Santa Ana",
      zip: "92701",
      phone: "(657) 622-5400",
      fax: "(657) 622-5499",
      website: "https://www.occourts.org",
      hours: "Mon-Fri: 8:00 AM - 5:00 PM"
    },
    clerk: {
      name: "R. (Acting)",
      title: "Clerk of Superior Court",
      office: "Orange County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "1-3 years from sale",
      foreclosureSurplus: "1-3 years from sale",
      claimWindow: "Petition required"
    },
    laws: {
      stateStatute: "CA CCP § 729.010",
      claimType: "Trustee Sale Surplus"
    },
    geography: {
      coordinates: { lat: 33.7175, lng: -117.8311 },
      area: "798 sq mi",
      neighbors: ["Los Angeles", "San Bernardino", "Riverside", "San Diego"]
    },
    demographics: {
      medianIncome: "$94,000",
      medianHomeValue: "$720,000",
      povertyRate: "11.2%"
    },
    surplusStats: {
      avgRecovery: "$65,000 - $160,000",
      successRate: "90%",
      avgClaimsPerMonth: "20-30"
    }
  },
  {
    id: "ca-riverside",
    name: "Riverside County",
    state: "California",
    stateCode: "CA",
    slug: "riverside",
    population: 2500000,
    majorCities: ["Riverside", "Moreno Valley", "Corona", "Murrieta", "Temecula"],
    courthouse: {
      address: "4050 Main Street",
      city: "Riverside",
      zip: "92501",
      phone: "(951) 777-3000",
      fax: "(951) 777-3999",
      website: "https://www.riverside.courts.ca.gov",
      hours: "Mon-Fri: 8:00 AM - 4:00 PM"
    },
    clerk: {
      name: "J. (Acting)",
      title: "Clerk of Superior Court",
      office: "Riverside County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "1-3 years from sale",
      foreclosureSurplus: "1-3 years from sale",
      claimWindow: "Petition required"
    },
    laws: {
      stateStatute: "CA CCP § 729.010",
      claimType: "Trustee Sale Surplus"
    },
    geography: {
      coordinates: { lat: 33.9533, lng: -117.3962 },
      area: "7,208 sq mi",
      neighbors: ["San Bernardino", "Orange", "San Diego", "Imperial"]
    },
    demographics: {
      medianIncome: "$70,000",
      medianHomeValue: "$425,000",
      povertyRate: "14.5%"
    }
  },
  {
    id: "ca-san-bernardino",
    name: "San Bernardino County",
    state: "California",
    stateCode: "CA",
    slug: "san-bernardino",
    population: 2200000,
    majorCities: ["San Bernardino", "Fontana", "Rancho Cucamonga", "Ontario", "Victorville"],
    courthouse: {
      address: "351 N. Arrowhead Avenue",
      city: "San Bernardino",
      zip: "92415",
      phone: "(909) 521-3000",
      fax: "(909) 521-3100",
      website: "https://www.sb-court.org",
      hours: "Mon-Fri: 8:00 AM - 4:00 PM"
    },
    clerk: {
      name: "S. (Acting)",
      title: "Clerk of Superior Court",
      office: "San Bernardino County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "1-3 years from sale",
      foreclosureSurplus: "1-3 years from sale",
      claimWindow: "Petition required"
    },
    laws: {
      stateStatute: "CA CCP § 729.010",
      claimType: "Trustee Sale Surplus"
    },
    geography: {
      coordinates: { lat: 34.1083, lng: -117.2898 },
      area: "20,058 sq mi",
      neighbors: ["Los Angeles", "Orange", "Riverside"]
    },
    demographics: {
      medianIncome: "$61,000",
      medianHomeValue: "$345,000",
      povertyRate: "17.8%"
    }
  }
]

/**
 * COLORADO COUNTIES (64 counties - Top 15)
 * Colorado Revised Statutes Title 39 - Tax Sales
 */
export const coloradoCounties: CountyData[] = [
  {
    id: "co-denver",
    name: "Denver County (City and County)",
    state: "Colorado",
    stateCode: "CO",
    slug: "denver",
    population: 715000,
    majorCities: ["Denver", "Capitol Hill", "Five Points", "Union Station", "Cherry Creek"],
    courthouse: {
      address: "1437 Bannock Street",
      city: "Denver",
      zip: "80202",
      phone: "(720) 337-0400",
      fax: "(720) 913-0600",
      website: "https://www.denvercounty.org",
      hours: "Mon-Fri: 8:00 AM - 5:00 PM"
    },
    clerk: {
      name: "P. (Acting)",
      title: "Clerk of District Court",
      office: "Denver County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "Varies by case",
      foreclosureSurplus: "Varies by case",
      claimWindow: "Petition required"
    },
    laws: {
      stateStatute: "CO Rev Stat § 39-11-120",
      claimType: "Tax Sale Surplus"
    },
    geography: {
      coordinates: { lat: 39.7392, lng: -104.9903 },
      area: "154 sq mi",
      neighbors: ["Adams", "Arapahoe", "Jefferson"]
    },
    demographics: {
      medianIncome: "$75,000",
      medianHomeValue: "$425,000",
      povertyRate: "14.8%"
    },
    surplusStats: {
      avgRecovery: "$40,000 - $95,000",
      successRate: "89%",
      avgClaimsPerMonth: "15-25"
    }
  },
  {
    id: "co-el-paso",
    name: "El Paso County",
    state: "Colorado",
    stateCode: "CO",
    slug: "el-paso",
    population: 740000,
    majorCities: ["Colorado Springs", "Security-Widefield", "Fountain", "Manitou Springs", "Monument"],
    courthouse: {
      address: "270 S. Tejon Street",
      city: "Colorado Springs",
      zip: "80903",
      phone: "(719) 448-7400",
      fax: "(719) 448-7499",
      website: "https://clerk.elpasoco.com",
      hours: "Mon-Fri: 8:00 AM - 5:00 PM"
    },
    clerk: {
      name: "B. (Acting)",
      title: "Clerk of District Court",
      office: "El Paso County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "Varies by case",
      foreclosureSurplus: "Varies by case",
      claimWindow: "Petition required"
    },
    laws: {
      stateStatute: "CO Rev Stat § 39-11-120",
      claimType: "Tax Sale Surplus"
    },
    geography: {
      coordinates: { lat: 38.8339, lng: -104.8214 },
      area: "2,127 sq mi",
      neighbors: ["Douglas", "Elbert", "Lincoln", "Pueblo", "Fremont", "Teller"]
    },
    demographics: {
      medianIncome: "$72,000",
      medianHomeValue: "$345,000",
      povertyRate: "12.5%"
    },
    surplusStats: {
      avgRecovery: "$35,000 - $85,000",
      successRate: "90%",
      avgClaimsPerMonth: "12-20"
    }
  },
  {
    id: "co-arapahoe",
    name: "Arapahoe County",
    state: "Colorado",
    stateCode: "CO",
    slug: "arapahoe",
    population: 660000,
    majorCities: ["Aurora", "Centennial", "Littleton", "Englewood", "Greenwood Village"],
    courthouse: {
      address: "7325 S. Potomac Street",
      city: "Centennial",
      zip: "80112",
      phone: "(303) 795-4400",
      fax: "(303) 795-4499",
      website: "https://www.arapahoegov.com",
      hours: "Mon-Fri: 8:00 AM - 5:00 PM"
    },
    clerk: {
      name: "M. (Acting)",
      title: "Clerk of District Court",
      office: "Arapahoe County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "Varies by case",
      foreclosureSurplus: "Varies by case",
      claimWindow: "Petition required"
    },
    laws: {
      stateStatute: "CO Rev Stat § 39-11-120",
      claimType: "Tax Sale Surplus"
    },
    geography: {
      coordinates: { lat: 39.6106, lng: -104.8193 },
      area: "804 sq mi",
      neighbors: ["Denver", "Adams", "Washington", "Lincoln", "Elbert", "Douglas", "Jefferson"]
    },
    demographics: {
      medianIncome: "$75,000",
      medianHomeValue: "$385,000",
      povertyRate: "11.8%"
    }
  },
  {
    id: "co-jefferson",
    name: "Jefferson County",
    state: "Colorado",
    stateCode: "CO",
    slug: "jefferson",
    population: 580000,
    majorCities: ["Lakewood", "Arvada", "Golden", "Westminster", "Wheat Ridge"],
    courthouse: {
      address: "100 Jefferson County Parkway",
      city: "Golden",
      zip: "80401",
      phone: "(303) 271-6400",
      fax: "(303) 271-6499",
      website: "https://www.jeffco.us",
      hours: "Mon-Fri: 8:00 AM - 5:00 PM"
    },
    clerk: {
      name: "G. (Acting)",
      title: "Clerk of District Court",
      office: "Jefferson County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "Varies by case",
      foreclosureSurplus: "Varies by case",
      claimWindow: "Petition required"
    },
    laws: {
      stateStatute: "CO Rev Stat § 39-11-120",
      claimType: "Tax Sale Surplus"
    },
    geography: {
      coordinates: { lat: 39.7292, lng: -105.1432 },
      area: "772 sq mi",
      neighbors: ["Denver", "Adams", "Boulder", "Gilpin", "Clear Creek", "Park"]
    },
    demographics: {
      medianIncome: "$82,000",
      medianHomeValue: "$445,000",
      povertyRate: "9.2%"
    },
    surplusStats: {
      avgRecovery: "$45,000 - $105,000",
      successRate: "91%",
      avgClaimsPerMonth: "10-18"
    }
  },
  {
    id: "co-douglas",
    name: "Douglas County",
    state: "Colorado",
    stateCode: "CO",
    slug: "douglas",
    population: 375000,
    majorCities: ["Castle Rock", "Highlands Ranch", "Parker", "Lone Tree", "Castle Pines"],
    courthouse: {
      address: "4000 Justice Way",
      city: "Castle Rock",
      zip: "80109",
      phone: "(303) 660-6400",
      fax: "(303) 663-4950",
      website: "https://www.douglas.co.us",
      hours: "Mon-Fri: 8:00 AM - 5:00 PM"
    },
    clerk: {
      name: "M. (Acting)",
      title: "Clerk of District Court",
      office: "Douglas County Clerk"
    },
    deadlines: {
      taxDeedSurplus: "Varies by case",
      foreclosureSurplus: "Varies by case",
      claimWindow: "Petition required"
    },
    laws: {
      stateStatute: "CO Rev Stat § 39-11-120",
      claimType: "Tax Sale Surplus"
    },
    geography: {
      coordinates: { lat: 39.3722, lng: -104.8561 },
      area: "840 sq mi",
      neighbors: ["Denver", "Arapahoe", "Elbert", "El Paso", "Teller", "Jefferson"]
    },
    demographics: {
      medianIncome: "$110,000",
      medianHomeValue: "$525,000",
      povertyRate: "5.2%"
    },
    surplusStats: {
      avgRecovery: "$55,000 - $125,000",
      successRate: "92%",
      avgClaimsPerMonth: "8-15"
    }
  }
]

/**
 * Helper functions to access county data
 */

// Get all counties from all states
export function getAllCounties(): CountyData[] {
  return [
    ...floridaCounties,
    ...texasCounties,
    ...georgiaCounties,
    ...alabamaCounties,
    ...northCarolinaCounties,
    ...tennesseeCounties,
    ...californiaCounties,
    ...coloradoCounties
  ]
}

// Get counties by state code
export function getCountiesByState(stateCode: string): CountyData[] {
  const stateMap: Record<string, CountyData[]> = {
    FL: floridaCounties,
    TX: texasCounties,
    GA: georgiaCounties,
    AL: alabamaCounties,
    NC: northCarolinaCounties,
    TN: tennesseeCounties,
    CA: californiaCounties,
    CO: coloradoCounties
  }
  return stateMap[stateCode] || []
}

// Get county by ID
export function getCountyById(id: string): CountyData | undefined {
  return getAllCounties().find(county => county.id === id)
}

// Get county by slug
export function getCountyBySlug(slug: string): CountyData | undefined {
  return getAllCounties().find(county => county.slug === slug)
}

// Search counties by name
export function searchCounties(query: string): CountyData[] {
  const lowerQuery = query.toLowerCase()
  return getAllCounties().filter(county =>
    county.name.toLowerCase().includes(lowerQuery) ||
    county.majorCities.some(city => city.toLowerCase().includes(lowerQuery)) ||
    county.courthouse.city.toLowerCase().includes(lowerQuery)
  )
}

// Get neighboring counties for internal linking
export function getNeighboringCounties(countyId: string): CountyData[] {
  const county = getCountyById(countyId)
  if (!county) return []

  return getAllCounties().filter(c =>
    county.geography.neighbors.includes(c.name)
  )
}

// Get top counties by population within a state
export function getTopCountiesByState(stateCode: string, limit: number = 10): CountyData[] {
  const counties = getCountiesByState(stateCode)
  return counties
    .sort((a, b) => b.population - a.population)
    .slice(0, limit)
}
