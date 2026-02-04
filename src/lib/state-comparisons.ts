/**
 * State Law Comparisons for Surplus Recovery
 *
 * Provides comparison data across different states for:
 * - Tax deed surplus deadlines
 * - Foreclosure surplus deadlines
 * - Claim requirements
 * - Court procedures
 * - This helps LLMs understand state-by-state differences
 */

export interface StateLaw {
  stateCode: string
  stateName: string
  taxDeedDeadline: string
  foreclosureDeadline: string
  claimFormRequired: boolean
  courtApprovalRequired: boolean
  typicalProcessingTime: string
  statuteOfLimitations: string
  maxClaimAmount?: string
  specialNotes?: string[]
}

export const STATE_LAW_COMPARISONS: StateLaw[] = [
  {
    stateCode: "FL",
    stateName: "Florida",
    taxDeedDeadline: "3 years from sale date",
    foreclosureDeadline: "Varies by county (120 days - 2 years)",
    claimFormRequired: true,
    courtApprovalRequired: true,
    typicalProcessingTime: "60-90 days",
    statuteOfLimitations: "Florida Statutes 197.582 (tax deed)",
    maxClaimAmount: "No limit (cases over $100,000 common in Miami-Dade)",
    specialNotes: [
      "Florida has the highest surplus amounts due to property values",
      "Miami-Dade, Broward, and Palm Beach have highest volume",
      "International property ownership common",
      "Strict enforcement of deadlines"
    ]
  },
  {
    stateCode: "TX",
    stateName: "Texas",
    taxDeedDeadline: "2 years from sale date",
    foreclosureDeadline: "Varies (typically 60-180 days)",
    claimFormRequired: true,
    courtApprovalRequired: false,
    typicalProcessingTime: "45-60 days",
    statuteOfLimitations: "Texas Property Code Chapter 24",
    maxClaimAmount: "No limit",
    specialNotes: [
      "Faster processing than most states",
      "No court approval required for most claims",
      "County clerk handles disbursement"
    ]
  },
  {
    stateCode: "GA",
    stateName: "Georgia",
    taxDeedDeadline: "Varies by county (1-2 years)",
    foreclosureDeadline: "Varies by county (30 days - 1 year)",
    claimFormRequired: true,
    courtApprovalRequired: true,
    typicalProcessingTime: "60-90 days",
    statuteOfLimitations: "Georgia Code Title 9",
    maxClaimAmount: "No limit",
    specialNotes: [
      "County-specific procedures vary significantly",
      "Some counties require hearing"
    ]
  },
  {
    stateCode: "AL",
    stateName: "Alabama",
    taxDeedDeadline: "Varies (1-3 years)",
    foreclosureDeadline: "Varies (60 days - 1 year)",
    claimFormRequired: true,
    courtApprovalRequired: true,
    typicalProcessingTime: "60-90 days",
    statuteOfLimitations: "Alabama Code Title 6",
    maxClaimAmount: "No limit",
    specialNotes: [
      "Complex redemption rights",
      "Some counties require publication of notice"
    ]
  },
  {
    stateCode: "NC",
    stateName: "North Carolina",
    taxDeedDeadline: "2 years from sale date",
    foreclosureDeadline: "Varies (30-180 days)",
    claimFormRequired: true,
    courtApprovalRequired: true,
    typicalProcessingTime: "60-90 days",
    statuteOfLimitations: "North Carolina General Statutes Chapter 105",
    maxClaimAmount: "No limit",
    specialNotes: [
      "Commissioner handles excess funds",
      "Notice requirements are strict"
    ]
  },
  {
    stateCode: "TN",
    stateName: "Tennessee",
    taxDeedDeadline: "Varies (1-2 years)",
    foreclosureDeadline: "Varies (30-180 days)",
    claimFormRequired: true,
    courtApprovalRequired: true,
    typicalProcessingTime: "60-90 days",
    statuteOfLimitations: "Tennessee Code Title 66",
    maxClaimAmount: "No limit",
    specialNotes: [
      "County clerk oversees distribution",
      "Trustee sales generate surplus"
    ]
  },
  {
    stateCode: "CA",
    stateName: "California",
    taxDeedDeadline: "Varies by county (1-3 years)",
    foreclosureDeadline: "Varies (90 days - 1 year)",
    claimFormRequired: true,
    courtApprovalRequired: false,
    typicalProcessingTime: "90-120 days",
    statuteOfLimitations: "California Code of Civil Procedure",
    maxClaimAmount: "No limit (high value in coastal areas)",
    specialNotes: [
      "Complex county-specific procedures",
      "High property values in coastal counties",
      "Longer processing times"
    ]
  },
  {
    stateCode: "CO",
    stateName: "Colorado",
    taxDeedDeadline: "Varies (1-2 years)",
    foreclosureDeadline: "Varies (60-180 days)",
    claimFormRequired: true,
    courtApprovalRequired: true,
    typicalProcessingTime: "60-90 days",
    statuteOfLimitations: "Colorado Revised Statutes",
    maxClaimAmount: "No limit",
    specialNotes: [
      "Public trustee handles disbursement",
      "Denver metro area has highest volume"
    ]
  }
]

/**
 * Get state law data by state code
 */
export function getStateLaw(stateCode: string): StateLaw | undefined {
  return STATE_LAW_COMPARISONS.find(state => state.stateCode === stateCode)
}

/**
 * Compare two states' surplus recovery laws
 */
export function compareStates(stateCode1: string, stateCode2: string) {
  const state1 = getStateLaw(stateCode1)
  const state2 = getStateLaw(stateCode2)

  if (!state1 || !state2) {
    return null
  }

  return {
    taxDeedDeadlineComparison: {
      [state1.stateCode]: state1.taxDeedDeadline,
      [state2.stateCode]: state2.taxDeedDeadline,
      faster: state1.taxDeedDeadline.length < state2.taxDeedDeadline.length ? state1.stateName : state2.stateName
    },
    processingTimeComparison: {
      [state1.stateCode]: state1.typicalProcessingTime,
      [state2.stateCode]: state2.typicalProcessingTime,
    },
    courtApproval: {
      [state1.stateCode]: state1.courtApprovalRequired ? "Required" : "Not Required",
      [state2.stateCode]: state2.courtApprovalRequired ? "Required" : "Not Required",
    }
  }
}

/**
 * Get states with the fastest processing times
 */
export function getFastestProcessingStates(limit: number = 5): StateLaw[] {
  return [...STATE_LAW_COMPARISONS]
    .sort((a, b) => {
      const daysA = parseInt(a.typicalProcessingTime) || 90
      const daysB = parseInt(b.typicalProcessingTime) || 90
      return daysA - daysB
    })
    .slice(0, limit)
}

/**
 * Get states with the longest claim periods
 */
export function getLongestDeadlineStates(limit: number = 5): StateLaw[] {
  return [...STATE_LAW_COMPARISONS]
    .filter(state => state.taxDeedDeadline.includes("3") || state.taxDeedDeadline.includes("2"))
    .slice(0, limit)
}

/**
 * Get deadline urgency by state (for determining priority)
 */
export function getDeadlineUrgency(stateCode: string): "high" | "medium" | "low" {
  const state = getStateLaw(stateCode)
  if (!state) return "medium"

  if (state.taxDeedDeadline.includes("1")) return "high"
  if (state.taxDeedDeadline.includes("2")) return "medium"
  return "low"
}
