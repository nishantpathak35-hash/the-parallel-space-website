# Website Audit Report — The Parallel Space Private Limited

**Target Site:** `https://theparallelspace.in/`  
**Company:** The Parallel Space Private Limited (`CIN: U74102UW2026PTC262271`)  
**Registered Office:** G-04, Ground Floor, Plot No-41, Block-B, Sector-63, Noida - 201301  
**Baseline Git Checkpoint:** `checkpoint/pre-master-audit` (`c43ae3e`)  

## 1. Initial Audit Findings
1. **External Image Dependencies (Critical):**
   - `index.html` loaded 7 images from `thesubtleinfra.com` and `images.unsplash.com` fallback URLs, plus 2 hero stage images directly from `images.unsplash.com`.
   - Total unoptimised image payload across those 9 files was ~5.9 MB JPEG, creating external domain coupling and slower LCP.
2. **Single-Page Architecture & SEO Gaps:**
   - The site was a single `index.html` file with inline `<style>` and `<script>` blocks.
   - Dedicated pages for `/about`, `/services`, `/projects`, `/technology`, `/how-we-work`, `/budget-estimator`, `/contact`, `/privacy-policy`, `/terms-of-use`, and `/404` did not exist.
   - `robots.txt`, `sitemap.xml`, `BreadcrumbList` JSON-LD, and a local `1200x630` Open Graph image were missing.
3. **Performance & Third-Party Asset Overhead:**
   - Font Awesome 6.5.1 CSS was loaded from `cdnjs.cloudflare.com` for a handful of UI icons.
   - Inline CSS/JS prevented caching across multi-page navigation.
4. **Security & Form Hardening:**
   - `vercel.json` lacked explicit `Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options`, `Referrer-Policy`, and `Permissions-Policy` headers.
   - `api/leads.js` lacked honeypot spam filtering, per-IP rate limiting, email/phone format validation, privacy consent verification, and attachment metadata validation.
5. **Corporate & Legal Compliance:**
   - Verified corporate details (Name, CIN, Registered Office, official emails) were present, but Privacy Policy and Terms of Use pages were absent. No verified corporate telephone number was present in the repository.

## 2. Issues Corrected
- Migrated all 9 authorised photographs to `/public/images/hero/` and `/public/images/projects/` and converted them to responsive WebP (`1600w` and `800w`) plus `/public/images/social/the-parallel-space-og.jpg` (`1200x630`).
- Extracted centralised design tokens (`/public/assets/css/tokens.css`), shared stylesheet (`/public/assets/css/styles.css`), centralised verified data & estimator config (`/public/assets/js/site-data.js`), and shared interactive logic (`/public/assets/js/app.js`).
- Removed Font Awesome CDN and inline scripts; replaced UI icons with inline SVGs so strict `script-src 'self'` and `img-src 'self' data:` CSP headers apply cleanly.
- Built 10 dedicated SEO-friendly pages + custom `404.html`, `robots.txt`, and `sitemap.xml`.
- Hardened `/api/leads` (`api/leads.js` and `server.js`) with validation, honeypot, rate limiting, and attachment checks.
