import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import Script from 'next/script'
import { config } from '@fortawesome/fontawesome-svg-core'
import '@fortawesome/fontawesome-svg-core/styles.css'
import './globals.css'

config.autoAddCss = false

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

const BASE_URL = 'https://minar.uz'

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default:  "Minar Academy — Buxorodagi bolalar uchun IT markazi",
    template: "%s | Minar Academy",
  },
  description:
    "7–17 yoshdagi bolalar uchun dasturlash, dizayn va robototexnika kurslari. Buxoro markazida. Bepul sinov darsiga yoziling.",
  keywords: [
    'IT kurslari bolalar', 'dasturlash kursi Buxoro', 'Python kursi bolalar',
    'frontend dasturlash', 'grafik dizayn', 'robototexnika', 'Minar Academy',
    'bolalar uchun IT', "Buxoro IT markazi", 'Scratch kursi',
  ],
  authors:   [{ name: 'Minar Academy', url: BASE_URL }],
  creator:   'Minar Academy',
  publisher: 'Minar Academy',
  category:  'education',
  openGraph: {
    type:        'website',
    locale:      'uz_UZ',
    url:         BASE_URL,
    siteName:    'Minar Academy',
    title:       "Minar Academy — Buxorodagi bolalar uchun IT markazi",
    description: "7–17 yoshdagi bolalar uchun dasturlash, dizayn va robototexnika kurslari. Buxoro markazida.",
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Minar Academy' }],
  },
  twitter: {
    card:        'summary_large_image',
    title:       "Minar Academy — Buxorodagi bolalar uchun IT markazi",
    description: "7–17 yoshdagi bolalar uchun dasturlash, dizayn va robototexnika kurslari.",
    images:      ['/opengraph-image'],
  },
  icons: {
    icon:    '/favicon.svg',
    shortcut:'/favicon.svg',
    apple:   '/favicon.svg',
  },
  robots: {
    index:     true,
    follow:    true,
    googleBot: { index: true, follow: true },
  },
  alternates: { canonical: BASE_URL },
}

export const viewport: Viewport = {
  width:        'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor:   '#0A0E1A',
}

const GA_ID = process.env.NEXT_PUBLIC_GA_ID

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="antialiased">
        {children}

        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_ID}', { page_path: window.location.pathname });
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  )
}
