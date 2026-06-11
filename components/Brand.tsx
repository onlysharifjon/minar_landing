/**
 * Brand assets for Minar Academy.
 * - Rosette: an 8-pointed Islamic geometric star (khatam) drawn as inline SVG.
 * - StarPattern: a low-opacity tiling SVG texture for dark sections.
 */

// 8-pointed star path on a 100×100 viewBox (outer R=48, inner r=20, center 50,50)
const STAR_PATH =
  'M50 2 L57.7 31.5 L83.9 16.1 L68.5 42.3 L98 50 L68.5 57.7 ' +
  'L83.9 83.9 L57.7 68.5 L50 98 L42.3 68.5 L16.1 83.9 L31.5 57.7 ' +
  'L2 50 L31.5 42.3 L16.1 16.1 L42.3 31.5 Z'

// Smaller inner star (outer R=30, inner r=12) for the geometric detail
const STAR_PATH_INNER =
  'M50 20 L54.6 38.5 L70.6 30 L62.1 46 L80 50 L62.1 54 ' +
  'L70.6 70 L54.6 61.5 L50 80 L45.4 61.5 L29.4 70 L37.9 54 ' +
  'L20 50 L37.9 46 L29.4 30 L45.4 38.5 Z'

export function Rosette({
  className = '',
  size = 40,
}: {
  className?: string
  size?: number
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="rosetteGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"  stopColor="#2961FF" />
          <stop offset="100%" stopColor="#2ECC8E" />
        </linearGradient>
      </defs>
      <path d={STAR_PATH} fill="url(#rosetteGrad)" />
      <path d={STAR_PATH_INNER} fill="#0A0E1A" fillOpacity="0.18" />
      <circle cx="50" cy="50" r="9" fill="#ffffff" fillOpacity="0.9" />
    </svg>
  )
}

/** Minar wordmark: rosette + "Minar" + small "Academy" label */
export function Logo({
  light = false,
  size = 38,
}: {
  light?: boolean
  size?: number
}) {
  return (
    <span className="flex items-center gap-2.5 select-none">
      <Rosette size={size} />
      <span className="leading-none">
        <span
          className={`block font-bold text-xl font-display ${
            light ? 'text-white' : 'text-navy-900'
          }`}
        >
          Minar
        </span>
        <span className="block text-[10px] font-semibold uppercase tracking-[0.28em] text-accent-500">
          Academy
        </span>
      </span>
    </span>
  )
}

/**
 * Low-opacity Islamic geometric star pattern, absolutely positioned to fill
 * its (relative) parent. Intended as background texture on dark sections.
 */
export function StarPattern({
  className = '',
  opacity = 0.06,
}: {
  className?: string
  opacity?: number
}) {
  return (
    <svg
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      style={{ opacity }}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern
          id="minarStars"
          width="80"
          height="80"
          patternUnits="userSpaceOnUse"
          patternTransform="scale(1)"
        >
          <g transform="translate(40 40) scale(0.32) translate(-50 -50)">
            <path d={STAR_PATH} fill="none" stroke="#2ECC8E" strokeWidth="3" />
          </g>
          <g transform="translate(0 0) scale(0.18) translate(-50 -50)">
            <path d={STAR_PATH} fill="none" stroke="#2961FF" strokeWidth="4" />
          </g>
          <g transform="translate(80 80) scale(0.18) translate(-50 -50)">
            <path d={STAR_PATH} fill="none" stroke="#2961FF" strokeWidth="4" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#minarStars)" />
    </svg>
  )
}
