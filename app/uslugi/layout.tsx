import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Usługi Budowlane w Koszalinie | Struktura Budowlana',
  description:
    'Profesjonalne usługi budowlane w Koszalinie: remonty mieszkań, budowa domów, instalacje elektryczne i hydrauliczne. 15+ lat doświadczenia.',
  keywords:
    'budowa, remont, Koszalin, usługi budowlane, firma budowlana, dom, mieszkanie, konstrukcja',
  authors: [{ name: 'Struktura Budowlana' }],
  creator: 'Struktura Budowlana',
  publisher: 'Struktura Budowlana',
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    url: 'https://struktura-budowlana.pl/uslugi',
    title: 'Usługi Budowlane w Koszalinie',
    description:
      'Kompleksowe usługi budowlane: remonty, budowa, instalacje, wyburzenia.',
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
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
