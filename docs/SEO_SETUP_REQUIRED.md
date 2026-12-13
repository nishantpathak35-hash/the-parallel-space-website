# Owner Action Checklist — External Accounts, Email & Verification (INR 0)

All website code, SEO landing pages, CRM storage adapters, and transactional email templates are implemented. Complete the following **free-tier** owner setup steps to activate external accounts:

## 1. Automatic Email Lead Delivery (Brevo Free Tier — 300 emails/day, INR 0)
1. Create a free Brevo account at `https://www.brevo.com/` and verify sender domain `theparallelspace.in` (Brevo will provide exact SPF/DKIM/DMARC TXT records to add in GoDaddy DNS alongside your existing Google Workspace MX records).
2. Generate a Brevo API v3 key and add these environment variables in **Vercel → Project (`the-parallel-space`) → Settings → Environment Variables**:
   - `BREVO_API_KEY` = your Brevo API key
   - `LEAD_NOTIFICATION_EMAIL` = `business@theparallelspace.in` (comma-separated for multiple recipients)
   - `LEAD_SENDER_EMAIL` = `business@theparallelspace.in`
   - `ADMIN_ACCESS_TOKEN` = a strong secret passphrase to unlock `/admin`
3. *(Optional Free Persistent DB)* Create a free Turso database (`turso.tech`) and set `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN` in Vercel so CRM leads & email logs persist permanently across serverless cold starts.

## 2. Google Search Console, Bing Webmaster & Analytics (INR 0)
1. **Google Search Console:** Add domain property `theparallelspace.in`, copy the Google DNS TXT verification token into GoDaddy DNS, verify ownership, and submit `https://theparallelspace.in/sitemap.xml`.
2. **Bing Webmaster Tools:** Import directly from Google Search Console or verify via DNS TXT and submit `https://theparallelspace.in/sitemap.xml`.
3. **Google Analytics 4 & Microsoft Clarity:** Create free properties, copy your GA4 Measurement ID (`G-...`) and Clarity Project ID, and set `GA4_MEASUREMENT_ID` / `CLARITY_PROJECT_ID` in Vercel env (or load them behind your consent banner).

## 3. Google Business Profile (Local SEO — INR 0)
- **Primary Category:** `Interior Designer` / `Architectural Designer` (Commercial & Office Fit-Out Contractor)
- **Business Name:** `The Parallel Space Private Limited`
- **Address / Service Area:** `G-04, Ground Floor, Plot No-41, Block-B, Sector-63, Noida - 201301` · Service Areas: `Gurugram`, `Noida`, `Greater Noida`, `New Delhi`, `Ghaziabad`, `Faridabad`
- **Phone:** `+91 8368239112` · **Website:** `https://theparallelspace.in/`
