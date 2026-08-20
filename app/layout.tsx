import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Shiva Prasad Onteru — Software & AI Developer',
  description:
    'Shiva Prasad Onteru is a Software and AI Developer building intelligent, scalable systems across AI, automation, and hardware.',

  metadataBase: new URL('https://shivaprasadonteru.vercel.app'),

  alternates: {
    canonical: '/',
  },

  openGraph: {
    title: 'Shiva Prasad Onteru — Software & AI Developer',
    description:
      'Software and AI Developer building intelligent, scalable systems across AI, automation, and hardware.',
    url: 'https://shivaprasadonteru.vercel.app',
    siteName: 'Shiva Prasad Onteru',
    type: 'website',
  },

  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}