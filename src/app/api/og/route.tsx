import { ImageResponse } from 'next/og'
import { NextRequest } from 'next/server'

export const runtime = 'edge'

export async function GET(request: NextRequest) {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#001A33',
          backgroundImage: 'linear-gradient(135deg, #001A33 0%, #003366 100%)',
          fontSize: 60,
          fontWeight: 700,
          color: '#FFFFFF',
        }}
      >
        {/* Logo/Badge */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '20px',
            marginBottom: '40px',
          }}
        >
          <div
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              backgroundColor: '#F8FF00',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '40px',
              color: '#001A33',
              fontWeight: 'bold',
            }}
          >
            RV
          </div>
        </div>

        {/* Main Title */}
        <div
          style={{
            fontSize: '72px',
            fontWeight: '800',
            textAlign: 'center',
            color: '#FFFFFF',
            marginBottom: '20px',
            letterSpacing: '-2px',
          }}
        >
          Riverview Assets
          <br />
          Recovery
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: '32px',
            fontWeight: '500',
            color: '#F8FF00',
            textAlign: 'center',
            marginBottom: '40px',
          }}
        >
          Recover Your Surplus Funds
        </div>

        {/* CTA */}
        <div
          style={{
            fontSize: '24px',
            color: '#FFFFFF',
            opacity: 0.9,
            textAlign: 'center',
          }}
        >
          Professional Surplus Funds Recovery Services
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  )
}
