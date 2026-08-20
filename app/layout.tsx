import type { Metadata } from 'next'
import './globals.css'

const SITE_URL = 'https://shivaprasadonteru.vercel.app'

export const metadata: Metadata = {
  title: 'Shiva Prasad Onteru — Software & AI Developer',

  description:
    'Shiva Prasad Onteru is a Software & AI Developer and Computer Science (Data Science) student building intelligent, scalable systems across AI, automation, software, and hardware.',

  metadataBase: new URL(SITE_URL),

  alternates: {
    canonical: '/',
  },

  keywords: [
    'Shiva Prasad Onteru',
    'Shiva Prasad',
    'Shiva Prasad Onteru developer',
    'Shiva Prasad AI Developer',
    'Shiva Prasad Software Developer',
    'AI Developer',
    'Software Developer',
    'Machine Learning Developer',
    'Data Science',
    'AI Engineer',
    'Autonomous Drone',
  ],

  authors: [
    {
      name: 'Shiva Prasad Onteru',
      url: SITE_URL,
    },
  ],

  creator: 'Shiva Prasad Onteru',
  publisher: 'Shiva Prasad Onteru',

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },

  openGraph: {
    title: 'Shiva Prasad Onteru — Software & AI Developer',
    description:
      'Software & AI Developer building intelligent systems across AI, automation, software, and hardware.',

    url: SITE_URL,
    siteName: 'Shiva Prasad Onteru',
    type: 'website',
    locale: 'en_US',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Shiva Prasad Onteru — Software & AI Developer',
    description:
      'Software & AI Developer building intelligent systems across AI, automation, software, and hardware.',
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

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',

  name: 'Shiva Prasad Onteru',

  url: SITE_URL,

  jobTitle: 'Software & AI Developer',

  description:
    'Computer Science (Data Science) student and AI-focused developer building intelligent systems across software, AI, automation, and hardware.',

  knowsAbout: [
    'Artificial Intelligence',
    'Machine Learning',
    'Software Development',
    'Data Science',
    'AI Automation',
    'Generative AI',
    'Autonomous Systems',
    'Web Development',
  ],

  sameAs: [
    'https://www.linkedin.com/in/shivaprasadonteru',
    'https://github.com/shivaprasadonteru',
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema),
          }}
        />
      </head>

      <body>{children}</body>
    </html>
  )
}