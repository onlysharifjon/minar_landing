import type { Metadata, Viewport } from 'next'
import { Inter, Manrope } from 'next/font/google'
import Script from 'next/script'
import { config } from '@fortawesome/fontawesome-svg-core'
import '@fortawesome/fontawesome-svg-core/styles.css'
import { ThemeProvider } from '@/components/ThemeProvider'
import './globals.css'

config.autoAddCss = false

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-manrope',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
})

const BASE_URL = 'https://minar.uz'

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default:  "Minar Academy — Bolalar uchun IT kurslari Toshkentda",
    template: "%s | Minar Academy",
  },
  description:
    "9-17 yoshdagi bolalar uchun professional dasturlash, dizayn va robototexnika kurslari. Toshkentda 5 ta filial. Bepul sinov darsi mavjud.",
  keywords: [
    'IT kurslari bolalar', 'dasturlash kursi Toshkent', 'Python kursi bolalar',
    'veb dasturlash', 'grafik dizayn', 'robototexnika', 'Minar Academy',
    'bolalar uchun IT', "Toshkent IT maktabi",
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
    title:       "Minar Academy — Bolalar uchun IT kurslari",
    description: "9-17 yoshdagi bolalar uchun dasturlash va dizayn kurslari. Toshkentda 5 ta filial.",
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Minar Academy' }],
  },
  twitter: {
    card:        'summary_large_image',
    title:       "Minar Academy — Bolalar uchun IT kurslari",
    description: "9-17 yoshdagi bolalar uchun dasturlash va dizayn kurslari.",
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
  themeColor:   '#1D4ED8',
}

const GA_ID = process.env.NEXT_PUBLIC_GA_ID

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz" className={`${inter.variable} ${manrope.variable}`} suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider>
          {children}
        </ThemeProvider>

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
