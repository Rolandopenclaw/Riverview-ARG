# County Research Template & Guide

## Overview

This document provides a comprehensive template and guide for researching counties across all 12 target states for the Riverview Assets Recovery multi-state expansion project.

## Target States (Priority Order)

1. **Florida** (template state - already complete)
2. Texas
3. Georgia
4. California
5. North Carolina
6. Louisiana (NEW)
7. Virginia (NEW)
8. South Carolina (NEW)
9. Ohio (NEW)
10. Tennessee
11. Alabama
12. Colorado

**Each state needs 15 counties researched.**

---

# Part 1: Complete Data Template (JSON Format)

This JSON template captures every field found in the Florida county pages. Use this structure for researching ANY county in ANY state.

```json
{
  "countyInfo": {
    "name": "County Name",
    "state": "State Abbreviation",
    "seat": "County Seat City",
    "population": "Population with formatting (e.g., '1.5M', '725,000')",
    "clerk": "Full Name of County Clerk",
    "courthouse": "Street Address, City, State ZIP",
    "phone": "(XXX) XXX-XXXX",
    "website": "clerk.website.com",
    "establishedYear": "YYYY",
    "area": "X,XXX sq miles",
    "majorCities": ["City 1", "City 2", "City 3", "City 4", "City 5"],
    "neighboringCounties": ["County 1", "County 2", "County 3", "County 4"]
  },

  "deadlines": {
    "taxDeed": "Specific deadline for tax deed surplus claims",
    "foreclosure": "Specific deadline for foreclosure surplus claims",
    "sheriffSale": "Specific deadline for sheriff's sale claims",
    "generalRule": "General guidance on claiming deadlines"
  },

  "faqs": [
    {
      "question": "How long do I have to claim surplus funds in [County Name]?",
      "answer": "Detailed answer specific to county and state laws..."
    },
    {
      "question": "Where is the [County Name] Courthouse located?",
      "answer": "Address, phone, office hours, and additional location details..."
    },
    {
      "question": "What makes [County Name] surplus recovery unique?",
      "answer": "County-specific market dynamics, economic factors, and unique characteristics..."
    },
    {
      "question": "How much are surplus funds typically worth in [County Name]?",
      "answer": "Typical surplus ranges, property value factors, and market conditions..."
    },
    {
      "question": "Can I claim surplus funds if I live outside [County Name] or outside the state?",
      "answer": "Information about out-of-state and international claims..."
    },
    {
      "question": "What types of properties generate surplus in [County Name]?",
      "answer": "Property types specific to county (residential, commercial, agricultural, etc.)..."
    }
  ],

  "processSteps": [
    {
      "step": 1,
      "title": "Property Research",
      "description": "County-specific description of research process..."
    },
    {
      "step": 2,
      "title": "Documentation Preparation",
      "description": "County-specific documentation requirements..."
    },
    {
      "step": 3,
      "title": "[County Seat] Filing",
      "description": "County seat courthouse filing process..."
    },
    {
      "step": 4,
      "title": "Fund Recovery",
      "description": "Fund recovery process specific to county..."
    }
  ],

  "marketInsights": {
    "majorEconomicDrivers": [
      {
        "name": "Economic Driver/Landmark Name",
        "description": "Detailed description of how this affects property values and surplus opportunities..."
      }
    ],
    "legalRequirements": [
      {
        "name": "State Statute or Legal Requirement",
        "description": "How this law affects surplus recovery in this county..."
      }
    ]
  },

  "marketStatistics": [
    {
      "value": "$XXXK",
      "label": "Median Home Value",
      "context": "Additional context or trend information"
    },
    {
      "value": "X.XM",
      "label": "County Population",
      "context": "Ranking or growth information"
    },
    {
      "value": "$XXK - $XXXK",
      "label": "Typical Surplus Range",
      "context": "Property types affecting this range"
    },
    {
      "value": "XX%",
      "label": "Market-specific Statistic",
      "context": "Relevance to surplus recovery"
    }
  ],

  "communities": [
    {
      "name": "City/Community Name",
      "description": "Brief description of the community and its characteristics...",
      "propertyValueRange": "$XXXK - $XXXK",
      "surplusPotential": "$XXK - $XXXK",
      "characteristics": [
        "Characteristic 1",
        "Characteristic 2",
        "Characteristic 3"
      ]
    }
  ],

  "seoMetadata": {
    "title": "Recover Surplus Funds in [County Name], [State] - Expert Recovery Services",
    "description": "Professional surplus funds recovery in [County Name], [State]. Expert assistance with tax deed sales, foreclosure surplus, and county-specific procedures. Free consultation available.",
    "path": "/counties/[county-slug]",
    "keywords": [
      "[County Name] surplus funds",
      "[County Seat] surplus recovery",
      "[County Name] tax deed surplus",
      "foreclosure surplus [County Name]",
      "surplus funds recovery [County Seat] [State]",
      "[County Name] courthouse surplus"
    ]
  }
}
```

---

# Part 2: Step-by-Step Research Guide

## Phase 1: Basic County Information

### 1.1 County Identity & Demographics
**Research Needed:**
- County name and state
- County seat (city where courthouse is located)
- Population (use most recent census data)
- Year established
- Total area in square miles

**Sources:**
- U.S. Census Bureau: https://www.census.gov
- County official websites
- Wikipedia (for basic info, verify with official sources)
- State government websites

### 1.2 County Clerk & Courthouse Information
**Research Needed:**
- County Clerk's full name
- Courthouse physical address
- Clerk's office phone number
- County clerk website URL
- Office hours (typically M-F 8-5, but verify)

**Sources:**
- County Clerk's official website
- County government directory
- State court directory
- Call county clerk office directly to verify

### 1.3 Major Cities & Communities
**Research Needed:**
- 5-8 major cities/communities in the county
- Population of each (if available)
- Unique characteristics of each
- Property value ranges for each

**Sources:**
- U.S. Census Bureau city data
- County Chamber of Commerce
- Local real estate reports
- City official websites

### 1.4 Neighboring Counties
**Research Needed:**
- All counties that border this county
- Important for internal linking strategy

**Sources:**
- State maps
- County boundary maps
- Wikipedia county pages

---

## Phase 2: State Laws & Deadlines

### 2.1 Surplus Fund Laws
**Research Needed:**
- State statute governing surplus funds (e.g., Florida Statute 197.582)
- Tax deed sale surplus deadline
- Foreclosure surplus deadline
- Sheriff's sale deadline (if applicable)
- Any county-specific procedures or exceptions

**Sources:**
- State legislature website (search for "surplus funds statute")
- County clerk website (look for "surplus funds" or "excess funds")
- State bar association resources
- Legal aid organizations
- **IMPORTANT:** Call county clerk office to verify procedures

### 2.2 Claim Process Requirements
**Research Needed:**
- Required documentation
- Filing procedures
- Processing timeframes
- Any special requirements for out-of-state claimants
- Fees (if any)

**Sources:**
- County clerk website
- State judicial branch website
- Direct consultation with county clerk office

---

## Phase 3: Market Analysis

### 3.1 Economic Drivers & Landmarks
**Research Needed:**
- Major employers
- Universities/colleges
- Military bases
- Ports/airports
- Tourism destinations
- Industrial/commercial hubs
- Agricultural centers
- Technology/business parks

**For each driver, identify:**
- Name of driver/landmark
- Economic impact (jobs, revenue)
- How it affects property values
- Potential for surplus fund generation

**Sources:**
- County Economic Development Council
- Chamber of Commerce
- Major employer websites
- Airport/port authorities
- University websites
- Tourism bureaus

### 3.2 Market Statistics
**Research Needed:**
- Median home value
- Population trends (growing/declining)
- Property value appreciation rate
- Major industries/employment sectors
- Any unique market characteristics (e.g., international buyers, vacation homes)

**Sources:**
- Zillow Research
- Redfin Data Center
- County assessor's office
- U.S. Census Bureau
- Local real estate boards

### 3.3 Community-Level Analysis
**For 6-8 major communities, research:**
- Property value ranges
- Typical surplus potential
- Unique characteristics (e.g., waterfront, historic, master-planned)
- Property types (residential, commercial, mixed-use)
- Growth patterns

**Sources:**
- Local real estate listings (Zillow, Redfin)
- City websites
- Chamber of Commerce
- Local newspapers

---

## Phase 4: Unique County Characteristics

### 4.1 What Makes This County Unique?
**Consider:**
- Geographic features (coastline, mountains, rivers, lakes)
- Economic base (agriculture, technology, tourism, military)
- Demographic trends (international buyers, retirees, young professionals)
- Historical significance
- Cultural attractions

### 4.2 Legal & procedural Nuances
**Research:**
- Any unique filing requirements
- Special handling for high-value properties
- International owner considerations
- Commercial property procedures
- Agricultural property considerations

---

## Phase 5: FAQ Development

### Standard FAQ Questions (customize for each county):

1. **Deadline Question:** How long do I have to claim surplus funds in [County Name]?
2. **Location Question:** Where is the [County Name] Courthouse located?
3. **Uniqueness Question:** What makes [County Name] surplus recovery unique?
4. **Value Question:** How much are surplus funds typically worth in [County Name]?
5. **Out-of-State Question:** Can I claim surplus funds if I live outside [County Name]?
6. **Property Types Question:** What types of properties generate surplus in [County Name]?

**Tips for FAQ answers:**
- Be specific to the county and state
- Include actual deadlines from statutes
- Reference local economic conditions
- Mention unique market characteristics
- Keep answers detailed but readable

---

# Part 3: Source List & Verification

## Primary Sources (Trustworthy)

### Government Sources (Highest Trust)
1. **County Clerk Official Website**
   - Most authoritative source for procedures
   - Often has surplus funds section
   - Phone: (XXX) XXX-XXXX

2. **State Legislature Website**
   - Search for state statutes
   - Look for "surplus funds" or "excess funds"
   - Verify statute numbers and deadlines

3. **U.S. Census Bureau**
   - census.gov
   - Population, demographic data
   - Updated every 10 years, estimates annually

4. **County Assessor's Office**
   - Property values
   - Tax information
   - Property records

5. **State Judicial Branch**
   - Court procedures
   - Legal forms
   - Filing requirements

## Secondary Sources (Use with Verification)

1. **Wikipedia**
   - Good for quick overview
   - Always verify with official sources
   - Check citations

2. **Chamber of Commerce**
   - Economic data
   - Business information
   - Community characteristics

3. **Real Estate Websites**
   - Zillow, Redfin for property values
   - Market trends
   - Community information

4. **Local Newspapers**
   - Economic development news
   - Major employers
   - Market trends

## Sources to Avoid

1. **Private companies selling surplus recovery services**
   - May have outdated or incorrect information
   - Could be biased

2. **Blogs or personal websites**
   - Unless from verified legal professionals

3. **Social media**
   - Unverified information

---

# Part 4: Quality Checklist

## Data Accuracy Checklist

- [ ] **County Clerk Name:** Verified with official county website
- [ ] **Courthouse Address:** Verified with county clerk office
- [ ] **Phone Number:** Called to verify (direct line preferred)
- [ ] **Deadlines:** Cross-referenced with state statute AND county clerk
- [ ] **Population:** From U.S. Census or official county data
- [ ] **Major Cities:** Verified with Census or county sources
- [ ] **Neighboring Counties:** Verified with state map
- [ ] **Property Values:** Cross-referenced with 2+ sources
- [ ] **Economic Drivers:** Verified with official sources (employer websites, etc.)
- [ ] **FAQ Answers:** Legally accurate and county-specific

## SEO Optimization Checklist

- [ ] **Title includes:** County name, state, "surplus funds"
- [ ] **Description includes:** County name, state, key services
- [ ] **Keywords include:** County variations, major cities
- [ ] **Content includes:** Local landmarks, economic drivers
- [ ] **Internal linking:** Neighboring counties mentioned

## LLM Optimization Checklist

- [ ] **Structured data:** JSON-LD format ready
- [ ] **Clear hierarchy:** Information organized logically
- [ ] **Semantic keywords:** Natural language phrases
- [ ] **FAQ schema:** Question-answer format
- [ ] **Local context:** Geographic and economic references

---

# Part 5: Florida Pattern Analysis

## What Makes Florida Pages Successful

### 1. Consistent Structure
Every Florida county page follows the exact same structure:
- Hero with county-specific messaging
- Quick facts section
- County-specific market insights
- Courthouse information
- Critical deadline warnings
- Community breakdowns
- FAQ section
- Service links
- Final CTA

### 2. Local Market Differentiation
Florida pages highlight what makes EACH county unique:
- **Miami-Dade:** International luxury, waterfront, high-value
- **Broward:** Coastal luxury, commercial marine
- **Palm Beach:** Ultra-affluent, international buyers
- **Hillsborough:** Metropolitan, Tampa Bay growth
- **Polk:** Agricultural conversion, I-4 corridor

### 3. Economic Driver Focus
Each county identifies 3-4 major economic drivers:
- Specific landmarks (ports, airports, universities)
- Economic impact statistics
- Connection to surplus fund opportunities

### 4. Community-Level Detail
6 communities per county with:
- Property value ranges
- Surplus potential estimates
- Unique characteristics
- Growth patterns

### 5. Legal Specificity
- Exact statute references
- County-specific procedures
- Courthouse-specific filing instructions
- Office hours and contact info

### 6. SEO Strategy
- County name in title, URL, H1, first paragraph
- Major cities in keywords
- Neighboring counties mentioned
- Local landmarks referenced
- Long-tail keyword phrases

### 7. User Value
- Actionable deadline information
- Clear contact details
- Specific process steps
- Realistic surplus expectations
- Local market context

---

# Part 6: State-Specific Considerations

## What Varies by State

### 1. Legal Framework
- **Statute numbers:** Different states have different citation formats
- **Deadline structures:** Some states have uniform deadlines, others vary by county
- **Claim procedures:** Each state has unique filing requirements
- **Documentation:** Required documents vary significantly

### 2. County Structure
- **County names/sizes:** Texas has 254 counties, California has 58
- **County clerk roles:** Some states have "Clerk of Court," others "County Clerk"
- **Courthouse locations:** Some states have multiple courthouses per county

### 3. Market Characteristics
- **Property values:** Varies widely by state and region
- **Economic drivers:** Oil in Texas, agriculture in California, tourism in Florida
- **Growth patterns:** Sun Belt vs. Rust Belt
- **International investment:** Florida/California vs. Midwest

### 4. Demographic Factors
- **Population density:** Urban vs. rural states
- **Migration patterns:** Domestic vs. international migration
- **Age demographics:** Retirement destinations vs. family-friendly states

### 5. Climate & Geography
- **Coastal access:** Affects property values (hurricane risk vs. premium waterfront)
- **Natural resources:** Mining, agriculture, energy
- **Terrain:** Mountainous vs. flat (affects development patterns)

---

# Part 7: Research Workflow

## Recommended Research Order per County

1. **Start with official sources** (30 minutes)
   - County clerk website
   - State statutes
   - Census data

2. **Verify deadlines** (15 minutes)
   - State statute
   - County clerk office (call if unclear)
   - Legal resources

3. **Gather market data** (45 minutes)
   - Economic development sources
   - Real estate websites
   - Chamber of commerce

4. **Analyze communities** (60 minutes)
   - 6-8 major communities
   - Property value research
   - Unique characteristics

5. **Draft FAQs** (30 minutes)
   - Customize standard questions
   - Ensure legal accuracy
   - Add local context

6. **Quality check** (15 minutes)
   - Verify all data points
   - Check SEO optimization
   - Ensure consistency

**Total time per county: ~3 hours**

---

# Part 8: Common Pitfalls to Avoid

1. **Using outdated information**
   - Always check date of sources
   - County clerks change regularly
   - Statutes are amended

2. **Assuming uniform procedures**
   - Counties within same state may have different procedures
   - Always verify with county clerk

3. **Generic content**
   - Avoid copying/pasting between counties
   - Each county must have unique content
   - Highlight local characteristics

4. **Inaccurate property values**
   - Use current data (post-2020)
   - Account for regional differences
   - Distinguish by property type

5. **Missing neighboring counties**
   - Important for internal linking
   - Affects SEO strategy
   - Users search adjacent areas

6. **Overlooking economic drivers**
   - These provide valuable context
   - Explain surplus potential
   - Differentiate counties

7. **Vague deadlines**
   - Use specific statutory language
   - Include exact timeframes
   - Note any county variations

---

# Part 9: Template Customization Examples

## Example: Miami-Dade County (Luxury/International)
```json
{
  "marketInsights": {
    "majorEconomicDrivers": [
      {
        "name": "Miami International Airport",
        "description": "Gateway to Latin America with 40M+ annual passengers, supporting luxury commercial and residential properties with international ownership."
      },
      {
        "name": "Port of Miami",
        "description": "Cruise capital of the world driving waterfront commercial and hospitality property values."
      }
    ],
    "legalRequirements": [
      {
        "name": "Florida Statute 197.582",
        "description": "Miami-Dade handles highest-value surplus cases in Florida, requiring specialized procedures for international owners and luxury properties."
      }
    ]
  }
}
```

## Example: Polk County (Agricultural/Growth)
```json
{
  "marketInsights": {
    "majorEconomicDrivers": [
      {
        "name": "I-4 Logistics Corridor",
        "description": "Major interstate connecting Tampa and Orlando, making Polk County a premier logistics and distribution hub."
      },
      {
        "name": "Florida Citrus Industry",
        "description": "Heart of Florida's citrus industry with extensive agricultural operations creating unique surplus opportunities."
      }
    ]
  }
}
```

---

# Part 10: Next Steps

## For Researchers

1. **Use this template** for every county researched
2. **Verify all data** with official sources
3. **Document sources** for future reference
4. **Focus on uniqueness** of each county
5. **Think like a user** - what would they want to know?

## For Content Creators

1. **Follow the structure** exactly
2. **Customize every section** for the county
3. **Include local context** throughout
4. **Optimize for SEO** naturally
5. **Make it actionable** for visitors

## For Quality Assurance

1. **Check every fact** against original sources
2. **Verify deadlines** are current
3. **Ensure consistency** across counties
4. **Test internal links** to neighboring counties
5. **Validate schema markup** for SEO

---

## Contact Information

For questions about this template or research process, contact the project lead.

**Template Version:** 1.0
**Last Updated:** February 2026
**Project:** Riverview Assets Recovery Multi-State Expansion
