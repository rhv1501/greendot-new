import type { Metadata, Viewport } from 'next';
import { Instrument_Serif, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { BRAND } from '@/data/greendot';
import { buildRootJsonLdGraph } from '@/lib/seo';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { FloatingContactBar } from '@/components/layout/FloatingContactBar';
import { LenisScrollProvider } from '@/components/motion/LenisScrollProvider';

const instrumentSerif = Instrument_Serif({
  weight: '400',
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--gd-font-serif',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--gd-font-sans',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  interactiveWidget: 'resizes-content',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F7F5F0' },
    { media: '(prefers-color-scheme: dark)', color: '#111614' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.domain),
  title: {
    default: `${BRAND.name} | Prefabricated Architecture & Turnkey Interiors in Chennai`,
    template: `%s | ${BRAND.name}`,
  },
  description:
    'Customized prefabricated construction (LGSF, PUF, Hybrid) and turnkey interior fit-outs in Chennai & South India. 65% lighter dead weight vs. brick & RCC, 4–8 week delivery up to 600 sq.ft (8–12 weeks for larger builds), and end-to-end execution.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: BRAND.domain,
    siteName: BRAND.name,
    title: `${BRAND.name} | Prefabricated Architecture & Turnkey Interiors`,
    description:
      'Sustainable solutions. Defined timelines. End-to-end execution across Chennai & South India.',
    images: [
      {
        url: '/images/hero-architectural.jpg',
        width: 1200,
        height: 675,
        alt: 'GreenDot Build & Interiors prefabricated steel and glass pavilion',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${BRAND.name} | Prefabricated Architecture & Turnkey Interiors`,
    description:
      'Customized prefabricated construction and turnkey interiors in Chennai & South India.',
    images: ['/images/hero-architectural.jpg'],
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  const jsonLd = buildRootJsonLdGraph();

  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${plusJakartaSans.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <a href="#main-content" className="skip-link visually-hidden">
          Skip to main content
        </a>

        <LenisScrollProvider>
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <FloatingContactBar />
        </LenisScrollProvider>
      </body>
    </html>
  );
}
