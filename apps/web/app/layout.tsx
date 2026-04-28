import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppFloat } from '@/components/ui/WhatsAppFloat';
import { Providers } from '@/components/providers';

export const metadata: Metadata = {
  metadataBase: new URL('https://purobijewellers.com'),
  title: {
    default: 'Purobi Jewellers — Luxury Jewelry | Canada & Bangladesh',
    template: '%s | Purobi Jewellers',
  },
  description:
    'Discover exquisite gold, silver & diamond jewelry at Purobi Jewellers. Heritage craftsmanship meets modern elegance. Serving Canada & Bangladesh.',
  keywords: ['jewelry', 'gold', 'diamond', 'bangles', 'necklace', 'earrings', 'bridal', 'Bangladesh', 'Canada', 'Purobi'],
  authors: [{ name: 'Purobi Jewellers Inc.' }],
  creator: 'Purobi Jewellers Inc.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://purobijewellers.com',
    siteName: 'Purobi Jewellers',
    title: 'Purobi Jewellers — Luxury Jewelry',
    description: 'Heritage craftsmanship meets modern elegance. Gold, silver & diamond jewelry.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Purobi Jewellers' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Purobi Jewellers',
    description: 'Luxury jewelry from Canada & Bangladesh',
  },
  robots: { index: true, follow: true },
  icons: { icon: '/favicon.ico', apple: '/apple-touch-icon.png' },
};

export const viewport: Viewport = {
  themeColor: '#C9A84C',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <WhatsAppFloat />
        </Providers>
      </body>
    </html>
  );
}
