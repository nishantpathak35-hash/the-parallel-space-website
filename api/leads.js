import fs from 'fs';
import path from 'path';

const ALLOWED_EXT = new Set(['.pdf', '.xlsx', '.xls', '.csv', '.dwg', '.png', '.jpg', '.jpeg']);
const MAX_FILE_BYTES = 5 * 1024 * 1024;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_WINDOW_MS = 60 * 1000;
const RATE_MAX = 8;
const rateBuckets = new Map();

function checkRateLimit(ip) {
  const now = Date.now();
  const bucket = rateBuckets.get(ip) || [];
  const recent = bucket.filter(t => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) return false;
  recent.push(now);
  rateBuckets.set(ip, recent);
  return true;
}

export default async function handler(req, res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method not allowed' });

  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown').split(',')[0].trim();
  if (!checkRateLimit(ip)) {
    return res.status(429).json({ ok: false, error: 'Too many requests. Please wait a minute before trying again.' });
  }

  const body = req.body && typeof req.body === 'object' ? req.body : {};
  if (body.website && String(body.website).trim()) {
    return res.status(200).json({ ok: true, refId: 'TPS-FILTERED' });
  }

  const name = String(body.name || '').trim().slice(0, 120);
  const company = String(body.company || '').trim().slice(0, 160);
  const email = String(body.email || '').trim().slice(0, 160);
  const phone = String(body.phone || '').trim().slice(0, 32);
  const consent = Boolean(body.consent);

  if (!name || !company || !EMAIL_RE.test(email) || phone.replace(/\D/g, '').length < 7) {
    return res.status(400).json({ ok: false, error: 'Please provide valid contact name, company, email, and phone number.' });
  }
  if (!consent) {
    return res.status(400).json({ ok: false, error: 'Privacy consent is required before submitting.' });
  }

  let attachmentMeta = null;
  if (body.attachmentMeta && typeof body.attachmentMeta === 'object') {
    const fname = String(body.attachmentMeta.name || '').trim().slice(0, 180);
    const fsize = Number(body.attachmentMeta.size || 0);
    const ext = path.extname(fname).toLowerCase();
    if (!ALLOWED_EXT.has(ext) || !Number.isFinite(fsize) || fsize <= 0 || fsize > MAX_FILE_BYTES) {
      return res.status(400).json({ ok: false, error: 'Attachment must be PDF, Excel, CSV, DWG, PNG, or JPG up to 5 MB.' });
    }
    attachmentMeta = { name: fname, size: fsize };
  }

  const refId = `TPS-${Math.floor(10000 + Math.random() * 90000)}`;
  const entry = {
    refId,
    name,
    company,
    email,
    phone,
    location: String(body.location || '').trim().slice(0, 180),
    spaceType: String(body.spaceType || '').trim().slice(0, 80),
    area: String(body.area || '').trim().slice(0, 60),
    budgetRange: String(body.budgetRange || '').trim().slice(0, 60),
    timeline: String(body.timeline || '').trim().slice(0, 120),
    notes: String(body.notes || '').trim().slice(0, 1500),
    attachmentMeta,
    sourcePage: String(body.sourcePage || '/').slice(0, 100),
    createdAt: new Date().toISOString()
  };

  try {
    const tmpFile = path.join('/tmp', 'tps-leads.json');
    let existing = [];
    if (fs.existsSync(tmpFile)) {
      existing = JSON.parse(fs.readFileSync(tmpFile, 'utf8') || '[]');
    }
    existing.unshift(entry);
    fs.writeFileSync(tmpFile, JSON.stringify(existing.slice(0, 200), null, 2));
  } catch {
    // Ephemeral /tmp fallback ignored on read-only environments
  }

  return res.status(201).json({ ok: true, refId });
}
