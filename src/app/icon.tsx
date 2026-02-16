import { ImageResponse } from 'next/og'

// Feature #15: Next.js icon generation for app icons
// This generates app icons dynamically using the ImageResponse API

export const size = {
  width: 32,
  height: 32,
}

export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 24,
          background: '#001A33',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#F8FF00',
          fontWeight: 'bold',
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
