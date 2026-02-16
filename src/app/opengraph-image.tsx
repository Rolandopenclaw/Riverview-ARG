import { ImageResponse } from 'next/og'

// Feature #13: Dynamic Open Graph image generation
// Generates custom OG images for each page with state/county-specific content

export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

export default async function OpenGraphImage({
  params,
}: {
  params?: { state?: string; county?: string }
}) {
  // Dynamic text based on route
  const isStatePage = params?.state
  const isCountyPage = params?.state && params?.county

  let title = 'Riverview Assets Recovery'
  let subtitle = 'Surplus Funds Recovery Services'
  let location = ''

  if (isCountyPage) {
    // Format: "Miami-Dade County, Florida"
    const stateName = params.state.charAt(0).toUpperCase() + params.state.slice(1)
    const countyName = params.county
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')
    title = `${countyName} County`
    subtitle = 'Surplus Funds Recovery'
    location = stateName
  } else if (isStatePage) {
    // Format: "Florida"
    title = params.state.charAt(0).toUpperCase() + params.state.slice(1)
    subtitle = 'Surplus Funds Recovery Services'
  }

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

        {/* Main Title */}
        <div
          style={{
            fontSize: isCountyPage ? 72 : 96,
            fontWeight: 800,
            textAlign: 'center',
            color: '#FFFFFF',
            marginBottom: 10,
            maxWidth: 1000,
            lineHeight: 1.2,
            textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
          }}
        >
          {title}
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: 42,
            fontWeight: 500,
            textAlign: 'center',
            color: '#F8FF00',
            marginBottom: 20,
          }}
        >
          {subtitle}
        </div>

        {/* Location (for county pages) */}
        {location && (
          <div
            style={{
              fontSize: 36,
              fontWeight: 400,
              textAlign: 'center',
              color: '#FFFFFF',
              marginTop: 10,
            }}
          >
            {location}
          </div>
        )}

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
