# 📱 Dokumentacja Techniczna - Struktura Budowlana

## 1. Architektura Aplikacji

### Struktura katalogów

```
structura-website/
├── /app                    # App Router (Next.js 13+)
│   ├── /layout.tsx        # Root layout z Header/Footer
│   ├── /page.tsx          # Strona główna
│   ├── /uslugi            # Strona usług
│   ├── /portfolio         # Galeria projektów
│   ├── /o-nas             # Informacje o firmie
│   ├── /kontakt           # Formularz kontaktowy
│   ├── /globals.css       # Globalne style
│   └── /sitemap.ts        # XML sitemap dla SEO
├── /components            # React komponenty
│   ├── Header.tsx         # Nawigacja
│   └── Footer.tsx         # Stopka
├── /public                # Pliki statyczne
│   └── /robots.txt        # Robots.txt
├── next.config.ts         # Konfiguracja Next.js
├── tailwind.config.ts     # Konfiguracja Tailwind
└── tsconfig.json          # Konfiguracja TypeScript
```

## 2. Stack Technologiczny

| Technologia | Wersja | Użycie |
|------------|--------|---------|
| Next.js | 16.2.10 | Framework |
| React | 19.2.4 | UI Library |
| TypeScript | ^5 | Typowanie |
| Tailwind CSS | ^4 | Stylowanie |
| Lucide React | ^1.23.0 | Ikony |

## 3. Strony i Komponenty

### 🏠 Strona Główna (`/`)
- Hero section z CTA
- Grid 4 usług
- Sekcja "Dlaczego my?"
- Preview portfolio (6 projektów)
- Testimoniale (3 rekomendacje)
- Final CTA

**Komponenty:** Header, Footer, Ikony z lucide-react

### 🛠️ Strona Usług (`/uslugi`)
- Hero section
- Grid 6 usług z szczegółami
- Proces realizacji (4 kroki)
- Benefits (6 punktów)
- CTA

**Funkcjonalności:** 
- Responsywny grid
- Ikony usług
- Lista features dla każdej usługi

### 🎨 Portfolio (`/portfolio`)
- Hero section
- Filtrowanie po kategoriach (Wszystkie, Budownictwo, Remonty, Instalacje)
- Grid 9 projektów
- Statystyki firmy
- CTA

**Funkcjonalności:**
- State management z `useState`
- Dynamiczne filtrowanie
- Kategoria + rok projektu

### ℹ️ O Nas (`/o-nas`)
- Hero section
- Historia firmy
- 4 wartości firmy
- Team (4 osoby)
- Statystyki
- Certyfikaty (6 pozycji)
- CTA

**Funkcjonalności:**
- Grid responsywny
- Avatar placeholdery
- Lista certyfikatów

### 📧 Kontakt (`/kontakt`)
- Hero section
- 4 karty informacyjne (telefon, email, adres, godziny)
- Formularz kontaktowy (6 pól)
- Mapa placeholder
- FAQ (4 pytania)

**Funkcjonalności:**
- Formularz z validacją
- State management
- Success message po wysłaniu
- Responsive layout
- Details/summary dla FAQ

## 4. Komponenty Wspólne

### Header.tsx
- Logo + nazwa firmy
- Nawigacja (5 linków)
- Przycisk "Wycena"
- Mobile menu z hamburgerem
- Sticky positioning

**Props:** Brak (komponenty globalne)

### Footer.tsx
- Logo + info firmy
- Social media (3 ikony)
- Szybkie linki
- Contact info
- Legal links
- Year generator

## 5. Stylowanie

### Tailwind CSS Config
- Colors: blue, gray, green, yellow
- Spacing: standardowe wartości
- Responsive breakpoints: sm, md, lg

### Global Styles
- Tailwind directives
- Font: Inter (from Google Fonts)
- Color scheme: Blue (#0066cc, #0052a3)

## 6. SEO Optymalizacje

### Metadata
- Root layout: Global OG, author, description
- Layout dla każdej strony: Custom title, description, keywords
- Canonical URLs

### Sitemap
- Dynamiczny sitemap.ts
- 5 głównych stron
- Priority i changeFrequency

### Robots.txt
- Allow all user-agents
- Disallow: /admin, /private
- Sitemap link

## 7. Formularz Kontaktowy

### Pola
1. Imię i Nazwisko (required)
2. Email (required, type=email)
3. Telefon (required, type=tel)
4. Usługa (select, 7 opcji)
5. Wiadomość (textarea, required)

### Funcjonalności
- Validacja HTML5
- State management
- Loading state
- Success message (auto-hide po 5s)
- Reset formularza po wysłaniu

## 8. Responsywność

### Breakpoints
- **Mobile**: default (< 640px)
- **Tablet**: md (≥ 768px)
- **Desktop**: lg (≥ 1024px)

### Layout Responsywny
- Grid: 1 kolumna (mobile) → 2 (tablet) → 3/4 (desktop)
- Header: hamburger menu (mobile)
- Padding/spacing: skaluje się

## 9. Performance

### Next.js Optimizacje
- Static generation dla stron bez dynamiki
- Image optimization (built-in Next.js)
- CSS minification (Tailwind)
- Code splitting

### Build Time
- ~350ms page generation
- ~2.7s compilation

## 10. Zmienne Środowiska

Brak wymaganych zmiennych środowiskowych (statyczna aplikacja)

## 11. Konfiguracja Wdrożenia

### Vercel (Recommended)
```bash
# Automatycznie wykryte
- Build Command: npm run build
- Output Directory: .next
- Install Command: npm install
```

### Docker (Opcjonalnie)
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --production
COPY .next ./
COPY public ./public
EXPOSE 3000
CMD ["npm", "start"]
```

## 12. Uruchomienie Lokalnie

```bash
# Instalacja
npm install

# Dev server
npm run dev

# Build
npm run build

# Production
npm start
```

## 13. Future Enhancements

- [ ] Integracja z Formspree/Sendgrid dla emaili
- [ ] CMS (Strapi, Sanity) dla dynamicznego portfolio
- [ ] Multi-language support (EN/PL)
- [ ] Blog section
- [ ] User authentication
- [ ] Admin panel
- [ ] Analytics (Google Analytics, Hotjar)

## 14. Backup & Maintenance

- Push to GitHub regularnie
- Database backup (jeśli będzie backend)
- SSL certificate (Vercel free)
- DNS configuration

## 15. Troubleshooting

### Build fails
```bash
rm -rf .next node_modules package-lock.json
npm install
npm run build
```

### Port 3000 already in use
```bash
npm run dev -- -p 3001
```

### Tailwind styles not working
```bash
npm run build
# Check tailwind.config.ts paths
```
