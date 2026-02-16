/**
 * City Data for Location-Specific Landing Pages
 *
 * Target cities for SEO-optimized landing pages in each state
 */

export interface CityData {
  name: string
  slug: string
  stateCode: string
  stateName: string
  population: number
  description: string
  counties: string[]
  keywords: string[]
  metaDescription: string
}

/**
 * Target cities by state with SEO-optimized content
 */
export const CITIES_BY_STATE: Record<string, CityData[]> = {
  fl: [
    {
      name: 'Miami',
      slug: 'miami',
      stateCode: 'FL',
      stateName: 'Florida',
      population: 467963,
      description: 'Miami surplus funds recovery services. We help Miami-Dade County residents recover excess funds from tax deed sales and foreclosures.',
      counties: ['Miami-Dade County'],
      keywords: [
        'surplus funds Miami',
        'tax deed surplus Miami-Dade',
        'foreclosure surplus Miami',
        'overage funds Miami',
        'Miami surplus recovery',
      ],
      metaDescription: 'Recover surplus funds in Miami, Florida. No upfront fees. We help Miami-Dade County residents claim excess funds from tax deed sales and foreclosures. Free consultation.',
    },
    {
      name: 'Tampa',
      slug: 'tampa',
      stateCode: 'FL',
      stateName: 'Florida',
      population: 384959,
      description: 'Tampa surplus funds recovery services. Serving Hillsborough County residents with professional surplus funds recovery assistance.',
      counties: ['Hillsborough County'],
      keywords: [
        'surplus funds Tampa',
        'tax deed surplus Hillsborough County',
        'foreclosure surplus Tampa',
        'overage funds Tampa',
        'Tampa surplus recovery',
      ],
      metaDescription: 'Recover surplus funds in Tampa, Florida. No upfront fees. We help Hillsborough County residents claim excess funds from tax deed sales and foreclosures. Free consultation.',
    },
    {
      name: 'Orlando',
      slug: 'orlando',
      stateCode: 'FL',
      stateName: 'Florida',
      population: 307573,
      description: 'Orlando surplus funds recovery services. Assisting Orange County residents with recovering surplus funds from property sales.',
      counties: ['Orange County'],
      keywords: [
        'surplus funds Orlando',
        'tax deed surplus Orange County',
        'foreclosure surplus Orlando',
        'overage funds Orlando',
        'Orlando surplus recovery',
      ],
      metaDescription: 'Recover surplus funds in Orlando, Florida. No upfront fees. We help Orange County residents claim excess funds from tax deed sales and foreclosures. Free consultation.',
    },
    {
      name: 'Jacksonville',
      slug: 'jacksonville',
      stateCode: 'FL',
      stateName: 'Florida',
      population: 836507,
      description: 'Jacksonville surplus funds recovery services. Serving Duval County residents with comprehensive surplus funds recovery assistance.',
      counties: ['Duval County'],
      keywords: [
        'surplus funds Jacksonville',
        'tax deed surplus Duval County',
        'foreclosure surplus Jacksonville',
        'overage funds Jacksonville',
        'Jacksonville surplus recovery',
      ],
      metaDescription: 'Recover surplus funds in Jacksonville, Florida. No upfront fees. We help Duval County residents claim excess funds from tax deed sales and foreclosures. Free consultation.',
    },
    {
      name: 'Fort Lauderdale',
      slug: 'fort-lauderdale',
      stateCode: 'FL',
      stateName: 'Florida',
      population: 182760,
      description: 'Fort Lauderdale surplus funds recovery services. Helping Broward County residents recover surplus funds from property auctions.',
      counties: ['Broward County'],
      keywords: [
        'surplus funds Fort Lauderdale',
        'tax deed surplus Broward County',
        'foreclosure surplus Fort Lauderdale',
        'overage funds Fort Lauderdale',
        'Fort Lauderdale surplus recovery',
      ],
      metaDescription: 'Recover surplus funds in Fort Lauderdale, Florida. No upfront fees. We help Broward County residents claim excess funds from tax deed sales and foreclosures. Free consultation.',
    },
  ],
  tx: [
    {
      name: 'Houston',
      slug: 'houston',
      stateCode: 'TX',
      stateName: 'Texas',
      population: 2304580,
      description: 'Houston surplus funds recovery services. Serving Harris County residents with professional surplus funds recovery assistance.',
      counties: ['Harris County'],
      keywords: [
        'surplus funds Houston',
        'tax deed surplus Harris County',
        'foreclosure surplus Houston',
        'overage funds Houston',
        'Houston surplus recovery',
      ],
      metaDescription: 'Recover surplus funds in Houston, Texas. No upfront fees. We help Harris County residents claim excess funds from property sales. Free consultation.',
    },
    {
      name: 'Dallas',
      slug: 'dallas',
      stateCode: 'TX',
      stateName: 'Texas',
      population: 1304379,
      description: 'Dallas surplus funds recovery services. Assisting Dallas County residents with recovering surplus funds from tax deed sales.',
      counties: ['Dallas County'],
      keywords: [
        'surplus funds Dallas',
        'tax deed surplus Dallas County',
        'foreclosure surplus Dallas',
        'overage funds Dallas',
        'Dallas surplus recovery',
      ],
      metaDescription: 'Recover surplus funds in Dallas, Texas. No upfront fees. We help Dallas County residents claim excess funds from property sales. Free consultation.',
    },
    {
      name: 'San Antonio',
      slug: 'san-antonio',
      stateCode: 'TX',
      stateName: 'Texas',
      population: 1472909,
      description: 'San Antonio surplus funds recovery services. Serving Bexar County residents with comprehensive surplus funds recovery.',
      counties: ['Bexar County'],
      keywords: [
        'surplus funds San Antonio',
        'tax deed surplus Bexar County',
        'foreclosure surplus San Antonio',
        'overage funds San Antonio',
        'San Antonio surplus recovery',
      ],
      metaDescription: 'Recover surplus funds in San Antonio, Texas. No upfront fees. We help Bexar County residents claim excess funds from property sales. Free consultation.',
    },
    {
      name: 'Austin',
      slug: 'austin',
      stateCode: 'TX',
      stateName: 'Texas',
      population: 961855,
      description: 'Austin surplus funds recovery services. Helping Travis County residents recover surplus funds from property auctions.',
      counties: ['Travis County'],
      keywords: [
        'surplus funds Austin',
        'tax deed surplus Travis County',
        'foreclosure surplus Austin',
        'overage funds Austin',
        'Austin surplus recovery',
      ],
      metaDescription: 'Recover surplus funds in Austin, Texas. No upfront fees. We help Travis County residents claim excess funds from property sales. Free consultation.',
    },
    {
      name: 'Fort Worth',
      slug: 'fort-worth',
      stateCode: 'TX',
      stateName: 'Texas',
      population: 918915,
      description: 'Fort Worth surplus funds recovery services. Serving Tarrant County residents with professional surplus recovery assistance.',
      counties: ['Tarrant County'],
      keywords: [
        'surplus funds Fort Worth',
        'tax deed surplus Tarrant County',
        'foreclosure surplus Fort Worth',
        'overage funds Fort Worth',
        'Fort Worth surplus recovery',
      ],
      metaDescription: 'Recover surplus funds in Fort Worth, Texas. No upfront fees. We help Tarrant County residents claim excess funds from property sales. Free consultation.',
    },
  ],
  ga: [
    {
      name: 'Atlanta',
      slug: 'atlanta',
      stateCode: 'GA',
      stateName: 'Georgia',
      population: 498715,
      description: 'Atlanta surplus funds recovery services. Serving Fulton County residents with comprehensive surplus funds recovery assistance.',
      counties: ['Fulton County'],
      keywords: [
        'surplus funds Atlanta',
        'tax deed surplus Fulton County',
        'foreclosure surplus Atlanta',
        'overage funds Atlanta',
        'Atlanta surplus recovery',
      ],
      metaDescription: 'Recover surplus funds in Atlanta, Georgia. No upfront fees. We help Fulton County residents claim excess funds from property sales. Free consultation.',
    },
  ],
  al: [
    {
      name: 'Birmingham',
      slug: 'birmingham',
      stateCode: 'AL',
      stateName: 'Alabama',
      population: 200733,
      description: 'Birmingham surplus funds recovery services. Serving Jefferson County residents with professional surplus recovery assistance.',
      counties: ['Jefferson County'],
      keywords: [
        'surplus funds Birmingham',
        'tax deed surplus Jefferson County',
        'foreclosure surplus Birmingham',
        'overage funds Birmingham',
        'Birmingham surplus recovery',
      ],
      metaDescription: 'Recover surplus funds in Birmingham, Alabama. No upfront fees. We help Jefferson County residents claim excess funds from property sales. Free consultation.',
    },
  ],
  nc: [
    {
      name: 'Charlotte',
      slug: 'charlotte',
      stateCode: 'NC',
      stateName: 'North Carolina',
      population: 874579,
      description: 'Charlotte surplus funds recovery services. Serving Mecklenburg County residents with comprehensive surplus funds recovery.',
      counties: ['Mecklenburg County'],
      keywords: [
        'surplus funds Charlotte',
        'tax deed surplus Mecklenburg County',
        'foreclosure surplus Charlotte',
        'overage funds Charlotte',
        'Charlotte surplus recovery',
      ],
      metaDescription: 'Recover surplus funds in Charlotte, North Carolina. No upfront fees. We help Mecklenburg County residents claim excess funds from property sales. Free consultation.',
    },
  ],
  sc: [
    {
      name: 'Charleston',
      slug: 'charleston',
      stateCode: 'SC',
      stateName: 'South Carolina',
      population: 150227,
      description: 'Charleston surplus funds recovery services. Serving Charleston County residents with professional surplus recovery assistance.',
      counties: ['Charleston County'],
      keywords: [
        'surplus funds Charleston',
        'tax deed surplus Charleston County',
        'foreclosure surplus Charleston',
        'overage funds Charleston',
        'Charleston surplus recovery',
      ],
      metaDescription: 'Recover surplus funds in Charleston, South Carolina. No upfront fees. We help Charleston County residents claim excess funds from property sales. Free consultation.',
    },
  ],
  tn: [
    {
      name: 'Nashville',
      slug: 'nashville',
      stateCode: 'TN',
      stateName: 'Tennessee',
      population: 689447,
      description: 'Nashville surplus funds recovery services. Serving Davidson County residents with comprehensive surplus funds recovery assistance.',
      counties: ['Davidson County'],
      keywords: [
        'surplus funds Nashville',
        'tax deed surplus Davidson County',
        'foreclosure surplus Nashville',
        'overage funds Nashville',
        'Nashville surplus recovery',
      ],
      metaDescription: 'Recover surplus funds in Nashville, Tennessee. No upfront fees. We help Davidson County residents claim excess funds from property sales. Free consultation.',
    },
  ],
  la: [
    {
      name: 'New Orleans',
      slug: 'new-orleans',
      stateCode: 'LA',
      stateName: 'Louisiana',
      population: 383997,
      description: 'New Orleans surplus funds recovery services. Serving Orleans Parish residents with professional surplus recovery assistance.',
      counties: ['Orleans Parish'],
      keywords: [
        'surplus funds New Orleans',
        'tax deed surplus Orleans Parish',
        'foreclosure surplus New Orleans',
        'overage funds New Orleans',
        'New Orleans surplus recovery',
      ],
      metaDescription: 'Recover surplus funds in New Orleans, Louisiana. No upfront fees. We help Orleans Parish residents claim excess funds from property sales. Free consultation.',
    },
  ],
  va: [
    {
      name: 'Virginia Beach',
      slug: 'virginia-beach',
      stateCode: 'VA',
      stateName: 'Virginia',
      population: 459470,
      description: 'Virginia Beach surplus funds recovery services. Serving Virginia Beach city residents with comprehensive surplus funds recovery.',
      counties: ['Virginia Beach City'],
      keywords: [
        'surplus funds Virginia Beach',
        'tax deed surplus Virginia Beach',
        'foreclosure surplus Virginia Beach',
        'overage funds Virginia Beach',
        'Virginia Beach surplus recovery',
      ],
      metaDescription: 'Recover surplus funds in Virginia Beach, Virginia. No upfront fees. We help Virginia Beach residents claim excess funds from property sales. Free consultation.',
    },
  ],
  oh: [
    {
      name: 'Columbus',
      slug: 'columbus',
      stateCode: 'OH',
      stateName: 'Ohio',
      population: 905748,
      description: 'Columbus surplus funds recovery services. Serving Franklin County residents with professional surplus recovery assistance.',
      counties: ['Franklin County'],
      keywords: [
        'surplus funds Columbus',
        'tax deed surplus Franklin County',
        'foreclosure surplus Columbus',
        'overage funds Columbus',
        'Columbus surplus recovery',
      ],
      metaDescription: 'Recover surplus funds in Columbus, Ohio. No upfront fees. We help Franklin County residents claim excess funds from property sales. Free consultation.',
    },
  ],
  ca: [
    {
      name: 'Los Angeles',
      slug: 'los-angeles',
      stateCode: 'CA',
      stateName: 'California',
      population: 3898747,
      description: 'Los Angeles surplus funds recovery services. Serving Los Angeles County residents with comprehensive surplus funds recovery.',
      counties: ['Los Angeles County'],
      keywords: [
        'surplus funds Los Angeles',
        'tax deed surplus Los Angeles County',
        'foreclosure surplus Los Angeles',
        'overage funds Los Angeles',
        'Los Angeles surplus recovery',
      ],
      metaDescription: 'Recover surplus funds in Los Angeles, California. No upfront fees. We help Los Angeles County residents claim excess funds from property sales. Free consultation.',
    },
  ],
  co: [
    {
      name: 'Denver',
      slug: 'denver',
      stateCode: 'CO',
      stateName: 'Colorado',
      population: 715522,
      description: 'Denver surplus funds recovery services. Serving Denver County residents with professional surplus recovery assistance.',
      counties: ['Denver County'],
      keywords: [
        'surplus funds Denver',
        'tax deed surplus Denver County',
        'foreclosure surplus Denver',
        'overage funds Denver',
        'Denver surplus recovery',
      ],
      metaDescription: 'Recover surplus funds in Denver, Colorado. No upfront fees. We help Denver County residents claim excess funds from property sales. Free consultation.',
    },
  ],
}

/**
 * Get all cities as a flat array
 */
export function getAllCities(): CityData[] {
  return Object.values(CITIES_BY_STATE).flat()
}

/**
 * Get cities by state code
 */
export function getCitiesByState(stateCode: string): CityData[] {
  return CITIES_BY_STATE[stateCode.toLowerCase()] || []
}

/**
 * Get city by slug
 */
export function getCityBySlug(slug: string): CityData | undefined {
  return getAllCities().find(city => city.slug === slug)
}

/**
 * Get total city count
 */
export function getTotalCityCount(): number {
  return getAllCities().length
}
