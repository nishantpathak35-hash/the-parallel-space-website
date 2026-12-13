# Asset Migration Report — External Domain Removal

**Objective:** Eliminate all runtime dependencies on `thesubtleinfra.com` and `images.unsplash.com`, storing all authorised photographs locally in WebP format with SEO-friendly filenames.

## 1. Migrated Asset Inventory

| Legacy Source URL | New Controlled Local Path (`public/images/...`) | Original Size | Optimised WebP (`1600w` / `800w`) |
| :--- | :--- | :--- | :--- |
| `images.unsplash.com/photo-1504307651254-35680f356dfd` | `/public/images/hero/bare-shell-commercial-space-stage-1.webp` | 571 KB | 279 KB / 100 KB |
| `images.unsplash.com/photo-1541888946425-d81bb19240f5` | `/public/images/hero/mep-services-coordination-stage-2.webp` | 695 KB | 385 KB / 101 KB |
| `thesubtleinfra.com/.../brian-zajac-0Etkz8lNLTM-unsplash.jpg` | `/public/images/hero/warm-shell-interior-fitout-stage-3.webp` | 541 KB | 217 KB / 56 KB |
| `thesubtleinfra.com/.../commercial-project.jpeg` | `/public/images/hero/completed-commercial-office-interior-stage-4.webp` | 405 KB | 196 KB / 63 KB |
| `thesubtleinfra.com/.../spacejoy-8e679XbGGy4-unsplash.jpg` | `/public/images/projects/corporate-office-executive-lounge.webp` | 642 KB | 248 KB / 71 KB |
| `thesubtleinfra.com/.../collov-home-design-Pf-GjKfYGO4-unsplash.jpg` | `/public/images/projects/collaborative-workspace-open-studio.webp` | 866 KB | 343 KB / 95 KB |
| `thesubtleinfra.com/.../spacejoy-YI2YkyaREHk-unsplash.jpg` | `/public/images/projects/acoustic-boardroom-executive-suite.webp` | 959 KB | 480 KB / 108 KB |
| `thesubtleinfra.com/.../redd-francisco-lIwHqW83FZk-unsplash-scaled.jpg` | `/public/images/projects/retail-flagship-interior-fitout.webp` | 566 KB | 304 KB / 110 KB |
| `thesubtleinfra.com/.../alef-morais-gf0zQ4Y6KKw-unsplash-scaled.jpg` | `/public/images/projects/hospitality-dining-architectural-fitout.webp` | 626 KB | 314 KB / 67 KB |
| Generated from Stage 4 interior | `/public/images/social/the-parallel-space-og.jpg` (`1200x630`) | — | 154 KB |
| SVG Brand Mark | `/public/images/brand/favicon.svg` | — | < 1 KB |

## 2. Verification Results
- **Repository Scan:** `Select-String` across `*.html`, `public/assets/css/*.css`, `public/assets/js/*.js`, `api/*.js`, `server.js`, `vercel.json`, `robots.txt`, and `sitemap.xml` returned **zero** matches for `thesubtleinfra` or `unsplash.com` (`ZERO_LEGACY_DOMAIN_REFS`).
- **Runtime Browser Network Check:** Confirmed all 4 hero and 5 project WebP images load with HTTP `200` from `localhost:3050`, with zero requests to `thesubtleinfra.com` or `unsplash.com`.
- **Content Security Policy Enforcement:** `vercel.json` enforces `img-src 'self' data:`, preventing external image loads at the browser layer.
