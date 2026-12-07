import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { SITE_CONFIG } from '@/lib/constants';
import { getOrganizationJsonLd, getWebsiteJsonLd, serializeJsonLd } from '@/lib/seo';
import { Navbar, Footer, FloatingWhatsAppButton } from '@/components/layout';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.name} | ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  icons: {
    icon: '/icon.svg',
  },
  keywords: [
    'Auto rickshaw advertising',
    'Auto rickshaw advertising Mumbai',
    'Transit advertising Mumbai',
    'Hyperlocal advertising Mumbai',
    'In-cabin rickshaw ads',
    'Illuminated transit advertising',
    'OOH advertising Mumbai',
  ],
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.url }],
  creator: SITE_CONFIG.name,
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_CONFIG.url,
    title: `${SITE_CONFIG.name} | ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: '/images/stuck-in-traffic-cabin.jpg',
        width: 867,
        height: 611,
        alt: 'Samne inside-cabin illuminated auto-rickshaw frame in Mumbai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_CONFIG.name} | ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    images: ['/images/stuck-in-traffic-cabin.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark ${plusJakartaSans.variable}`}>
      <body className="min-h-screen bg-samne-bg text-samne-offwhite font-sans antialiased selection:bg-samne-yellow selection:text-samne-bg flex flex-col">
        {/* Skip to Content link for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2.5 focus:bg-samne-yellow focus:text-samne-bg focus:font-bold focus:rounded-md focus:shadow-glow focus:outline-none focus:ring-2 focus:ring-samne-yellow"
        >
          Skip to main content
        </a>

        {/* Global Navigation Header */}
        <Navbar />

        {/* Primary Route Surface */}
        <main id="main-content" className="flex-1 pt-20 sm:pt-24">
          {children}
        </main>

        {/* Global B2B Footer */}
        <Footer />

        {/* Floating WhatsApp Quick Inquiry */}
        <FloatingWhatsAppButton />

        {/* Structured Data: Organization & WebSite */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(getOrganizationJsonLd()),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(getWebsiteJsonLd()),
          }}
        />
      </body>
    </html>
  );
}
