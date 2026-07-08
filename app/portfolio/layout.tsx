import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Portfolio | Realizacje Budowlane | Struktura Budowlana',
  description:
    'Galeria naszych realizacji: budowy domów, remonty mieszkań, instalacje. Sprawdź wykonane przez nas projekty.',
  keywords:
    'portfolio, realizacje, projekty budowlane, przykłady prac, galeria, Koszalin',
  authors: [{ name: 'Struktura Budowlana' }],
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    url: 'https://struktura-budowlana.pl/portfolio',
    title: 'Portfolio Realizacji Budowlanych',
    description: 'Galeria naszych wykonanych projektów budowlanych',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
