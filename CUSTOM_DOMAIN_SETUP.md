# 🌐 Custom Domain Setup Guide

## Opcja 1: Nazwa.pl (Najpopularniejszy w Polsce)

### Krok 1: Kup domenę
1. https://www.nazwa.pl
2. Szukaj: `struktura-budowlana.pl`
3. Dodaj do koszyka
4. Zapłać

### Krok 2: Wyślij do Vercel
1. Vercel Dashboard → Select Project
2. Settings → Domains
3. "Add Domain"
4. Wpisz: `struktura-budowlana.pl`
5. "Add"

### Krok 3: Skonfiguruj DNS w Nazwa.pl
1. Zaloguj na nazwa.pl
2. Moje Domeny → struktura-budowlana.pl
3. Zarządzaj DNS
4. Usuń stare rekordy A i AAAA
5. Dodaj DNS records z Vercel:
   - Type A: `76.76.19.19`
   - Type AAAA: `2606:4700:3c3c::60ec:4a1b`
   - Type CNAME: `cname.vercel-dns.com`

### Krok 4: Czekaj na propagację
```bash
# Sprawdzenie propagacji
nslookup struktura-budowlana.pl

# Powinno pokazać Vercel IP
# ~15-30 minut
```

---

## Opcja 2: GoDaddy (Międzynarodowy)

### Krok 1: Kup domenę
1. https://www.godaddy.com
2. Search: `struktura-budowlana.pl`
3. Add to Cart
4. Checkout

### Krok 2: Configure DNS
1. GoDaddy Dashboard → Domains
2. struktura-budowlana.pl → DNS
3. Edit DNS Records

### Krok 3: Dodaj Vercel Records
- A Record: `76.76.19.19`
- AAAA: `2606:4700:3c3c::60ec:4a1b`

### Krok 4: Verify w Vercel
1. Vercel → Domains → Your Domain
2. "Verify DNS Configuration"
3. Czekaj na potwierdzenie

---

## Opcja 3: Niaga.pl (Lokalny)

### Krok 1: Rejestracja
1. https://www.niaga.pl
2. Szukaj domeny
3. Rejestruj

### Krok 2: Panel Niagi
1. Zaloguj
2. Moje Domeny
3. Edytuj DNS
4. Dodaj Vercel records

### Krok 3: Vercel Setup
Jak w poprzednich opcjach

---

## Fast DNS Propagation

### Cloudflare (Rekomendowane)
1. https://www.cloudflare.com
2. "Add Site"
3. Wpisz domenę
4. Cloudflare pokaże nameservers
5. Zmień nameservers w dostawcy domeny:
   - NS1: `ns1.cloudflare.com`
   - NS2: `ns2.cloudflare.com`
6. W Cloudflare dodaj record:
   - CNAME: `struktura-budowlana-website.vercel-dns.com`
7. Ready w ~10 minut!

---

## Weryfikacja DNS

```bash
# Sprawdź A record
nslookup struktura-budowlana.pl

# Powinno zwrócić: 76.76.19.19

# Sprawdź CNAME
nslookup www.struktura-budowlana.pl

# Powinno wskazywać na Vercel
```

---

## SSL Certificate

Vercel automatycznie:
- Generuje SSL z Let's Encrypt
- Odnawia przed wygaśnięciem
- Dodaje HTTPS redirect
- Ustawia security headers

---

## Email Forwarding

### Opcja A: Nazwa.pl Forwarding
1. Nazwa.pl → Moje Domeny
2. E-mail
3. Utwórz forwarding:
   - From: `info@struktura-budowlana.pl`
   - To: `real-email@gmail.com`

### Opcja B: Google Workspace
1. https://workspace.google.com
2. "Get Started"
3. Wybierz domenę
4. Potwierdź posiadanie
5. Skonfiguruj MX records

---

## HTTPS Redirect

Vercel automatycznie redirectuje HTTP → HTTPS.

Test:
```bash
curl -i http://struktura-budowlana.pl
# Powinno pokazać 301 redirect do https://
```

---

## Subdomain Setup (Opcjonalnie)

```
www.struktura-budowlana.pl → struktura-budowlana.pl
blog.struktura-budowlana.pl → inny serwis
api.struktura-budowlana.pl → backend API
```

W Vercel:
1. Settings → Domains
2. "Add Domain"
3. www.struktura-budowlana.pl
4. "Add"

DNS record:
- Type: CNAME
- Value: `cname.vercel-dns.com`

---

## Analytics

### Google Analytics Setup
1. https://analytics.google.com
2. "Create Property"
3. Nazwa: "Struktura Budowlana Website"
4. Skopiuj Measurement ID
5. Edytuj `app/layout.tsx`
6. Dodaj:
```tsx
import { GoogleAnalytics } from '@next/third-parties/google'

export default function RootLayout() {
  return (
	<>
	  <GoogleAnalytics gaId="G-XXXXXXXXXX" />
	  {/* ... */}
	</>
  )
}
```
7. Rebuild i deploy

### Vercel Analytics (Wbudowany)
1. Vercel Dashboard → Analytics
2. Automatycznie śledzi:
   - Web Vitals
   - Requests
   - Deployments
   - Performance

---

## Search Console Setup

1. https://search.google.com/search-console
2. "Property" → URL prefix
3. Wpisz: `https://struktura-budowlana.pl`
4. Verify property (DNS TXT record)
5. Submit sitemap: `/sitemap.xml`

---

## Status Check

Po wdrożeniu custom domain:

```bash
# Test DNS propagation
host struktura-budowlana.pl

# Test HTTPS
curl -I https://struktura-budowlana.pl

# Test performance
lighthouse https://struktura-budowlana.pl

# Test security
curl -I https://struktura-budowlana.pl | grep -i security
```

---

## Troubleshooting

### ❌ Domain nie rozwiązuje się

```bash
# Sprawdzenie DNS
nslookup struktura-budowlana.pl

# Może wymagać 24-48h
# Czekaj lub skontaktuj się z dostawcą
```

### ❌ SSL certificate pending

- Czekaj 15-30 minut
- Refresh page
- Sprawdzenie w Vercel Dashboard

### ❌ Stara strona się pokazuje

```bash
# Clear DNS cache (Windows)
ipconfig /flushdns

# Clear cache (macOS)
sudo dscacheutil -flushcache

# Clear cache (Linux)
sudo systemctl restart nscd
```

### ❌ Email forwarding nie działa

- Sprawdzenie MX records
- Kontakt z dostawcą domeny
- Czekaj na propagację (24h)

---

## Sertyfikat SSL

Vercel udostępnia darmowy Let's Encrypt SSL dla wszystkich domen.

Status:
1. Vercel Dashboard → Settings → Domains
2. Sprawdzenie "Valid Certificate"
3. ✅ = SSL aktywny

---

## Final Checklist

- [ ] Domena zakupiona
- [ ] DNS records dodane w dostawcy
- [ ] Vercel domain configured
- [ ] DNS propaguje się (`nslookup`)
- [ ] SSL certificate valid
- [ ] HTTPS redirect works
- [ ] Email forwarding active
- [ ] Analytics configured
- [ ] Search Console verified

---

## URLs Po Setup

- **Main site:** https://struktura-budowlana.pl
- **WWW:** https://www.struktura-budowlana.pl
- **Email:** info@struktura-budowlana.pl
- **Analytics:** Google Analytics Dashboard
- **Search:** Google Search Console

---

## Support

- Vercel Docs: https://vercel.com/docs/concepts/projects/custom-domains
- Let's Encrypt: https://letsencrypt.org
- DNS Help: https://www.whatsmydns.net
