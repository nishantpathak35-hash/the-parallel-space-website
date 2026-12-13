# Quality Assurance Report — The Parallel Space Website

**Environment Tested:** Local Node Server (`http://127.0.0.1:3050` / `http://localhost:3050`)  
**Date:** 2026-12-13  

## 1. Syntax & Static Checks
- `node --check server.js api/health.js api/leads.js public/assets/js/site-data.js public/assets/js/app.js` → **PASS** (exit code `0`).
- Legacy domain grep (`thesubtleinfra` / `unsplash.com`) across all source HTML, CSS, JS, API, config, `robots.txt`, and `sitemap.xml` → **PASS** (`ZERO_LEGACY_DOMAIN_REFS`).

## 2. HTTP Route & API Verification
- `GET /`, `/about`, `/services`, `/projects`, `/technology`, `/how-we-work`, `/budget-estimator`, `/contact`, `/privacy-policy`, `/terms-of-use`, `/robots.txt`, `/sitemap.xml`, `/api/health` → **PASS** (`200 OK` on all 13 routes).
- `GET /missing-page-check` → **PASS** (`404`).
- `POST /api/leads` with invalid payload → **PASS** (`400`).
- `POST /api/leads` with valid payload → **PASS** (`201 {"ok":true,"refId":"TPS-29931"}`).

## 3. Automated Browser QA (Desktop 1440px & Mobile 375px / 320px)
- **Console Errors:** **PASS** (0 console errors).
- **Network Requests:** **PASS** (23/23 requests returned HTTP `200`; zero requests to `thesubtleinfra.com` or `unsplash.com`).
- **Hero Bare-Shell Transformation:** **PASS** (stage pills `01`–`04` and pause/play toggle updated active states and visible stage layers).
- **Project Filters & Lightbox Modal:** **PASS** (`Corporate Office` -> 2, `Retail` -> 1, `All Typologies` -> 5; modal opened with full-res WebP and closed cleanly via `Escape`).
- **Technology Tabs:** **PASS** (tabs `01`–`03` switched live-region content and `aria-pressed` state).
- **Budget Estimator:** **PASS** (`10,000 sq.ft` Executive = `₹2.42 Cr – ₹2.68 Cr` / `8 – 12 Weeks`; Standard = `₹1.71 Cr – ₹1.89 Cr` / `6 – 8 Weeks`; `25,000 sq.ft` Custom = `₹8.55 Cr – ₹9.45 Cr` / `13 – 17 Weeks`).
- **Responsive Overflow (`1440px`, `768px`, `375px`, `320px`):** **PASS** (verified via viewport screenshots and accessibility snapshots; mobile drawer opened/closed cleanly on `/budget-estimator`; inline form validation verified on `/contact` without submitting external test spam).

## 4. Performance & Lighthouse Note
- Raw JPEG assets (~5.9 MB) were compressed to responsive WebP (`1600w` total ~2.7 MB, `800w` total ~771 KB), Font Awesome CDN was removed, and the primary LCP hero image is preloaded with `fetchpriority="high"`.
- **Note:** Automated Lighthouse CLI scoring was not executed against a live production HTTPS edge in this local pass (production deployment is held pending authorisation). Run Lighthouse against `https://theparallelspace.in` after deploying to record live field/lab Core Web Vitals.
