# 📦 Instrukcja Wdrażania na GitHub i Vercel

## Krok 1: Przygotowanie GitHub (Ręczne)

### 1a. Stwórz konto GitHub (jeśli nie masz)
- Przejdź do: https://github.com
- Kliknij "Sign up"
- Wypełnij dane i potwierdź email

### 1b. Stwórz nowe repozytorium
1. Zaloguj się na GitHub.com
2. Kliknij **"+"** w górnym prawym rogu
3. Wybierz **"New repository"**
4. Wpisz nazwę: `struktura-budowlana-website`
5. Opis: `Profesjonalna strona www firmy budowlanej z Koszalina`
6. Wybierz **Public** (dla Vercel free)
7. **NIE** inicjalizuj README, .gitignore czy LICENSE (mamy je już)
8. Kliknij **"Create repository"**

### 1c. GitHub pokaże instrukcje - użyj "...or push an existing repository from the command line"

## Krok 2: Wypchnij kod do GitHub

Uruchom poniższe komendy w PowerShell w katalogu `E:\source\CMS\structura-website`:

```powershell
cd E:\source\CMS\structura-website

# Zmień main na master (GitHub domyślnie chce main)
& 'C:\Program Files\Git\bin\git.exe' branch -M main

# Dodaj remote URL (zastąp USERNAME swoją nazwą użytkownika GitHub)
& 'C:\Program Files\Git\bin\git.exe' remote add origin https://github.com/USERNAME/struktura-budowlana-website.git

# Wypchnij kod
& 'C:\Program Files\Git\bin\git.exe' push -u origin main
```

Gdy się pojawi prompt, wpisz:
- **Username**: Twoja nazwa użytkownika GitHub
- **Password**: Wygenerowany Personal Access Token (PAT)

### Jak wygenerować Personal Access Token?

1. GitHub.com → Settings (u góry po kliknięciu na avatar)
2. Developer settings → Personal access tokens → Tokens (classic)
3. Generate new token
4. Nazwa: `Struktura Vercel Deploy`
5. Zaznacz: `repo` (pełny dostęp do repozytoriów)
6. Kliknij "Generate token"
7. **Skopiuj token** (będzie widoczny tylko raz!)
8. Użyj tego tokenu zamiast hasła w `git push`

## Krok 3: Wdrażanie na Vercel

### 3a. Stwórz konto Vercel
1. Przejdź na: https://vercel.com
2. Kliknij "Sign up"
3. Wybierz "Continue with GitHub"
4. Autoryzuj dostęp

### 3b. Importuj projekt
1. Na dashboardzie Vercel kliknij **"Add New..."** → **"Project"**
2. Kliknij **"Import Git Repository"**
3. Wpisz URL: `https://github.com/USERNAME/struktura-budowlana-website.git`
4. Kliknij "Import"

### 3c. Konfiguracja projektu
Vercel automatycznie wykryje Next.js. Ustawienia:
- **Framework**: Next.js ✓
- **Build Command**: `npm run build` ✓
- **Output Directory**: `.next` ✓
- **Install Command**: `npm install` ✓

Kliknij **"Deploy"**

### 3d. Czekaj na deployment
Vercel:
1. Zainstaluje zależności
2. Zbuduje projekt
3. Wdroży na produkcję
4. Poda URL: `https://struktura-budowlana-website.vercel.app`

## Krok 4: Custom Domain (Opcjonalnie)

Jeśli chcesz własną domenę (np. struktura-budowlana.pl):

### 4a. Kup domenę
- godaddy.com, nazwa.pl, domeny.pl itp.

### 4b. Dodaj do Vercel
1. W Vercel: Project Settings → Domains
2. Kliknij "Add Domain"
3. Wpisz domenę
4. Vercel pokaże DNS records
5. Skopiuj te rekordy do panelu domeny (u dostawcy)

### 4c. Czekaj na propagację
DNS propaguje się przez 24-48 godzin. Po tym strona będzie dostępna pod nową domeną.

## Krok 5: Konfiguracja Email (Opcjonalnie)

Aby formularz kontaktowy wysyłał emaile, musisz dodać backend lub usługę:

### Opcja A: Formspree (Najprostsze)
1. Przejdź na: https://formspree.io
2. Kliknij "Sign Up"
3. Wpisz email
4. Skopiuj endpoint
5. Edytuj `app/kontakt/page.tsx` - zmień `handleSubmit` na POST do Formspree

### Opcja B: SendGrid/Mailgun
1. Załóż konto
2. Wygeneruj API Key
3. Dodaj to do Vercel Environment Variables
4. Utwórz API route w `app/api/send-email/route.ts`

## Krok 6: Monitoring i Maintenance

### Vercel Dashboard
- Deployments: Historia deployów
- Analytics: Statystyki odwiedzin
- Settings: Zmienne środowiskowe
- Logs: Logi aplikacji

### Automatyczne deployowanie
- Każdy push do `main` → automatyczny deploy ✓

### CI/CD Pipeline
- Vercel automatycznie uruchamia `npm run build`
- Jeśli build się nie powiedzie, deployment jest zatrzymany
- Email notification o błędach

## Troubleshooting

### ❌ "Cannot find module"
```bash
npm install
npm run build
```

### ❌ "Build timeout"
Vercel timeout to 12 minut. Jeśli build trwa dłużej, optymalizuj projekt.

### ❌ "Domain not working"
- Czekaj 24-48h na DNS propagację
- Sprawdź DNS records w panelu domeny

### ❌ Git push nie działa
```bash
# Sprawdź connection
& 'C:\Program Files\Git\bin\git.exe' remote -v

# Jeśli błędny URL, zmień:
& 'C:\Program Files\Git\bin\git.exe' remote set-url origin https://github.com/USERNAME/repo.git
```

## Finalne kroki

1. ✅ Kod na GitHub
2. ✅ Wdrożone na Vercel
3. ✅ Dostępne na vercel.app lub custom domain
4. ✅ Automatyczne deployowanie włączone
5. ✅ Skonfiguruj email (opcjonalne)

## 🎉 Gotowe!

Twoja strona www firmy budowlanej jest LIVE!

**Adres produkcji:** `https://struktura-budowlana-website.vercel.app`

---

## Potrzebna pomoc?

- Vercel docs: https://vercel.com/docs
- Next.js docs: https://nextjs.org/docs
- GitHub docs: https://docs.github.com
