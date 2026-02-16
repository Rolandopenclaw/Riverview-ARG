import { NextResponse } from 'next/server'
import { getAllCounties } from '@/lib/counties-db'

interface CountyDatasetItem {
  name: string
  state: string
  stateCode: string
  slug: string
  population: number
  courthouse: {
    address: string
    city: string
    zip: string
    phone: string
    fax?: string
    email?: string
    website?: string
  }
  deadlines: {
    taxDeedSurplus: string
    foreclosureSurplus: string
    claimWindow: string
  }
  coordinates: {
    lat: number
    lng: number
  }
}

export async function GET() {
  try {
    // Fetch all counties from database
    const allCounties = await getAllCounties()

    if (!allCounties || allCounties.length === 0) {
      return NextResponse.json(
        { error: 'No counties found', message: 'No counties found in database' },
        { status: 404 }
      )
    }

    // Transform to dataset format
    const dataset: CountyDatasetItem[] = allCounties.map(county => ({
      name: county.name,
      state: county.state,
      stateCode: county.stateCode,
      slug: county.slug,
      population: county.population || 0,
      courthouse: {
        address: county.courthouse.address || '',
        city: county.courthouse.city || '',
        zip: county.courthouse.zip || '',
        phone: county.courthouse.phone || '',
        fax: county.courthouse.fax,
        email: county.courthouse.email,
        website: county.courthouse.website,
      },
      deadlines: {
        taxDeedSurplus: county.deadlines.taxDeedSurplus || 'Varies by county',
        foreclosureSurplus: county.deadlines.foreclosureSurplus || 'Varies by county',
        claimWindow: county.deadlines.claimWindow || 'Varies by county',
      },
      coordinates: {
        lat: county.geography.coordinates.lat || 0,
        lng: county.geography.coordinates.lng || 0,
      },
    }))

    // Group by state for metadata
    const stateGroups = dataset.reduce((acc, county) => {
      if (!acc[county.stateCode]) {
        acc[county.stateCode] = {
          stateName: county.state,
          countyCount: 0,
        }
      }
      acc[county.stateCode].countyCount++
      return acc
    }, {} as Record<string, { stateName: string; countyCount: number }>)

    // Calculate total population
    const totalPopulation = dataset.reduce((sum, county) => sum + county.population, 0)

    // Return JSON dataset
    return NextResponse.json(
      {
        metadata: {
          title: 'National County Surplus Funds Recovery Data',
          description: 'Comprehensive dataset of counties across 12 states including surplus funds recovery deadlines, courthouse information, and population data.',
          totalCounties: dataset.length,
          totalPopulation: totalPopulation,
          states: Object.keys(stateGroups).length,
          statesCovered: stateGroups,
          generatedAt: new Date().toISOString(),
          dataFields: [
            'name',
            'state',
            'stateCode',
            'slug',
            'population',
            'courthouse.address',
            'courthouse.city',
            'courthouse.zip',
            'courthouse.phone',
            'courthouse.fax',
            'courthouse.email',
            'courthouse.website',
            'deadlines.taxDeedSurplus',
            'deadlines.foreclosureSurplus',
            'deadlines.claimWindow',
            'coordinates.lat',
            'coordinates.lng',
          ],
          statesServed: [
            'Florida (FL)',
            'Texas (TX)',
            'Georgia (GA)',
            'Alabama (AL)',
            'North Carolina (NC)',
            'South Carolina (SC)',
            'Tennessee (TN)',
            'Louisiana (LA)',
            'Virginia (VA)',
            'Ohio (OH)',
            'California (CA)',
            'Colorado (CO)',
          ],
        },
        data: dataset,
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=43200', // Cache for 24 hours
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET',
          'Access-Control-Allow-Headers': 'Content-Type',
        },
      }
    )
  } catch (error) {
    console.error('Error generating national county dataset:', error)
    return NextResponse.json(
      {
        error: 'Internal server error',
        message: 'Failed to generate national county dataset',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}

// Enable CORS for preflight requests
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  })
}
