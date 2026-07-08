# Struktura Budowlana - Strona WWW

Profesjonalna strona internetowa dla firmy budowlanej z Koszalina.

## 🚀 Technologie

- **Next.js 16** - React framework dla produkcji
- **TypeScript** - Bezpieczne typowanie
- **Tailwind CSS** - Stylowanie
- **Lucide React** - Ikony

## 📋 Funkcjonalności

✅ **Strona główna** - Hero section, usługi, galeria, rekomendacje klientów
✅ **Strona usług** - 6 kategorii usług z szczegółami
✅ **Portfolio** - Galeria 9 projektów z filtrowaniem
✅ **O nas** - Historia firmy, zespół, wartości
✅ **Kontakt** - Formularz kontaktowy, mapa, FAQ
✅ **SEO** - Metadata, sitemap, robots.txt
✅ **Responsywna** - Mobile-first design
✅ **Szybka** - Optimized performance

## 🛠️ Instalacja i Uruchomienie

### Wymagania
- Node.js 18+
- npm lub yarn

### Instalacja
```bash
cd structura-website
npm install
```

### Deweloperskie
```bash
npm run dev
```
Aplikacja dostępna na: `http://localhost:3000`

### Budowanie do produkcji
```bash
npm run build
npm start
```

## 📁 Struktura projektu

```
structura-website/
├── app/
│   ├── page.tsx                 # Strona główna
│   ├── uslugi/
│   │   ├── page.tsx            # Strona usług
│   │   └── layout.tsx          # Metadata usług
│   ├── portfolio/
│   │   ├── page.tsx            # Strona portfolio
│   │   └── layout.tsx          # Metadata portfolio
│   ├── o-nas/
│   │   ├── page.tsx            # Strona O nas
│   │   └── layout.tsx          # Metadata O nas
│   ├── kontakt/
│   │   ├── page.tsx            # Strona kontaktu
│   │   └── layout.tsx          # Metadata kontaktu
│   ├── layout.tsx              # Layout główny
│   ├── globals.css             # Globalne style
│   └── sitemap.ts              # Sitemap dla SEO
├── components/
│   ├── Header.tsx              # Nawigacja
│   └── Footer.tsx              # Stopka
├── public/
│   └── robots.txt              # Robots.txt
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.ts
```

## 🚀 Wdrożenie

### Na Vercel (Rekomendowane)

1. Zaloguj się na [vercel.com](https://vercel.com)
2. Kliknij "New Project"
3. Wskaż repozytorium GitHub
4. Vercel automatycznie wykryje Next.js
5. Kliknij "Deploy"

### Na własnym serwerze

1. Zbuduj projekt: `npm run build`
2. Wyślij folder `.next` i `public` na serwer
3. Zainstaluj zależności: `npm ci --production`
4. Uruchom: `npm start`

## 📞 Informacje Kontaktowe

**Struktura Budowlana**
- 📱 +48 123 456 789
- 📧 info@struktura.pl
- 📍 ul. Budowlana 10, 75-001 Koszalin

## 📝 Licencja

Prywatny projekt dla Struktury Budowlanej

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
