import { ImageResponse } from 'next/og'

// Feature #15: Apple touch icon generation
// Apple requires a 180x180px icon for iOS devices

export const size = {
  width: 180,
  height: 180,
}

export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 120,
          background: '#001A33',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#F8FF00',
          fontWeight: 'bold',
          borderRadius: 40,
        }}
      >
        RV
      </div>
    ),
    {
      ...size,
    }
  )
}
