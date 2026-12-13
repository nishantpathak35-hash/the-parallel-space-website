/* ==========================================================================
   The Parallel Space — Static SEO Page & Sitemap Generator
   Generates 8 Service Pages, 6 Location Pages, /insights Hub, 15 Articles & sitemap.xml
   ========================================================================== */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const seoData = require('./data/seo-pages-data');
const articles = require('./data/insights-data');

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function layout({ canonical, title, description, activeNav, breadcrumbs, eyebrow, h1, lead, body, schemaExtra = '' }) {
  const navItems = [
    { href: '/about', label: 'About', key: 'about' },
    { href: '/services', label: 'Expertise', key: 'services' },
    { href: '/projects', label: 'Selected Work', key: 'projects' },
    { href: '/insights', label: 'Insights', key: 'insights' },
    { href: '/technology', label: 'Technology', key: 'technology' },
    { href: '/contact', label: 'Contact', key: 'contact' }
  ];

  const navHtml = navItems.map(n => `<a href="${n.href}"${n.key === activeNav ? ' aria-current="page"' : ''}>${n.label}</a>`).join('\n        ');
  const mobileHtml = [{ href: '/', label: 'Home', key: 'home' }, ...navItems].map(n => `<a href="${n.href}"${n.key === activeNav ? ' aria-current="page"' : ''}>${n.label}</a>`).join('\n      ');

  const bcItems = breadcrumbs.map((b, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: b.name,
    item: `https://theparallelspace.in${b.href}`
  }));

  const bcHtml = breadcrumbs.map((b, i) =>
    i === breadcrumbs.length - 1
      ? `<span aria-current="page">${b.name}</span>`
      : `<a href="${b.href}">${b.name}</a><span aria-hidden="true">/</span>`
  ).join('\n          ');

  const orgSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'LocalBusiness'],
        '@id': 'https://theparallelspace.in/#organization',
        name: 'The Parallel Space Private Limited',
        url: 'https://theparallelspace.in/',
        telephone: '+91 8368239112',
        email: 'business@theparallelspace.in',
        logo: 'https://theparallelspace.in/public/images/brand/logo-primary.svg',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'G-04, Ground Floor, Plot No-41, Block-B, Sector-63',
          addressLocality: 'Noida',
          postalCode: '201301',
          addressRegion: 'UP',
          addressCountry: 'IN'
        },
        areaServed: ['Delhi', 'Gurugram', 'Noida', 'Greater Noida', 'Ghaziabad', 'Faridabad']
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: bcItems
      }
    ]
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <meta name="description" content="${description}" />
  <link rel="canonical" href="https://theparallelspace.in${canonical}" />
  <meta name="robots" content="index, follow" />
  <link rel="icon" href="/public/images/brand/favicon.ico" sizes="any" />
  <link rel="icon" type="image/svg+xml" href="/public/images/brand/favicon.svg" />
  <link rel="apple-touch-icon" href="/public/images/brand/apple-touch-icon.png" />
  <link rel="manifest" href="/site.webmanifest" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="The Parallel Space Private Limited" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${description}" />
  <meta property="og:url" content="https://theparallelspace.in${canonical}" />
  <meta property="og:image" content="https://theparallelspace.in/public/images/social/the-parallel-space-og.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${title}" />
  <meta name="twitter:description" content="${description}" />
  <meta name="twitter:image" content="https://theparallelspace.in/public/images/social/the-parallel-space-og.jpg" />

  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/public/assets/css/tokens.css" />
  <link rel="stylesheet" href="/public/assets/css/styles.css" />
  <script type="application/ld+json">${orgSchema}</script>${schemaExtra}
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to main content</a>
  <header class="site-header" id="hdr">
    <div class="container header-inner">
      <a href="/" class="brand-lockup" aria-label="The Parallel Space Private Limited Home">
        <span class="brand-bars" aria-hidden="true"><span class="brand-bar-1"></span><span class="brand-bar-2"></span></span>
        <span class="brand-stack"><span>THE</span><span>PARALLEL</span><span>SPACE</span></span>
      </a>
      <nav class="nav-links" aria-label="Primary Navigation">
        ${navHtml}
      </nav>
      <div style="display:flex; align-items:center; gap:12px;">
        <a href="/contact" class="nav-cta">Discuss a Project</a>
        <button type="button" class="mobile-toggle" id="mobileBtn" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobileMenu">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><line x1="3" y1="7" x2="21" y2="7"/><line x1="3" y1="17" x2="21" y2="17"/></svg>
        </button>
      </div>
    </div>
  </header>

  <div class="mobile-drawer" id="mobileMenu">
    <nav aria-label="Mobile Navigation">
      ${mobileHtml}
    </nav>
    <div style="padding-top:24px; font-size:13px; color:rgba(245,240,232,0.75);">
      <div>The Parallel Space Private Limited</div>
      <div style="margin-top:4px;">+91 8368239112 &middot; business@theparallelspace.in</div>
    </div>
  </div>

  <main id="main-content">
    <section class="page-hero">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          ${bcHtml}
        </nav>
        <div class="eyebrow">${eyebrow}</div>
        <h1 class="display-title" style="max-width: 22ch; margin-bottom: 20px;">${h1}</h1>
        <p class="lead-copy">${lead}</p>
      </div>
    </section>
    ${body}
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <a href="/" class="brand-lockup" aria-label="The Parallel Space Private Limited Home" style="margin-bottom:16px;">
            <span class="brand-bars" aria-hidden="true"><span class="brand-bar-1"></span><span class="brand-bar-2"></span></span>
            <span class="brand-stack"><span>THE</span><span>PARALLEL</span><span>SPACE</span></span>
          </a>
          <p style="font-size:13.5px; color:rgba(245,240,232,0.78); max-width:300px; line-height:1.65;">
            Commercial architecture, workplace interiors, MEP engineering and turnkey design-build delivery across Delhi NCR (minimum project scope INR 15 lakh).
          </p>
          <p style="font-size:12px; color:rgba(245,240,232,0.65); margin-top:14px;">CIN: U74102UW2026PTC262271</p>
        </div>
        <div>
          <div class="footer-label">Commercial Services</div>
          <ul class="footer-links">
            <li><a href="/services/commercial-interior-design">Commercial Interior Design</a></li>
            <li><a href="/services/turnkey-office-interiors">Turnkey Office Interiors</a></li>
            <li><a href="/services/bare-shell-fit-out">Bare Shell Fit-Out</a></li>
            <li><a href="/services/coworking-interiors">Coworking Interiors</a></li>
            <li><a href="/services/retail-interiors">Retail Interiors</a></li>
          </ul>
        </div>
        <div>
          <div class="footer-label">Delhi NCR &amp; Resources</div>
          <ul class="footer-links">
            <li><a href="/locations/gurgaon">Gurgaon</a> &middot; <a href="/locations/noida">Noida</a></li>
            <li><a href="/locations/delhi">Delhi</a> &middot; <a href="/locations/greater-noida">Greater Noida</a></li>
            <li><a href="/locations/ghaziabad">Ghaziabad</a> &middot; <a href="/locations/faridabad">Faridabad</a></li>
            <li><a href="/insights">Commercial Insights</a></li>
            <li><a href="/budget-estimator">Fit-Out Cost Estimator</a></li>
          </ul>
        </div>
        <div>
          <div class="footer-label">Registered Office</div>
          <ul class="footer-links">
            <li>G-04, Ground Floor, Plot No-41, Block-B, Sector-63, Noida - 201301</li>
            <li><a href="tel:+918368239112" data-track="phone_call_click">+91 8368239112</a></li>
            <li><a href="mailto:business@theparallelspace.in" data-track="email_click">business@theparallelspace.in</a></li>
            <li><a href="/privacy-policy">Privacy Policy</a> &middot; <a href="/terms-of-use">Terms of Use</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; <span data-year>2026</span> The Parallel Space Private Limited. All Rights Reserved.</span>
        <span>Commercial Projects Only (Min. INR 15 Lakh) &middot; CIN: U74102UW2026PTC262271</span>
      </div>
    </div>
  </footer>

  <script src="/public/assets/js/site-data.js" defer></script>
  <script src="/public/assets/js/app.js" defer></script>
</body>
</html>`;
}

// 1. Generate 8 Service Pages
ensureDir(path.join(ROOT, 'services'));
for (const s of seoData.services) {
  const serviceSchema = `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: s.h1,
    provider: { '@id': 'https://theparallelspace.in/#organization' },
    areaServed: ['Delhi', 'Gurugram', 'Noida', 'Greater Noida', 'Ghaziabad', 'Faridabad'],
    description: s.description
  })}</script>`;

  const body = `
    <section class="section">
      <div class="container split-editorial">
        <div class="arch-photo" style="aspect-ratio:4/3;">
          <img src="${s.image}" alt="${s.imageAlt}" loading="lazy" />
        </div>
        <div>
          <div class="eyebrow">Commercial Capabilities</div>
          <h2 class="section-heading" style="margin-bottom:20px;">Scope &amp; technical execution.</h2>
          <ul style="display:grid; gap:12px; border-top:1px solid var(--line); padding-top:20px; margin-bottom:28px;">
            ${s.capabilities.map(c => `<li style="padding-bottom:10px; border-bottom:1px solid var(--line); font-size:15px;">${c}</li>`).join('\n            ')}
          </ul>
          <div style="display:flex; flex-wrap:wrap; gap:12px;">
            <a href="/contact" class="btn btn-ink">Discuss your project</a>
            <a href="/budget-estimator" class="btn btn-line">Estimate fit-out budget</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section band-ivory">
      <div class="container">
        <ol class="approach-list">
          <li class="approach-row">
            <span class="approach-idx">01</span>
            <h2 class="approach-title">Execution Methodology</h2>
            <p class="approach-desc">${s.methodology}</p>
          </li>
          <li class="approach-row">
            <span class="approach-idx">02</span>
            <h2 class="approach-title">Budget Planning</h2>
            <p class="approach-desc">${s.budgetNote}</p>
          </li>
          <li class="approach-row">
            <span class="approach-idx">03</span>
            <h2 class="approach-title">Project Timelines</h2>
            <p class="approach-desc">${s.timelineNote}</p>
          </li>
          <li class="approach-row">
            <span class="approach-idx">04</span>
            <h2 class="approach-title">Technology &amp; Governance</h2>
            <p class="approach-desc">Every project runs on structured BOQ-to-PO procurement tracking, daily photo-backed site progress reporting and room-by-room snag closure prior to handover. <a href="/technology" style="text-decoration:underline;">Explore our technology</a>.</p>
          </li>
        </ol>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="eyebrow">Delhi NCR Coverage</div>
        <h2 class="section-heading" style="margin-bottom:24px;">Available across major NCR commercial hubs.</h2>
        <div style="display:flex; flex-wrap:wrap; gap:14px;">
          ${seoData.locations.map(l => `<a href="/locations/${l.slug}" class="btn btn-line">${l.city}</a>`).join('\n          ')}
        </div>
      </div>
    </section>
  `;

  fs.writeFileSync(
    path.join(ROOT, 'services', `${s.slug}.html`),
    layout({
      canonical: `/services/${s.slug}`,
      title: s.title,
      description: s.description,
      activeNav: 'services',
      breadcrumbs: [
        { name: 'Home', href: '/' },
        { name: 'Expertise', href: '/services' },
        { name: s.h1, href: `/services/${s.slug}` }
      ],
      eyebrow: s.eyebrow,
      h1: s.h1,
      lead: s.intro,
      body,
      schemaExtra: serviceSchema
    }),
    'utf8'
  );
}
console.log(`Generated ${seoData.services.length} service pages`);

// 2. Generate 6 Location Pages
ensureDir(path.join(ROOT, 'locations'));
for (const loc of seoData.locations) {
  const body = `
    <section class="section">
      <div class="container split-editorial">
        <div class="arch-photo" style="aspect-ratio:4/3;">
          <img src="${loc.image}" alt="${loc.imageAlt}" loading="lazy" />
        </div>
        <div class="prose-col">
          <div class="eyebrow">Commercial Corridors</div>
          <h2 class="section-heading" style="margin-bottom:12px;">${loc.city} business districts served.</h2>
          <p><strong>Key Commercial Hubs:</strong> ${loc.hubs}</p>
          <p>${loc.localContext}</p>
          <p>${loc.logistics}</p>
          <div style="margin-top:12px; display:flex; flex-wrap:wrap; gap:12px;">
            <a href="/contact" class="btn btn-ink">Request site consultation in ${loc.city}</a>
            <a href="/budget-estimator" class="btn btn-line">Calculate ${loc.city} fit-out budget</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section band-ivory">
      <div class="container">
        <div class="eyebrow">Commercial Scope (Min. INR 15 Lakh)</div>
        <h2 class="section-heading" style="margin-bottom:28px;">Services delivered across ${loc.city}.</h2>
        <ol class="approach-list">
          <li class="approach-row"><span class="approach-idx">01</span><h3 class="approach-title"><a href="/services/bare-shell-fit-out">Bare Shell Office Fit-Outs</a></h3><p class="approach-desc">Slab-to-slab civil work, HVAC ducting, electrical tap-offs, fire sprinklers and complete turnkey office interiors.</p></li>
          <li class="approach-row"><span class="approach-idx">02</span><h3 class="approach-title"><a href="/services/turnkey-office-interiors">Turnkey Corporate Interiors</a></h3><p class="approach-desc">Single-point design, BOQ procurement, landlord NOC compliance and supervised execution.</p></li>
          <li class="approach-row"><span class="approach-idx">03</span><h3 class="approach-title"><a href="/services/coworking-interiors">Coworking &amp; Flexible Spaces</a></h3><p class="approach-desc">High-density floorplates with acoustic partitions, fresh-air engineering and phased handovers.</p></li>
          <li class="approach-row"><span class="approach-idx">04</span><h3 class="approach-title"><a href="/services/retail-interiors">Retail &amp; Showroom Fit-Outs</a></h3><p class="approach-desc">Off-site fabricated display joinery, architectural lighting and mall compliance.</p></li>
        </ol>
      </div>
    </section>
  `;

  fs.writeFileSync(
    path.join(ROOT, 'locations', `${loc.slug}.html`),
    layout({
      canonical: `/locations/${loc.slug}`,
      title: loc.title,
      description: loc.description,
      activeNav: 'services',
      breadcrumbs: [
        { name: 'Home', href: '/' },
        { name: 'Delhi NCR', href: '/services' },
        { name: loc.city, href: `/locations/${loc.slug}` }
      ],
      eyebrow: loc.eyebrow,
      h1: loc.h1,
      lead: loc.intro,
      body
    }),
    'utf8'
  );
}
console.log(`Generated ${seoData.locations.length} location pages`);

// 3. Generate Insights Hub & 15 Article Pages
ensureDir(path.join(ROOT, 'insights'));
const hubBody = `
  <section class="section">
    <div class="container">
      <div class="eyebrow">Commercial Interior Knowledge Base</div>
      <h2 class="section-heading" style="margin-bottom:32px;">Technical guides for workplace &amp; procurement leaders.</h2>
      <ol class="approach-list">
        ${articles.map((a, idx) => `
          <li class="approach-row">
            <span class="approach-idx">${String(idx + 1).padStart(2, '0')}</span>
            <div>
              <div style="font-size:11.5px; letter-spacing:0.08em; text-transform:uppercase; color:var(--stone); margin-bottom:6px;">${a.category} &middot; ${a.readTime}</div>
              <h3 class="approach-title"><a href="/insights/${a.slug}">${a.title}</a></h3>
            </div>
            <div>
              <p class="approach-desc" style="margin-bottom:10px;">${a.description}</p>
              <a href="/insights/${a.slug}" class="text-link">Read article <span aria-hidden="true">&rarr;</span></a>
            </div>
          </li>
        `).join('\n        ')}
      </ol>
    </div>
  </section>
`;

fs.writeFileSync(
  path.join(ROOT, 'insights.html'),
  layout({
    canonical: '/insights',
    title: 'Commercial Interior Insights & Guides | The Parallel Space',
    description: 'Practical guides on commercial office interior costs, bare-shell fit-outs, BOQ preparation, MEP coordination and project timelines in Delhi NCR.',
    activeNav: 'insights',
    breadcrumbs: [{ name: 'Home', href: '/' }, { name: 'Insights', href: '/insights' }],
    eyebrow: 'Insights & Resources',
    h1: 'Practical guidance on commercial fit-outs.',
    lead: 'Technical notes on budgeting, BOQ preparation, MEP coordination and execution discipline for corporate offices, coworking operators and retail spaces across Delhi NCR.',
    body: hubBody
  }),
  'utf8'
);

for (const a of articles) {
  const articleSchema = `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.description,
    datePublished: a.publishedAt,
    author: { '@id': 'https://theparallelspace.in/#organization' },
    publisher: { '@id': 'https://theparallelspace.in/#organization' },
    mainEntityOfPage: `https://theparallelspace.in/insights/${a.slug}`
  })}</script>`;

  const body = `
    <section class="section">
      <div class="container" style="max-width: 820px;">
        <div style="font-size:13px; color:var(--stone); margin-bottom:28px; padding-bottom:16px; border-bottom:1px solid var(--line);">
          ${a.category} &middot; ${a.readTime} &middot; Commercial Fit-Out Series (Minimum Scope INR 15 Lakh)
        </div>
        <div class="prose-col" style="max-width:100%;">
          ${a.sections.map(sec => `
            <h2 class="section-heading" style="font-size:1.85rem; margin-top:20px;">${sec.heading}</h2>
            <p>${sec.body}</p>
          `).join('\n          ')}
        </div>
        <div style="margin-top:44px; padding:28px; background:var(--ivory); border:1px solid var(--line);">
          <div class="eyebrow">Next Step</div>
          <h3 class="section-heading" style="font-size:1.65rem; margin-bottom:10px;">Planning a commercial fit-out in Delhi NCR?</h3>
          <p style="font-size:15px; margin-bottom:20px;">Use our planning calculator or share your floorplate brief for an itemised BOQ discussion (commercial mandates INR 15 lakh+).</p>
          <div style="display:flex; flex-wrap:wrap; gap:12px;">
            <a href="/contact" class="btn btn-ink">Discuss your project</a>
            <a href="/budget-estimator" class="btn btn-line">Open cost calculator</a>
            <a href="${a.relatedService}" class="btn btn-line">Related service</a>
          </div>
        </div>
      </div>
    </section>
  `;

  fs.writeFileSync(
    path.join(ROOT, 'insights', `${a.slug}.html`),
    layout({
      canonical: `/insights/${a.slug}`,
      title: `${a.title} | The Parallel Space`,
      description: a.description,
      activeNav: 'insights',
      breadcrumbs: [
        { name: 'Home', href: '/' },
        { name: 'Insights', href: '/insights' },
        { name: a.title, href: `/insights/${a.slug}` }
      ],
      eyebrow: `Insights · ${a.category}`,
      h1: a.title,
      lead: a.intro,
      body,
      schemaExtra: articleSchema
    }),
    'utf8'
  );
}
console.log(`Generated /insights hub + ${articles.length} articles`);

// 4. Generate complete XML Sitemap
const urls = [
  { loc: '/', priority: '1.0', freq: 'weekly' },
  { loc: '/about', priority: '0.8', freq: 'monthly' },
  { loc: '/services', priority: '0.9', freq: 'monthly' },
  { loc: '/projects', priority: '0.9', freq: 'monthly' },
  { loc: '/technology', priority: '0.8', freq: 'monthly' },
  { loc: '/how-we-work', priority: '0.8', freq: 'monthly' },
  { loc: '/budget-estimator', priority: '0.9', freq: 'monthly' },
  { loc: '/insights', priority: '0.9', freq: 'weekly' },
  { loc: '/contact', priority: '0.9', freq: 'monthly' },
  ...seoData.services.map(s => ({ loc: `/services/${s.slug}`, priority: '0.9', freq: 'monthly' })),
  ...seoData.locations.map(l => ({ loc: `/locations/${l.slug}`, priority: '0.9', freq: 'monthly' })),
  ...articles.map(a => ({ loc: `/insights/${a.slug}`, priority: '0.8', freq: 'monthly' })),
  { loc: '/privacy-policy', priority: '0.3', freq: 'yearly' },
  { loc: '/terms-of-use', priority: '0.3', freq: 'yearly' }
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>https://theparallelspace.in${u.loc}</loc><lastmod>2026-12-13</lastmod><changefreq>${u.freq}</changefreq><priority>${u.priority}</priority></url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemapXml, 'utf8');
console.log(`Updated sitemap.xml with ${urls.length} URLs`);
