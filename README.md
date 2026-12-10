# redflag.tech

Statyczna strona RedFlag pod GitHub Pages.

## Struktura
- `index.html` strona główna (jedna strona z sekcjami)
- `assets/css/style.css` style, mobile-first, jedna reguła = jedna linia
- `assets/js/main.js` menu mobilne i zgoda na cookies (localStorage, 12 mies.)
- `assets/img/logo.svg`, `logo-wordmark.svg` logo
- `404.html`, `robots.txt`, `sitemap.xml`, `CNAME`, `favicon.svg`

## Publikacja
1. Wgraj zawartość do repozytorium (gałąź `main`, katalog główny).
2. Settings > Pages > Source: Deploy from a branch > `main` / `root`.
3. Domena: `CNAME` zawiera `redflag.tech`. W DNS ustaw rekordy A na adresy GitHub Pages oraz CNAME `www` na `<konto>.github.io`.
4. Włącz Enforce HTTPS.

## Do uzupełnienia
- XXXX użytkowników (sekcje Standard i O nas)
- historie klientów, link do Bookings/MS Forms, adres e-mail
- `assets/img/og-image.png` (1200x630) do podglądów w social media
- decyzja: polityki z valcreon.com czy własne podstrony
