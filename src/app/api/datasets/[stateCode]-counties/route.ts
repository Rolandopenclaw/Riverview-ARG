import { NextRequest, NextResponse } from 'next/server'
import { getCountiesByState } from '@/lib/counties-db'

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

export async function GET(
  request: NextRequest,
  { params }: { params: { stateCode: string } }
) {
  try {
    const { stateCode } = params

    // Validate state code
    const validStateCodes = ['fl', 'tx', 'ga', 'al', 'nc', 'sc', 'tn', 'la', 'va', 'oh', 'ca', 'co']
    if (!validStateCodes.includes(stateCode.toLowerCase())) {
      return NextResponse.json(
        { error: 'Invalid state code', message: `State code '${stateCode}' is not supported` },
        { status: 400 }
      )
    }

    // Fetch counties from database
    const counties = await getCountiesByState(stateCode.toUpperCase())

    if (!counties || counties.length === 0) {
      return NextResponse.json(
        { error: 'No counties found', message: `No counties found for state code '${stateCode}'` },
        { status: 404 }
      )
    }

    // Transform to dataset format
    const dataset: CountyDatasetItem[] = counties.map(county => ({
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

    // Return JSON dataset
    return NextResponse.json(
      {
        metadata: {
          state: stateCode.toUpperCase(),
          stateName: counties[0]?.state || 'Unknown',
          countyCount: dataset.length,
          generatedAt: new Date().toISOString(),
          description: `County-level surplus funds recovery data for ${counties[0]?.state || stateCode.toUpperCase()}`,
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
            'deadlines.taxDeedSurplus',
            'deadlines.foreclosureSurplus',
            'deadlines.claimWindow',
            'coordinates.lat',
            'coordinates.lng',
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
    console.error('Error generating county dataset:', error)
    return NextResponse.json(
      {
        error: 'Internal server error',
        message: 'Failed to generate county dataset',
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
