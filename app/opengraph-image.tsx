import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = "Minar Academy — Buxorodagi bolalar uchun IT markazi"
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#0A0E1A',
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
        {/* Rosette logo */}
        <svg width="120" height="120" viewBox="0 0 100 100" style={{ marginBottom: 36 }}>
          <defs>
            <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2961FF" />
              <stop offset="100%" stopColor="#2ECC8E" />
            </linearGradient>
          </defs>
          <path
            d="M50 4 L57.7 31.5 L83.9 16.1 L68.5 42.3 L98 50 L68.5 57.7 L83.9 83.9 L57.7 68.5 L50 96 L42.3 68.5 L16.1 83.9 L31.5 57.7 L2 50 L31.5 42.3 L16.1 16.1 L42.3 31.5 Z"
            fill="url(#g)"
          />
          <circle cx="50" cy="50" r="9" fill="#ffffff" />
        </svg>

        {/* Title */}
        <div style={{ fontSize: 76, fontWeight: 700, color: 'white', textAlign: 'center', marginBottom: 16 }}>
          Minar Academy
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: 34,
            color: 'rgba(255,255,255,0.75)',
            textAlign: 'center',
            maxWidth: 860,
            marginBottom: 52,
          }}
        >
          7–17 yoshli bolalar uchun IT kurslari · Buxoro
        </div>

        {/* Badges */}
        <div style={{ display: 'flex', gap: 20 }}>
          {['500+ bitiruvchi', '4 yillik tajriba', 'Bepul sinov darsi'].map((item) => (
            <div
              key={item}
              style={{
                background: 'rgba(46,204,142,0.15)',
                border: '1px solid rgba(46,204,142,0.45)',
                borderRadius: 50,
                padding: '14px 28px',
                fontSize: 24,
                color: '#2ECC8E',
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
