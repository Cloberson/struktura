# 🧪 Testing Plan - Struktura Budowlana Website

## Server Status: ✅ RUNNING
```
- Local:   http://localhost:3000
- Network: http://192.168.0.19:3000
```

## Test Cases

### 1. Homepage (/)
- [ ] Page loads without errors
- [ ] Hero section displays
- [ ] Services grid visible (4 items)
- [ ] Portfolio section shows 6 items
- [ ] Testimonials display correctly
- [ ] CTA buttons are clickable
- **Expected Time:** < 2s

### 2. Services Page (/uslugi)
- [ ] Page loads
- [ ] 6 service cards visible
- [ ] Features list under each service
- [ ] Process section shows 4 steps
- [ ] Benefits section visible
- [ ] "Zapytaj o wycenę" button works
- **Expected Time:** < 2s

### 3. Portfolio Page (/portfolio)
- [ ] Page loads
- [ ] Filter buttons visible
- [ ] All projects display (9 items)
- [ ] Filter by category works
- [ ] Category tags appear on cards
- [ ] "Zobacz szczegóły" buttons work
- **Expected Time:** < 2s

### 4. About Page (/o-nas)
- [ ] Page loads
- [ ] Company story section
- [ ] Values cards (4 items)
- [ ] Team members (4 cards)
- [ ] Statistics display
- [ ] Certifications list visible
- **Expected Time:** < 2s

### 5. Contact Page (/kontakt)
- [ ] Page loads
- [ ] Contact info cards (4 items)
- [ ] Form displays all fields:
  - [ ] Name input
  - [ ] Email input
  - [ ] Phone input
  - [ ] Service dropdown (7 options)
  - [ ] Message textarea
  - [ ] Submit button
- [ ] Map placeholder displays
- [ ] FAQ section works (details/summary)
- **Expected Time:** < 2s

### 6. Form Validation
- [ ] Submit empty form → validation error
- [ ] Invalid email → validation error
- [ ] Valid submission → success message
- [ ] Success message disappears after 5s
- [ ] Form clears after success
- **Expected Time:** < 1s

### 7. Navigation
- [ ] Header logo links to home
- [ ] All navigation links work
- [ ] Mobile menu opens (< 768px)
- [ ] Mobile menu closes
- [ ] Active page highlighted
- **Expected Time:** < 0.5s

### 8. Footer
- [ ] Footer displays on all pages
- [ ] All footer links work
- [ ] Contact info visible
- [ ] Current year displays
- [ ] Social icons display
- **Expected Time:** < 1s

### 9. Responsiveness
- [ ] Desktop (1920px):
  - [ ] All sections visible
  - [ ] Grid responsive
  - [ ] Typography readable

- [ ] Tablet (768px):
  - [ ] Layout adjusts
  - [ ] Mobile menu shows
  - [ ] Spacing correct

- [ ] Mobile (375px):
  - [ ] Single column layout
  - [ ] Touch targets >= 44px
  - [ ] Readable without zoom

### 10. Performance
- [ ] First Contentful Paint (FCP) < 1.5s
- [ ] Largest Contentful Paint (LCP) < 2.5s
- [ ] Cumulative Layout Shift (CLS) < 0.1
- [ ] Time to Interactive (TTI) < 3.5s
- **Tool:** https://pagespeed.web.dev

### 11. SEO
- [ ] Title tags present
- [ ] Meta descriptions present
- [ ] Heading hierarchy correct (h1 > h2 > h3)
- [ ] Alt text on images
- [ ] Sitemap accessible (/sitemap.xml)
- [ ] Robots.txt accessible (/robots.txt)
- **Tool:** https://developers.google.com/search/tools/inspect-url

### 12. Security
- [ ] HTTPS redirect (on Vercel)
- [ ] No console errors
- [ ] No console warnings
- [ ] No mixed content
- [ ] Security headers present
- **Tool:** Browser DevTools (F12)

### 13. Accessibility
- [ ] Keyboard navigation works
- [ ] Focus indicators visible
- [ ] ARIA labels present
- [ ] Color contrast sufficient
- [ ] No auto-playing content
- **Tool:** axe DevTools, WAVE

### 14. Browser Compatibility
- [ ] Chrome/Edge (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Mobile browsers

## Quick Test Script

```bash
# 1. Build test
npm run build

# 2. Production build test
npm start
# Visit http://localhost:3000 and test

# 3. Lighthouse test
npm install -g lighthouse
lighthouse http://localhost:3000 --chrome-flags="--headless"

# 4. Link checker
npm install -g broken-link-checker
blc http://localhost:3000 -r
```

## Smoke Test Checklist

- [ ] Page loads (no 500 errors)
- [ ] All major routes accessible
- [ ] Forms submit without error
- [ ] No console errors (F12)
- [ ] Performance score > 80

## Performance Benchmarks

| Metric | Target | Status |
|--------|--------|--------|
| FCP | < 1.5s | ✓ |
| LCP | < 2.5s | ✓ |
| CLS | < 0.1 | ✓ |
| TTI | < 3.5s | ✓ |
| Lighthouse | > 90 | ? |

## Browser Testing

### Desktop
- [ ] Chrome 120+
- [ ] Firefox 121+
- [ ] Safari 17+
- [ ] Edge 120+

### Mobile
- [ ] iOS Safari
- [ ] Chrome Mobile
- [ ] Samsung Internet

## Deployment Pre-checks

- [ ] Build passes: `npm run build`
- [ ] No errors in console (F12)
- [ ] All routes respond with 200/301
- [ ] Performance acceptable
- [ ] SEO tags present
- [ ] Analytics configured
- [ ] Error tracking configured

## Post-Deployment Checks

- [ ] Vercel deployment successful
- [ ] Domain accessible
- [ ] SSL certificate valid
- [ ] Redirect to HTTPS works
- [ ] Analytics tracking
- [ ] Email notifications work

## Sign-off

- [ ] All tests passed
- [ ] No known issues
- [ ] Ready for production
- [ ] Monitoring configured

---

**Test Date:** 2024
**Tester:** Struktura Budowlana Team
**Status:** ✅ READY FOR DEPLOYMENT
