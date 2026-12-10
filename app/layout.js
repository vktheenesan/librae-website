import { Suspense } from 'react';
import './globals.css';
import Navigation from '@/components/Navigation/Navigation';
import Footer from '@/components/Navigation/Footer';
import BayuChat from '@/components/BayuChat/BayuChat';
import GoogleAnalytics from '@/components/Analytics/GoogleAnalytics';
import { buildMasterKnowledgeGraph } from '@/lib/entity-authority';

// ─── SITE METADATA ───────────────────────────────────────────────────────────
export const metadata = {
  metadataBase: new URL('https://librae.work'),
  title: {
    default: 'Librae AI Labs | Sovereign Intelligence & Deep-Tech Infrastructure',
    template: '%s | Librae AI Labs',
  },
  description:
    'LIBRAE AI LABS SDN. BHD. engineers sovereign artificial intelligence infrastructure for high-consequence national and commercial environments. Integrating air-gapped geospatial intelligence (CAHAYA), persistent environmental digital twin ledgers (LENUDA), drone edge sensor fusion (LEI), and deterministic AI execution firewalls (LIA).',
  keywords: [
    // Brand & Legal Entities
    'Librae AI Labs', 'Librae AI Labs Sdn Bhd', 'Librae AI Labs Private Limited',
    'Theenesan VK Kunjaayappan', 'Sree Balaji Sampath', 'LENUDA', 'CAHAYA', 'LIA', 'LATO', 'LEI', 'BAYU',
    // Sovereign & Deep-Tech Keywords
    'sovereign artificial intelligence', 'air-gapped geospatial AI', 'environmental digital twins',
    'autonomous AI execution security', 'deterministic AI firewall', 'low power edge intelligence robotics',
    // Domain & Regulatory Compliance
    'EUDR automated compliance', 'RSPO boundary audit', 'MSPO 2.0 verification',
    'cryptographic land registry', 'Merkle DAG environmental ledger', 'Sentinel SAR fusion',
    'oil palm disease remote sensing', 'Ganoderma early detection red-edge',
    // Regional Authority
    'Malaysia deep-tech company', 'Perak technology laboratory', 'Batu Gajah technology',
    'DPIIT deep tech India', 'StartupTN grant awardee', 'Tamil Nadu Agricultural University research',
  ],
  authors: [
    { name: 'Theenesan VK Kunjaayappan', url: 'https://www.linkedin.com/in/theenesanvk/' },
    { name: 'Sree Balaji Sampath', url: 'https://www.linkedin.com/in/sreebalajisampath/' },
  ],
  creator: 'Librae AI Labs Sdn Bhd',
  publisher: 'Librae AI Labs Sdn Bhd',
  category: 'Technology, Sovereign AI, Environmental Intelligence, Robotics',
  classification: 'Enterprise Software, Sovereign Deep-Tech, Environmental MRV',
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'Librae AI Labs | Sovereign Intelligence & Deep-Tech Infrastructure',
    description:
      'Translating physical and digital frontiers into deterministic, verifiable intelligence. Sovereign geospatial engines, environmental digital twins, and embedded robotics intelligence.',
    url: 'https://librae.work',
    siteName: 'Librae AI Labs',
    type: 'website',
    locale: 'en_MY',
    images: [
      {
        url: 'https://librae.work/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Librae AI Labs — Sovereign Intelligence Infrastructure',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Librae AI Labs | Sovereign Intelligence & Deep-Tech Infrastructure',
    description:
      'Air-gapped spatial intelligence, environmental digital twins, and deterministic autonomous execution security.',
    creator: '@LibraeAILabs',
    images: ['https://librae.work/og-image.png'],
  },
  alternates: {
    canonical: 'https://librae.work',
    languages: {
      'en-MY': 'https://librae.work',
      'en-IN': 'https://india.librae.work',
      'x-default': 'https://librae.work',
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || 'librae-google-site-verify',
    yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION || 'librae-yandex-verify',
    other: {
      'msvalidate.01': process.env.NEXT_PUBLIC_BING_VERIFICATION || 'librae-bing-verify',
    },
  },
  other: {
    'ai-content-declaration': 'human-authored-verified',
    'content-type-options': 'authoritative',
    'business-profile-verification': 'JEJj1UyAYK9OaBhPVCCt7LMMYwGt53ggtflexR0aIuw',
  },
};

export default function RootLayout({ children }) {
  const masterJsonLd = buildMasterKnowledgeGraph();

  return (
    <html lang="en" dir="ltr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/svg+xml" href="/librae-logo.svg" />
        <meta name="theme-color" content="#000A1A" />
        <meta name="color-scheme" content="dark" />
        <meta name="geo.region" content="MY-08" />
        <meta name="geo.placename" content="Batu Gajah, Perak, Malaysia" />
        
        {/* Schema.org Core Organization & Entity Knowledge Graph */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(masterJsonLd) }}
        />

        {/* Google Analytics 4 (Production Domains: librae.work, india.librae.work) */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-2NBMCP7ZZN"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());

              // Environment isolation guard: disable GA4 on non-production hosts
              var hostname = window.location.hostname;
              var isProd = (hostname === 'librae.work' || hostname === 'india.librae.work' || hostname === 'lato.librae.work' || (hostname.endsWith('.librae.work') && !hostname.includes('preview')));
              var isDebug = window.location.search.indexOf('debug_mode=true') !== -1;
              if (!isProd && !isDebug) {
                window['ga-disable-G-2NBMCP7ZZN'] = true;
              }

              // Base configuration: send_page_view: false to prevent duplicate page views with client SPA router
              gtag('config', 'G-2NBMCP7ZZN', {
                send_page_view: false,
                anonymize_ip: true,
                cookie_flags: 'SameSite=None;Secure'
              });
            `,
          }}
        />
      </head>
      <body>
        <Suspense fallback={null}>
          <GoogleAnalytics />
        </Suspense>
        <Navigation />
        <main>{children}</main>
        <Footer />
        <BayuChat />
      </body>
    </html>
  );
}
