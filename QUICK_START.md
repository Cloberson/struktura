# 🚀 QUICK START - Wdrażanie na Produkcję

## Opcja 1: Wdrażanie na Vercel (Rekomendowana - 5 minut)

### Krok 1: Zaloguj się do Vercel
```bash
cd E:\source\CMS\struktura-website
vercel login
```

Otwórz przeglądarkę i potwierdź login na Vercel.

### Krok 2: Deploy
```bash
vercel --prod
```

Odpowiedz na pytania:
- `Set up and deploy "..."?` → Yes
- `Which scope?` → Your personal account
- `Link to existing project?` → No
- `What's your project's name?` → struktura-budowlana-website
- `In which directory is your code?` → ./
- `Want to override the settings?` → No

### Krok 3: Done! 🎉
```
✓ Deployed to https://struktura-budowlana-website.vercel.app
```

---

## Opcja 2: Wdrażanie przez GitHub (10 minut)

### Krok 1: Stwórz repo na GitHub
1. https://github.com/new
2. Repository name: `struktura-budowlana-website`
3. Public
4. Create

### Krok 2: Wypchnij kod
```bash
cd E:\source\CMS\struktura-website

# Ustaw main branch
& 'C:\Program Files\Git\bin\git.exe' branch -M main

# Dodaj remote (zamień USERNAME)
& 'C:\Program Files\Git\bin\git.exe' remote add origin https://github.com/USERNAME/struktura-budowlana-website.git

# Push
& 'C:\Program Files\Git\bin\git.exe' push -u origin main
```

### Krok 3: Importuj na Vercel
1. https://vercel.com/new
2. "Import Git Repository"
3. Wpisz URL: `https://github.com/USERNAME/struktura-budowlana-website`
4. Import
5. Deploy

### Krok 4: Done! 🎉
```
✓ Deployed to https://struktura-budowlana-website.vercel.app
```

---

## Opcja 3: Docker (Zaawansowane)

```bash
docker build -t struktura-website .
docker run -p 3000:3000 struktura-website
```

---

## Sprawdzenie czy działa

```bash
# Development
npm run dev
# http://localhost:3000

# Production build
npm run build
npm start
```

---

## Status serwera dev

Serwer dev jest WCIĄŻ URUCHOMIONY na:
```
http://localhost:3000
```

Otwórz w przeglądarce i sprawdź!

---

## Następne kroki

- [ ] Wdróż na produkcję (wybierz opcję 1, 2 lub 3)
- [ ] Skonfiguruj custom domain (opcjonalnie)
- [ ] Skonfiguruj email (w formularzu kontaktowym)
- [ ] Dodaj Google Analytics
- [ ] Skonfiguruj SEO

Viel Erfolg! 🎉
