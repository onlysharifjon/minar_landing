import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary — vivid blue (#2961FF)
        primary: {
          50:  '#EEF3FF',
          100: '#DBE5FF',
          200: '#BCCEFF',
          300: '#8FAAFF',
          400: '#5C82FF',
          500: '#2961FF',
          600: '#1A4DEB',
          700: '#163CC4',
          800: '#16339E',
          900: '#17307D',
          950: '#0E1C4D',
        },
        // Secondary / accent — emerald green (#2ECC8E)
        accent: {
          50:  '#E9FBF3',
          100: '#C9F5E1',
          200: '#97EAC6',
          300: '#5FD9A6',
          400: '#3AD296',
          500: '#2ECC8E',
          600: '#1FA876',
          700: '#1B855F',
          800: '#19694D',
          900: '#165740',
          950: '#073124',
        },
        // Dark sections — near-black navy (#0A0E1A)
        navy: {
          DEFAULT: '#0A0E1A',
          950: '#070A12',
          900: '#0A0E1A',
          850: '#0E1322',
          800: '#131A2E',
          700: '#1B2540',
          600: '#243152',
        },
        // Gold — used only for star ratings
        gold: '#F5B544',
      },
      fontFamily: {
        sans:    ['var(--font-inter)',         'sans-serif'],
        display: ['var(--font-space-grotesk)', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',     // 16px
        '3xl': '1.25rem',  // 20px
        '4xl': '1.5rem',   // 24px
      },
      boxShadow: {
        'glow-blue':  '0 10px 30px -8px rgba(41,97,255,.55)',
        'glow-green': '0 10px 30px -8px rgba(46,204,142,.55)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        spinSlow: {
          from: { transform: 'rotate(0deg)' },
          to:   { transform: 'rotate(360deg)' },
        },
        pulse2: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%':      { transform: 'scale(1.05)' },
        },
      },
      animation: {
        float:    'float 5s ease-in-out infinite',
        fadeInUp: 'fadeInUp 0.6s ease-out forwards',
        spinSlow: 'spinSlow 40s linear infinite',
        pulse2:   'pulse2 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

export default config
