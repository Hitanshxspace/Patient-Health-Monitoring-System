import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ServiceWorkerProvider } from '@/components/service-worker-provider'
import './globals.css'

const inter = Inter({
  subsets: ["latin"],
  variable: '--font-inter'
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: '--font-space-grotesk'
});

export const metadata: Metadata = {
  title: 'Patient Health Monitoring Booth | IoT Healthcare Solution',
  description: 'An IoT-based solution for automated vital sign measurement and data logging. Measures body temperature, SpO2, heart rate, and blood pressure with 96% accuracy.',
  generator: 'v0.app',
  manifest: '/manifest.json',
  keywords: ['IoT', 'healthcare', 'patient monitoring', 'vital signs', 'ESP8266', 'health booth'],
  authors: [{ name: 'Hitansh Kumar Sharma' }, { name: '' }],
  icons: {
    icon: [
      { url: '/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#1e6b8a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} bg-background`}>
      <body className="font-sans antialiased">
        <ServiceWorkerProvider>
          {children}
        </ServiceWorkerProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
