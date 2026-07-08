import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Struktura Budowlana - Koszalin | Usługi Budowlane",
  description:
    "Profesjonalne usługi budowlane, remontowe i instalacyjne w Koszalinie. Doświadczona firma budowlana wykonująca kompleksowe prace budowlane.",
  keywords: "budownictwo, remont, Koszalin, usługi budowlane, firma budowlana",
  authors: [{ name: "Struktura Budowlana" }],
  viewport: "width=device-width, initial-scale=1",
  openGraph: {
    type: "website",
    locale: "pl_PL",
    url: "https://struktura-budowlana.pl",
    title: "Struktura Budowlana - Usługi Budowlane w Koszalinie",
    description:
      "Profesjonalne usługi budowlane, remontowe i instalacyjne w Koszalinie.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" className="scroll-smooth">
      <body className={`${inter.className} bg-gray-50 flex flex-col min-h-screen`}>
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
