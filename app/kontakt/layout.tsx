import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Kontakt | Struktura Budowlana | Wycena Bezpłatna',
  description:
    'Skontaktuj się z nami w Koszalinie. Telefon, email, formularz kontaktowy. Bezpłatna wycena na Twój projekt.',
  keywords: 'kontakt, wycena, telefon, email, Koszalin, zapytanie',
  authors: [{ name: 'Struktura Budowlana' }],
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    url: 'https://struktura-budowlana.pl/kontakt',
    title: 'Kontakt - Struktura Budowlana',
    description: 'Skontaktuj się z nami w celu uzyskania bezpłatnej wyceny',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
