import { ImageResponse } from 'next/og'

// Feature #13: Dynamic OG image for county pages
// Generates custom OG images for each county page with state and county names

export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

export default async function CountyOpenGraphImage({
  params,
}: {
  params: { slug: string; countySlug: string }
}) {
  const stateSlug = params.slug
  const countySlug = params.countySlug

  const stateName = stateSlug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

  const countyName = countySlug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 128,
          background: 'linear-gradient(135deg, #001A33 0%, #003366 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#F8FF00',
          fontFamily: 'sans-serif',
          position: 'relative',
        }}
      >
        {/* Background pattern */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            opacity: 0.1,
            backgroundImage:
              'repeating-linear-gradient(45deg, #F8FF00 0, #F8FF00 1px, transparent 0, transparent 50%)',
            backgroundSize: '20px 20px',
          }}
        />

        {/* Logo/Brand */}
        <div
          style={{
            fontSize: 48,
            fontWeight: 'bold',
            color: '#F8FF00',
            marginBottom: 20,
            textTransform: 'uppercase',
            letterSpacing: 4,
          }}
        >
          RV
        </div>

        {/* County Name */}
        <div
          style={{
            fontSize: 72,
            fontWeight: 800,
            textAlign: 'center',
            color: '#FFFFFF',
            marginBottom: 10,
            maxWidth: 1000,
            lineHeight: 1.2,
            textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
          }}
        >
          {countyName} County
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: 42,
            fontWeight: 500,
            textAlign: 'center',
            color: '#F8FF00',
            marginBottom: 10,
          }}
        >
          Surplus Funds Recovery
        </div>

        {/* State Name */}
        <div
          style={{
            fontSize: 36,
            fontWeight: 400,
            textAlign: 'center',
            color: '#FFFFFF',
            marginTop: 10,
          }}
        >
          {stateName}
        </div>

        {/* Tagline */}
        <div
          style={{
            position: 'absolute',
            bottom: 60,
            fontSize: 32,
            fontWeight: 400,
            color: '#FFFFFF',
            opacity: 0.9,
          }}
        >
          Recovering What's Rightfully Yours
        </div>

        {/* Bottom accent bar */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 8,
            background: '#F8FF00',
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  )
}
