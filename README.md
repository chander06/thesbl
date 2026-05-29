# SBL™ Company — sito web

Sito statico (HTML/CSS/JS). Nessuna build necessaria.

## Deploy su GitHub Pages
1. Carica tutti i file nella **root** del repository (non in una sottocartella).
2. Repo → **Settings → Pages** → *Build and deployment* → **Deploy from a branch** → branch `main`, cartella `/ (root)` → **Save**.
3. Il file `.nojekyll` è già incluso: serve a far servire correttamente la cartella `assets/`.
4. (Opzionale) Dominio personalizzato: Settings → Pages → *Custom domain* → inserisci il dominio e crea un file `CNAME` con dentro il dominio.

## Da aggiornare prima del lancio
- Sostituisci `https://thesblcompany.com/` con il dominio reale in: `index.html` (canonical, og:url, JSON-LD), `robots.txt`, `sitemap.xml`.
- `lastmod` in `sitemap.xml` alla data di pubblicazione.

## File
- `index.html` — pagina principale
- `assets/styles.css`, `assets/app.js`, `assets/logo.svg`, `assets/og-image.png`
- `robots.txt`, `sitemap.xml`, `.nojekyll`
