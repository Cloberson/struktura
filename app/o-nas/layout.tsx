import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'O Nas | Struktura Budowlana | Firma Budowlana Koszalin',
  description:
    'Poznaj historię i zespół firmy Struktura Budowlana. 15+ lat doświadczenia w branży budowlanej w Koszalinie.',
  keywords:
    'o nas, historia, zespół, doświadczenie, specjaliści, Koszalin, firma budowlana',
  authors: [{ name: 'Struktura Budowlana' }],
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    url: 'https://struktura-budowlana.pl/o-nas',
    title: 'O Nas - Struktura Budowlana',
    description: 'Poznaj naszą historię, zespół i wartości',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
