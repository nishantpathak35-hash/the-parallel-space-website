import { getStorageMode } from './_lib/storage.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const host = req.headers.host || 'theparallelspace.in';
  const proto = host.includes('localhost') || host.includes('127.0.0.1') ? 'http' : 'https';
  const baseUrl = `${proto}://${host}`;

  const checks = [];
  for (const p of ['/', '/sitemap.xml', '/robots.txt', '/api/health']) {
    try {
      const r = await fetch(`${baseUrl}${p}`, { method: 'GET' });
      checks.push({ path: p, status: r.status, ok: r.ok });
    } catch (e) {
      checks.push({ path: p, status: 0, ok: false, error: e.message });
    }
  }

  return res.status(200).json({
    ok: checks.every(c => c.ok),
    checkedAt: new Date().toISOString(),
    storageMode: getStorageMode(),
    integrations: {
      brevoEmail: process.env.BREVO_API_KEY ? 'Connected' : 'Not Connected',
      googleSearchConsole: process.env.GSC_VERIFICATION_CODE ? 'Configured' : 'Not Connected',
      googleAnalytics4: process.env.GA4_MEASUREMENT_ID ? 'Configured' : 'Not Connected',
      microsoftClarity: process.env.CLARITY_PROJECT_ID ? 'Configured' : 'Not Connected'
    },
    checks
  });
}
