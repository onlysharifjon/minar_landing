import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Minar Academy — IT Education for Kids'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(135deg, #0d84ff 0%, #7c3aed 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'sans-serif',
          padding: '60px',
        }}
      >
        {/* Logo */}
        <div
          style={{
            width: 100,
            height: 100,
            background: 'rgba(255,255,255,0.2)',
            borderRadius: 24,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 64,
            fontWeight: 900,
            color: 'white',
            marginBottom: 32,
          }}
        >
          M
        </div>

        {/* Title */}
        <div
          style={{
            fontSize: 72,
            fontWeight: 900,
            color: 'white',
            textAlign: 'center',
            marginBottom: 16,
          }}
        >
          Minar Academy
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: 34,
            color: 'rgba(255,255,255,0.85)',
            textAlign: 'center',
            maxWidth: 800,
            marginBottom: 52,
          }}
        >
          IT Education for Kids (9-17) | Tashkent
        </div>

        {/* Badges */}
        <div style={{ display: 'flex', gap: 20 }}>
          {['1200+ Graduates', '5 Branches', 'Free Trial Lesson'].map((item) => (
            <div
              key={item}
              style={{
                background: 'rgba(255,255,255,0.18)',
                border: '1px solid rgba(255,255,255,0.35)',
                borderRadius: 50,
                padding: '14px 28px',
                fontSize: 24,
                color: 'white',
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  )
}
