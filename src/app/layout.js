import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  preload: true,
  weight: ['300', '400', '500', '600', '700', '800'],
})

export const metadata = {
  metadataBase: new URL('https://perdella.com.tr'),
  title: 'Plise Perde Sipariş Veriniz — Özel Ölçü Cam Balkon Perdesi',
  description:
    'Plise Perde sipariş verin: özel ölçü cam balkon perde, 2 yıl garanti, Türkiye geneli montaj ve Avrupa\'ya 4–10 iş gününde kapıya teslimat.',
  keywords: [
    'cam balkon plise perde',
    'plise perde',
    'pliseli perde',
    'cam balkon perdesi',
    'plicell perde',
    'akordeon perde',
    'özel ölçü plise perde',
    'güneşlik cam balkon perdesi',
    'plise sineklik',
    'jaluzi perde',
    'honeycomb perde',
    'zip perde',
    'cam balkon perde fiyatları',
  ],
  authors: [{ name: 'Fenetre Systems', url: 'https://www.fenetresystems.com' }],
  creator: 'Fenetre Systems',
  publisher: 'Fenetre Systems',
  alternates: {
    canonical: 'https://perdella.com.tr',
  },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: 'https://perdella.com.tr',
    siteName: 'Perdella — Cam Balkon Plise Perde',
    title: 'Plise Perde Sipariş Veriniz — Özel Ölçü Cam Balkon Perdesi',
    description:
      'Plise Perde sipariş verin: özel ölçü cam balkon perde, 2 yıl garanti, Türkiye geneli montaj ve Avrupa\'ya 4–10 iş gününde kapıya teslimat.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Cam Balkon Plise Perde',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@FenetreSystems',
    creator: '@FenetreSystems',
    title: 'Plise Perde Sipariş Veriniz — Özel Ölçü Cam Balkon Perdesi',
    description:
      'Plise Perde sipariş verin: özel ölçü cam balkon perde, 2 yıl garanti, Avrupa\'ya 4–10 iş gününde kapıya teslimat.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'google-site-verification-code',
  },
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Fenetre Systems',
  alternateName: 'Perdella',
  url: 'https://perdella.com.tr',
  logo: 'https://perdella.com.tr/logo.png',
  telephone: '+905403363873',
  email: 'info@fenetresystems.com',
  foundingDate: '2010',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Cumhuriyet Mah. 2233 Sok. No:4/A',
    addressLocality: 'Gebze',
    addressRegion: 'Kocaeli',
    postalCode: '41400',
    addressCountry: 'TR',
  },
  sameAs: [
    'https://www.facebook.com/FenetreSystems/',
    'https://www.instagram.com/fenetresystems/',
    'https://x.com/FenetreSystems',
    'https://www.linkedin.com/company/fenetresystems/',
    'https://tr.pinterest.com/fenetresystems/',
    'https://www.youtube.com/@FenetreSystems',
    'https://www.fenetresystems.com',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+90-540-336-3873',
    contactType: 'customer service',
    availableLanguage: ['Turkish', 'German', 'English'],
    areaServed: ['TR', 'DE', 'NL', 'BE', 'FR', 'AT', 'CH'],
  },
}

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'HomeGoodsStore',
  name: 'Fenetre Systems — Cam Balkon Plise Perde',
  image: 'https://perdella.com.tr/og-image.jpg',
  url: 'https://perdella.com.tr',
  telephone: '+905403363873',
  priceRange: '₺₺',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Cumhuriyet Mah. 2233 Sok. No:4/A',
    addressLocality: 'Gebze',
    addressRegion: 'Kocaeli',
    postalCode: '41400',
    addressCountry: 'TR',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 40.8025,
    longitude: 29.4311,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '18:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Saturday',
      opens: '09:00',
      closes: '14:00',
    },
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '37',
    bestRating: '5',
    worstRating: '1',
  },
}

const productSchema = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'Cam Balkon Plise Perde',
  description:
    'Fenetre Systems markası altında üretilen, accordion katlama mekanizmalı cam balkon plise perde sistemi. Alüminyum profil, yüksek dayanımlı kumaş, vidalı veya yapıştırmalı montaj seçenekleri ile özel ölçüde üretilir.',
  brand: {
    '@type': 'Brand',
    name: 'Fenetre Systems',
  },
  manufacturer: {
    '@type': 'Organization',
    name: 'Fenetre Systems',
  },
  offers: {
    '@type': 'AggregateOffer',
    priceCurrency: 'TRY',
    availability: 'https://schema.org/InStock',
    seller: {
      '@type': 'Organization',
      name: 'Fenetre Systems',
    },
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '37',
    bestRating: '5',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="tr" className={inter.variable}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#83bd81" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
        />
      </head>
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  )
}
