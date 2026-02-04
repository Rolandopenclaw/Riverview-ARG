/**
 * Louisiana Parishes Research Database
 *
 * LOUISIANA-SPECIFIC TERMINOLOGY:
 * - "Parish" instead of "County" (critical for content accuracy!)
 * - "Clerk of Court" (not County Clerk)
 * - Louisiana Civil Code system (not Common Law)
 * - Tax lien certificate system (as of 2026)
 *
 * Data includes:
 * - Courthouse addresses and contact information
 * - Parish clerk details
 * - Demographics and major cities
 * - Louisiana-specific surplus fund laws and deadlines
 * - Oil/gas property considerations
 * - Hurricane/disaster property considerations
 */

import { CountyData } from './counties-data'

/**
 * LOUISIANA PARISHES (15 Target Parishes)
 * Louisiana Revised Statutes Title 47 - Tax Sales (2026 tax lien system)
 * Louisiana Civil Code - Property Law
 */

export const louisianaParishes: CountyData[] = [
  {
    id: "la-east-baton-rouge",
    name: "East Baton Rouge Parish",
    state: "Louisiana",
    stateCode: "LA",
    slug: "east-baton-rouge",
    population: 445000,
    majorCities: ["Baton Rouge", "Baker", "Zachary", "Central"],
    courthouse: {
      address: "222 St. Louis Street, Room 126",
      city: "Baton Rouge",
      zip: "70802",
      phone: "(225) 389-3985",
      website: "https://www.ebrclerk.com",
      hours: "Mon-Fri: 8:30 AM - 4:30 PM",
    },
    clerk: {
      title: "Clerk of Court",
      office: "East Baton Rouge Parish Clerk of Court"
    },
    deadlines: {
      taxDeedSurplus: "7 years from tax lien certificate date (2026 law)",
      foreclosureSurplus: "Varies by case",
      claimWindow: "Must claim before tax lien enforcement action (7 years)"
    },
    laws: {
      stateStatute: "Louisiana Revised Statutes Title 47, Civil Code Article 2722",
      claimType: "Tax Lien Certificate Surplus (2026 system)",
      interestRate: "Bid-down from 1% per month (12% annually)"
    },
    geography: {
      coordinates: { lat: 30.4515, lng: -91.1871 },
      area: "471 sq miles",
      neighbors: ["West Baton Rouge", "Livingston", "Ascension", "Iberville"]
    },
    demographics: {
      medianIncome: "$57,000",
      medianHomeValue: "$210,000",
      povertyRate: "18.5%"
    },
    surplusStats: {
      avgRecovery: "$8,500",
      successRate: "85%",
      avgClaimsPerMonth: "45"
    }
  },
  {
    id: "la-orleans",
    name: "Orleans Parish",
    state: "Louisiana",
    stateCode: "LA",
    slug: "orleans",
    population: 390000,
    majorCities: ["New Orleans", "French Quarter", "Garden District"],
    courthouse: {
      address: "1235 Poydras Street, Suite 250",
      city: "New Orleans",
      zip: "70113",
      phone: "(504) 407-2100",
      website: "https://www.orleanscivilclerk.com",
      hours: "Mon-Fri: 9:00 AM - 4:00 PM",
    },
    clerk: {
      title: "Civil Clerk of Court",
      office: "Orleans Parish Civil Clerk of Court"
    },
    deadlines: {
      taxDeedSurplus: "3 years redemption period (2026 law)",
      foreclosureSurplus: "Varies by case",
      claimWindow: "3 years from tax sale certificate recording"
    },
    laws: {
      stateStatute: "Louisiana Revised Statutes Title 47, New Orleans City Code",
      claimType: "Tax Sale Certificate Surplus",
      interestRate: "Bid-down interest rate system"
    },
    geography: {
      coordinates: { lat: 29.9511, lng: -90.0715 },
      area: "169 sq miles (plus water)",
      neighbors: ["Jefferson", "St. Bernard", "Lake Pontchartrain"]
    },
    demographics: {
      medianIncome: "$49,000",
      medianHomeValue: "$285,000",
      povertyRate: "23.5%"
    },
    surplusStats: {
      avgRecovery: "$12,000",
      successRate: "78%",
      avgClaimsPerMonth: "65"
    }
  },
  {
    id: "la-jefferson",
    name: "Jefferson Parish",
    state: "Louisiana",
    stateCode: "LA",
    slug: "jefferson",
    population: 432000,
    majorCities: ["Metairie", "Kenner", "Jefferson", "Gretna"],
    courthouse: {
      address: "200 Derbigny Street, Suite 2200",
      city: "Gretna",
      zip: "70053",
      phone: "(504) 364-2900",
      website: "https://www.jpclerkofcourt.us",
      hours: "Mon-Fri: 8:30 AM - 4:30 PM",
    },
    clerk: {
      title: "Clerk of Court",
      office: "Jefferson Parish Clerk of Court"
    },
    deadlines: {
      taxDeedSurplus: "3 years redemption period (2026 law)",
      foreclosureSurplus: "Varies by case",
      claimWindow: "3 years from tax sale"
    },
    laws: {
      stateStatute: "Louisiana Revised Statutes Title 47",
      claimType: "Tax Lien Certificate Surplus"
    },
    geography: {
      coordinates: { lat: 29.9511, lng: -90.0316 },
      area: "642 sq miles (including water)",
      neighbors: ["Orleans", "St. Charles", "St. John the Baptist", "Lafourche"]
    },
    demographics: {
      medianIncome: "$61,000",
      medianHomeValue: "$245,000",
      povertyRate: "14.5%"
    },
    surplusStats: {
      avgRecovery: "$9,500",
      successRate: "82%",
      avgClaimsPerMonth: "55"
    }
  },
  {
    id: "la-st-tammany",
    name: "St. Tammany Parish",
    state: "Louisiana",
    stateCode: "LA",
    slug: "st-tammany",
    population: 260000,
    majorCities: ["Mandeville", "Covington", "Slidell", "Lacombe"],
    courthouse: {
      address: "701 N. Columbia Street",
      city: "Covington",
      zip: "70433",
      phone: "(985) 809-8700",
      website: "https://www.sttammanyclerk.org",
      hours: "Mon-Fri: 8:30 AM - 4:30 PM",
    },
    clerk: {
      title: "Clerk of Court",
      office: "St. Tammany Parish Clerk of Court"
    },
    deadlines: {
      taxDeedSurplus: "3 years redemption period (2026 law)",
      foreclosureSurplus: "Varies by case",
      claimWindow: "3 years from tax sale"
    },
    laws: {
      stateStatute: "Louisiana Revised Statutes Title 47",
      claimType: "Tax Sale Certificate Surplus"
    },
    geography: {
      coordinates: { lat: 30.3909, lng: -89.9505 },
      area: "1,124 sq miles (including water)",
      neighbors: ["Washington", "Tangipahoa", "Lake Pontchartrain"]
    },
    demographics: {
      medianIncome: "$72,000",
      medianHomeValue: "$275,000",
      povertyRate: "11.5%"
    },
    surplusStats: {
      avgRecovery: "$11,000",
      successRate: "88%",
      avgClaimsPerMonth: "35"
    }
  },
  {
    id: "la-lafayette",
    name: "Lafayette Parish",
    state: "Louisiana",
    stateCode: "LA",
    slug: "lafayette",
    population: 246000,
    majorCities: ["Lafayette", "Broussard", "Youngsville", "Scott"],
    courthouse: {
      address: "800 S. Buchanan Street",
      city: "Lafayette",
      zip: "70501",
      phone: "(337) 291-6400",
      website: "https://www.lpclerk.com",
      hours: "Mon-Fri: 8:30 AM - 4:30 PM",
    },
    clerk: {
      title: "Clerk of Court",
      office: "Lafayette Parish Clerk of Court"
    },
    deadlines: {
      taxDeedSurplus: "3 years redemption period (2026 law)",
      foreclosureSurplus: "Varies by case",
      claimWindow: "3 years from tax sale"
    },
    laws: {
      stateStatute: "Louisiana Revised Statutes Title 47",
      claimType: "Tax Deed Sale Surplus"
    },
    geography: {
      coordinates: { lat: 30.2241, lng: -92.0198 },
      area: "269 sq miles (including water)",
      neighbors: ["St. Landry", "Iberia", "St. Martin", "Vermilion"]
    },
    demographics: {
      medianIncome: "$58,000",
      medianHomeValue: "$215,000",
      povertyRate: "17.5%"
    },
    surplusStats: {
      avgRecovery: "$8,800",
      successRate: "84%",
      avgClaimsPerMonth: "30"
    }
  },
  {
    id: "la-calcasieu",
    name: "Calcasieu Parish",
    state: "Louisiana",
    stateCode: "LA",
    slug: "calcasieu",
    population: 218000,
    majorCities: ["Lake Charles", "Sulphur", "Westlake", "Moss Bluff"],
    courthouse: {
      address: "1000 Ryan Street",
      city: "Lake Charles",
      zip: "70601",
      phone: "(337) 437-3500",
      website: "https://www.calcasieuclerk.gov",
      hours: "Mon-Fri: 8:30 AM - 4:30 PM",
    },
    clerk: {
      title: "Clerk of Court",
      office: "Calcasieu Parish Clerk of Court"
    },
    deadlines: {
      taxDeedSurplus: "3 years redemption period (2026 law)",
      foreclosureSurplus: "Varies by case",
      claimWindow: "3 years from tax sale"
    },
    laws: {
      stateStatute: "Louisiana Revised Statutes Title 47",
      claimType: "Tax Sale Surplus",
      interestRate: "Petroleum capital - special oil/gas considerations"
    },
    geography: {
      coordinates: { lat: 30.2281, lng: -93.2569 },
      area: "1,094 sq miles (including water)",
      neighbors: ["Cameron", "Beauregard", "Jefferson Davis", "Allen"]
    },
    demographics: {
      medianIncome: "$55,000",
      medianHomeValue: "$175,000",
      povertyRate: "16.5%"
    },
    surplusStats: {
      avgRecovery: "$9,200",
      successRate: "80%",
      avgClaimsPerMonth: "28"
    }
  },
  {
    id: "la-ouachita",
    name: "Ouachita Parish",
    state: "Louisiana",
    stateCode: "LA",
    slug: "ouachita",
    population: 153000,
    majorCities: ["Monroe", "West Monroe", "Bastrop"],
    courthouse: {
      address: "301 South Grand Street",
      city: "Monroe",
      zip: "71201",
      phone: "(318) 329-1200",
      website: "https://www.opclerk.com",
      hours: "Mon-Fri: 8:30 AM - 4:30 PM",
    },
    clerk: {
      title: "Clerk of Court",
      office: "Ouachita Parish Clerk of Court"
    },
    deadlines: {
      taxDeedSurplus: "3 years redemption period (2026 law)",
      foreclosureSurplus: "Varies by case",
      claimWindow: "3 years from tax sale"
    },
    laws: {
      stateStatute: "Louisiana Revised Statutes Title 47",
      claimType: "Tax Sale Surplus"
    },
    geography: {
      coordinates: { lat: 32.5089, lng: -92.1194 },
      area: "632 sq miles (including water)",
      neighbors: ["Union", "Morehouse", "Richland", "Jackson"]
    },
    demographics: {
      medianIncome: "$48,000",
      medianHomeValue: "$145,000",
      povertyRate: "22.5%"
    },
    surplusStats: {
      avgRecovery: "$7,500",
      successRate: "78%",
      avgClaimsPerMonth: "22"
    }
  },
  {
    id: "la-caddo",
    name: "Caddo Parish",
    state: "Louisiana",
    stateCode: "LA",
    slug: "caddo",
    population: 244000,
    majorCities: ["Shreveport", "Bossier City"],
    courthouse: {
      address: "501 Texas Street",
      city: "Shreveport",
      zip: "71101",
      phone: "(318) 226-6780",
      website: "https://www.caddoclerk.com",
      hours: "Mon-Fri: 8:30 AM - 4:30 PM",
    },
    clerk: {
      title: "Clerk of Court",
      office: "Caddo Parish Clerk of Court"
    },
    deadlines: {
      taxDeedSurplus: "3 years redemption period (2026 law)",
      foreclosureSurplus: "Varies by case",
      claimWindow: "3 years from tax sale"
    },
    laws: {
      stateStatute: "Louisiana Revised Statutes Title 47",
      claimType: "Tax Sale Surplus"
    },
    geography: {
      coordinates: { lat: 32.5252, lng: -93.7508 },
      area: "937 sq miles (including water)",
      neighbors: ["Bossier", "De Soto", "Red River", "Webster"]
    },
    demographics: {
      medianIncome: "$45,000",
      medianHomeValue: "$140,000",
      povertyRate: "24.5%"
    },
    surplusStats: {
      avgRecovery: "$7,800",
      successRate: "76%",
      avgClaimsPerMonth: "32"
    }
  },
  {
    id: "la-ascension",
    name: "Ascension Parish",
    state: "Louisiana",
    stateCode: "LA",
    slug: "ascension",
    population: 126000,
    majorCities: ["Gonzales", "Donaldsonville", "Prairieville", "Sorrento"],
    courthouse: {
      address: "828 S. Irma Boulevard",
      city: "Gonzales",
      zip: "70737",
      phone: "(225) 621-8400",
      website: "https://www.ascensionclerk.com",
      hours: "Mon-Fri: 8:30 AM - 4:30 PM",
    },
    clerk: {
      title: "Clerk of Court",
      office: "Ascension Parish Clerk of Court"
    },
    deadlines: {
      taxDeedSurplus: "3 years redemption period (2026 law)",
      foreclosureSurplus: "Varies by case",
      claimWindow: "3 years from tax sale"
    },
    laws: {
      stateStatute: "Louisiana Revised Statutes Title 47",
      claimType: "Tax Sale Surplus"
    },
    geography: {
      coordinates: { lat: 30.1904, lng: -90.9209 },
      area: "303 sq miles (including water)",
      neighbors: ["East Baton Rouge", "Livingston", "St. James", "Assumption", "Iberville"]
    },
    demographics: {
      medianIncome: "$76,000",
      medianHomeValue: "$245,000",
      povertyRate: "12.5%"
    },
    surplusStats: {
      avgRecovery: "$9,800",
      successRate: "86%",
      avgClaimsPerMonth: "18"
    }
  },
  {
    id: "la-livingston",
    name: "Livingston Parish",
    state: "Louisiana",
    stateCode: "LA",
    slug: "livingston",
    population: 143000,
    majorCities: ["Livingston", "Denham Springs", "Walker", "Springfield"],
    courthouse: {
      address: "20335 Government Boulevard",
      city: "Livingston",
      zip: "70754",
      phone: "(225) 686-4260",
      website: "https://www.lpclerk.org",
      hours: "Mon-Fri: 8:30 AM - 4:30 PM",
    },
    clerk: {
      title: "Clerk of Court",
      office: "Livingston Parish Clerk of Court"
    },
    deadlines: {
      taxDeedSurplus: "3 years redemption period (2026 law)",
      foreclosureSurplus: "Varies by case",
      claimWindow: "3 years from tax sale"
    },
    laws: {
      stateStatute: "Louisiana Revised Statutes Title 47",
      claimType: "Tax Sale Surplus"
    },
    geography: {
      coordinates: { lat: 30.4169, lng: -90.7500 },
      area: "703 sq miles (including water)",
      neighbors: ["East Baton Rouge", "Ascension", "St. Helena", "Tangipahoa", "St. Tammany"]
    },
    demographics: {
      medianIncome: "$68,000",
      medianHomeValue: "$195,000",
      povertyRate: "13.5%"
    },
    surplusStats: {
      avgRecovery: "$8,500",
      successRate: "83%",
      avgClaimsPerMonth: "22"
    }
  },
  {
    id: "la-tangipahoa",
    name: "Tangipahoa Parish",
    state: "Louisiana",
    stateCode: "LA",
    slug: "tangipahoa",
    population: 141000,
    majorCities: ["Hammond", "Ponchatoula", "Amite", "Independence"],
    courthouse: {
      address: "118 W. Hickory Street",
      city: "Amite",
      zip: "70422",
      phone: "(985) 748-4102",
      website: "https://www.tangiclerk.com",
      hours: "Mon-Fri: 8:30 AM - 4:30 PM",
    },
    clerk: {
      title: "Clerk of Court",
      office: "Tangipahoa Parish Clerk of Court"
    },
    deadlines: {
      taxDeedSurplus: "3 years redemption period (2026 law)",
      foreclosureSurplus: "Varies by case",
      claimWindow: "3 years from tax sale"
    },
    laws: {
      stateStatute: "Louisiana Revised Statutes Title 47",
      claimType: "Tax Sale Surplus"
    },
    geography: {
      coordinates: { lat: 30.5110, lng: -90.4203 },
      area: "823 sq miles (including water)",
      neighbors: ["St. Tammany", "Washington", "St. Helena", "Livingston", "Ascension"]
    },
    demographics: {
      medianIncome: "$52,000",
      medianHomeValue: "$175,000",
      povertyRate: "18.5%"
    },
    surplusStats: {
      avgRecovery: "$7,900",
      successRate: "81%",
      avgClaimsPerMonth: "20"
    }
  },
  {
    id: "la-terrebonne",
    name: "Terrebonne Parish",
    state: "Louisiana",
    stateCode: "LA",
    slug: "terrebonne",
    population: 109000,
    majorCities: ["Houma", "Schriever", "Gray", "Dulac"],
    courthouse: {
      address: "7856 Main Street",
      city: "Houma",
      zip: "70360",
      phone: "(985) 873-6534",
      website: "https://www.tpclerk.com",
      hours: "Mon-Fri: 8:30 AM - 4:30 PM",
    },
    clerk: {
      title: "Clerk of Court",
      office: "Terrebonne Parish Clerk of Court"
    },
    deadlines: {
      taxDeedSurplus: "3 years redemption period (2026 law)",
      foreclosureSurplus: "Varies by case",
      claimWindow: "3 years from tax sale"
    },
    laws: {
      stateStatute: "Louisiana Revised Statutes Title 47",
      claimType: "Tax Sale Surplus",
      interestRate: "Coastal parish - hurricane considerations"
    },
    geography: {
      coordinates: { lat: 29.5874, lng: -90.7197 },
      area: "2,080 sq miles (including water - large coastal area)",
      neighbors: ["Lafourche", "Assumption", "St. Mary"]
    },
    demographics: {
      medianIncome: "$54,000",
      medianHomeValue: "$165,000",
      povertyRate: "17.5%"
    },
    surplusStats: {
      avgRecovery: "$8,200",
      successRate: "79%",
      avgClaimsPerMonth: "15"
    }
  },
  {
    id: "la-rapides",
    name: "Rapides Parish",
    state: "Louisiana",
    stateCode: "LA",
    slug: "rapides",
    population: 132000,
    majorCities: ["Alexandria", "Pineville", "Ball", "Boyce"],
    courthouse: {
      address: "701 Murray Street",
      city: "Alexandria",
      zip: "71301",
      phone: "(318) 473-8167",
      website: "https://www.rapidesclerk.com",
      hours: "Mon-Fri: 8:30 AM - 4:30 PM",
    },
    clerk: {
      title: "Clerk of Court",
      office: "Rapides Parish Clerk of Court"
    },
    deadlines: {
      taxDeedSurplus: "3 years redemption period (2026 law)",
      foreclosureSurplus: "Varies by case",
      claimWindow: "3 years from tax sale"
    },
    laws: {
      stateStatute: "Louisiana Revised Statutes Title 47",
      claimType: "Tax Sale Surplus"
    },
    geography: {
      coordinates: { lat: 31.2574, lng: -92.4451 },
      area: "1,362 sq miles (including water)",
      neighbors: ["Grant", "La Salle", "Avoyelles", "Natchitoches"]
    },
    demographics: {
      medianIncome: "$49,000",
      medianHomeValue: "$155,000",
      povertyRate: "20.5%"
    },
    surplusStats: {
      avgRecovery: "$7,200",
      successRate: "77%",
      avgClaimsPerMonth: "18"
    }
  },
  {
    id: "la-st-bernard",
    name: "St. Bernard Parish",
    state: "Louisiana",
    stateCode: "LA",
    slug: "st-bernard",
    population: 43000,
    majorCities: ["Chalmette", "Arabi", "Violet", "Poydras"],
    courthouse: {
      address: "1101 W. St. Bernard Highway",
      city: "Chalmette",
      zip: "70043",
      phone: "(504) 271-4800",
      website: "https://www.stbparish.com",
      hours: "Mon-Fri: 8:30 AM - 4:30 PM",
    },
    clerk: {
      title: "Clerk of Court",
      office: "St. Bernard Parish Clerk of Court"
    },
    deadlines: {
      taxDeedSurplus: "3 years redemption period (2026 law)",
      foreclosureSurplus: "Varies by case",
      claimWindow: "3 years from tax sale"
    },
    laws: {
      stateStatute: "Louisiana Revised Statutes Title 47",
      claimType: "Tax Sale Surplus",
      interestRate: "Hurricane Katrina/Ida recovery considerations"
    },
    geography: {
      coordinates: { lat: 29.9438, lng: -89.9533 },
      area: "2,310 sq miles (including water - coastal area)",
      neighbors: ["Orleans", "Plaquemines"]
    },
    demographics: {
      medianIncome: "$52,000",
      medianHomeValue: "$185,000",
      povertyRate: "15.5%"
    },
    surplusStats: {
      avgRecovery: "$9,500",
      successRate: "80%",
      avgClaimsPerMonth: "8"
    }
  }
]

/**
 * Helper function to get all Louisiana parishes
 */
export function getAllLouisianaParishes(): CountyData[] {
  return louisianaParishes
}

/**
 * Get a specific Louisiana parish by ID
 */
export function getLouisianaParishById(id: string): CountyData | undefined {
  return louisianaParishes.find(parish => parish.id === id)
}

/**
 * Get Louisiana parishes by city
 */
export function getLouisianaParishesByCity(city: string): CountyData[] {
  return louisianaParishes.filter(parish =>
    parish.majorCities.some(majorCity =>
      majorCity.toLowerCase().includes(city.toLowerCase())
    )
  )
}

/**
 * LOUISIANA-SPECIFIC FAQ CONTENT
 * These FAQs address Louisiana's unique legal system and terminology
 */

export const louisianaParishFAQs = [
  {
    question: "What is the difference between a parish and a county?",
    answer: "Louisiana uses 'parishes' instead of 'counties' as its primary local government divisions. This terminology comes from Louisiana's unique history as a former French and Spanish territory. There are 64 parishes in Louisiana, and they function similarly to counties in other states but have some differences in governance and legal procedures."
  },
  {
    question: "How does Louisiana's Civil Code system differ from Common Law?",
    answer: "Louisiana is the only state that uses a Civil Code legal system (based on French and Spanish law) rather than Common Law (based on English law). This affects property law, contracts, and legal procedures. For surplus funds recovery, this means the process follows Civil Code Article 2722 and Louisiana Revised Statutes Title 47, which have different requirements than other states."
  },
  {
    question: "What is Louisiana's new tax lien certificate system (2026)?",
    answer: "Effective January 1, 2026, Louisiana transitioned from selling property directly at tax sales to selling tax lien certificates. Instead of bidding on property, buyers bid down the interest rate (starting at 1% per month or 12% annually). If taxes remain unpaid, the lien holder can enforce the lien after 3 years. Surplus funds arise when property is sold for more than the tax debt."
  },
  {
    question: "How long do I have to claim surplus funds in Louisiana?",
    answer: "Under the 2026 tax lien certificate system, you generally have 7 years from the date the tax lien certificate is issued to claim surplus funds. For tax sales conducted before 2026, redemption periods may be 3 years. It's critical to act quickly, as deadlines are strictly enforced. Contact your Parish Clerk of Court for specific case information."
  },
  {
    question: "How do oil and gas properties affect surplus funds in Louisiana?",
    answer: "Louisiana's oil and gas industry creates unique surplus fund situations. Mineral rights, royalties, and leased properties may have different procedures. If your property involved oil, gas, or mineral extraction, additional documentation may be required. Parishes like Calcasieu, Lafayette, and Terrebonne have significant petroleum activity and special considerations for these claims."
  },
  {
    question: "How do hurricane disasters affect surplus funds claims?",
    answer: "Hurricanes like Katrina, Ida, and others created special circumstances for property tax sales and surplus funds. Disaster areas may have extended deadlines or special procedures. Orleans Parish (Katrina) and coastal parishes (Ida) experienced widespread damage that affected property assessments and tax sales. Special disaster recovery programs may be available in addition to surplus funds claims."
  },
  {
    question: "Who handles surplus funds in my parish - the Clerk of Court or Sheriff?",
    answer: "In Louisiana parishes, tax sales are typically conducted by the Sheriff's Office (as Tax Collector), but surplus funds claims and record-keeping are handled by the Clerk of Court. You may need to contact both offices: the Sheriff for tax sale information and the Clerk of Court for filing claims and accessing records. Processes vary by parish."
  },
  {
    question: "What documents do I need to claim surplus funds in Louisiana?",
    answer: "You'll typically need: a valid government-issued ID, proof of property ownership (deed, tax records), the tax sale document or certificate, and a completed claim form. If the property was in a disaster area, additional documentation may be required. Louisiana's Civil Code system may require notarized affidavits or other specific forms unique to the state."
  },
  {
    question: "Can I claim surplus funds if I inherited the property?",
    answer: "Yes, heirs can claim surplus funds from inherited properties in Louisiana. You'll need to provide probate court documents, succession proceedings (Louisiana's term for probate), or other inheritance documentation. Louisiana's succession laws under the Civil Code have specific requirements that differ from other states' probate processes."
  },
  {
    question: "Do I need a lawyer to claim surplus funds in Louisiana?",
    answer: "While not legally required, working with a lawyer familiar with Louisiana's Civil Code system is highly recommended. The procedures, terminology, and legal requirements are unique to Louisiana. A local attorney who understands parish-specific procedures, Civil Code Article 2722, and the 2026 tax lien system can significantly improve your chances of a successful claim."
  }
]
