import '../src/styles/global.css';

export const metadata = {
  title: 'WhiteSea Labs | Engineered Software, AI Solutions & Cloud Architecture',
  description:
    'White Sea Labs builds web applications, mobile apps, AI agents, workflow automations, and SEO/AEO improvements around your business goals.',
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
      </head>
      <body>{children}</body>
    </html>
  );
}
