import type { Metadata, Viewport } from 'next';
import { Fraunces, Inter } from 'next/font/google';
import './globals.css';
import { SiteChrome } from '@/components/layout/SiteChrome';
import { AdSenseScript } from '@/components/ads/AdSenseScript';
import { getCategories } from '@/lib/data/repository';
import { siteUrl } from '@/lib/env';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Vitrano — Descobertas que valem a pena',
    template: '%s · Vitrano',
  },
  description:
    'Vitrine digital independente com produtos selecionados à mão: eletrônicos, casa, cozinha, moda e achadinhos. Você conhece o produto aqui e finaliza a compra na loja parceira.',
  keywords: ['vitrine digital', 'achadinhos', 'ofertas', 'produtos selecionados', 'vitrano'],
  authors: [{ name: 'Vitrano' }],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: siteUrl,
    siteName: 'Vitrano',
    title: 'Vitrano — Descobertas que valem a pena',
    description:
      'Vitrine digital independente com produtos selecionados à mão. Descubra aqui, compre na loja parceira.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vitrano — Descobertas que valem a pena',
    description: 'Vitrine digital independente com produtos selecionados à mão.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  alternates: { canonical: '/' },
};

export const viewport: Viewport = {
  themeColor: '#203B35',
  width: 'device-width',
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const categories = await getCategories();

  const organizationLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Vitrano',
    url: siteUrl,
    logo: `${siteUrl}/brand/vitrano-logo.png`,
    slogan: 'Descobertas que valem a pena.',
    description:
      'Plataforma independente de descoberta e recomendação de produtos. Não vende, não mantém estoque e não realiza entregas.',
  };

  const websiteLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Vitrano',
    url: siteUrl,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${siteUrl}/buscar?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <html lang="pt-BR" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="flex min-h-screen flex-col">
        <SiteChrome categories={categories}>{children}</SiteChrome>
        <AdSenseScript />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }}
        />
      </body>
    </html>
  );
}
