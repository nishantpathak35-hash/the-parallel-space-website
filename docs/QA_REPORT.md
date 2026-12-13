# Quality Assurance Report — Flagship Redesign

**Environment Tested:** Local Node Server (`http://127.0.0.1:3050` / `http://localhost:3050`)  
**Date:** 2026-12-13  

## 1. Static, Route & Asset Verification
- `node --check` on `server.js`, `api/health.js`, `api/leads.js`, `public/assets/js/site-data.js`, `public/assets/js/app.js` → **PASS**.
- Legacy domain grep (`thesubtleinfra` / `unsplash.com`) across HTML, CSS, JS, API, config, `robots.txt`, and `sitemap.xml` → **PASS** (`ZERO_LEGACY_DOMAIN_REFS`).
- All **17** tested routes & hero WebP assets returned `200 OK`.

## 2. Automated Browser QA (Desktop `1440×900` & Mobile `375×812`, `320×812`)
- **Console & Network:** **PASS** — `0` console errors, `25/25` requests `200 OK`, zero requests to `thesubtleinfra.com` or `unsplash.com`.
- **Full-Width Hero Transformation:** **PASS** — All 4 spatially locked stages (`01 / Bare Shell` .. `04 / Completion`) and `Pause/Play` toggle verified visually and functionally.
- **Expertise Index:** **PASS** — Clicking rows `02`, `03`, `05` dynamically updated the sticky architectural preview image.
- **Selected Work & Lightbox:** **PASS** — Asymmetric portfolio grid rendered cleanly; lightbox modal opened and closed via `Escape`.
- **Budget Estimator:** **PASS** — `Essential` (`₹1.71 Cr – ₹1.89 Cr`), `Executive` (`₹2.42 Cr – ₹2.68 Cr`), and `Bespoke` (`₹3.42 Cr – ₹3.78 Cr`) calculated accurately at `10,000 sq.ft`.
- **Responsive Overflow & Mobile Drawer:** **PASS** — Verified at `1440px`, `375px`, and `320px` across `/`, `/services`, and `/contact` (initial `320px` `/contact` overflow fixed in `styles.css` and re-verified with cache bypassed).
- **Contact Form Inline Validation:** **PASS** — Empty-field submission triggered per-field errors and `.alert-error` banner without sending network requests.
