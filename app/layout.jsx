import '../src/styles/global.css';
import JsonLd from '../src/components/JsonLd';
import {
  BRAND_DESCRIPTION,
  SITE_URL,
  buildOrganizationSchema,
  buildWebSiteSchema,
} from '../src/config/seo';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'WhiteSea Labs | Engineered Software, AI Solutions & Cloud Architecture',
    template: '%s | WhiteSea Labs',
  },
  description: BRAND_DESCRIPTION,
  keywords: [
    'Software Development Company',
    'Custom Software Development',
    'Web Application Development',
    'Mobile App Development Company',
    'AI Automation Services',
    'AI Agent Development',
    'SEO Services',
    'AEO Optimization',
    'GEO Optimization',
    'Cloud Architecture',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'WhiteSea Labs',
    title: 'WhiteSea Labs | Engineered Software, AI Solutions & Cloud Architecture',
    description: BRAND_DESCRIPTION,
    images: [
      {
        url: '/assets/images/brand/white-sea-labs-mark.png',
        width: 512,
        height: 512,
        alt: 'WhiteSea Labs',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WhiteSea Labs | Engineered Software, AI Solutions & Cloud Architecture',
    description: BRAND_DESCRIPTION,
    images: ['/assets/images/brand/white-sea-labs-mark.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  },
  icons: {
    icon: '/assets/images/brand/favicon-mark.png',
    apple: '/assets/images/brand/white-sea-labs-mark.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Sora:wght@300..800&display=swap"
          rel="stylesheet"
        />
        <JsonLd data={buildOrganizationSchema()} />
        <JsonLd data={buildWebSiteSchema()} />
      </head>
      <body>{children}</body>
    </html>
  );
}
