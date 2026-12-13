import path from 'path';
import { loadDb, saveDb } from './_lib/storage.js';
import { dispatchLeadEmails } from './_lib/mailer.js';

const ALLOWED_EXT = new Set(['.pdf', '.xlsx', '.xls', '.csv', '.dwg', '.png', '.jpg', '.jpeg']);
const MAX_FILE_BYTES = 5 * 1024 * 1024;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const VALID_BUDGETS = new Set([
  'INR 15-25 lakh',
  'INR 25-50 lakh',
  'INR 50 lakh-1 crore',
  'INR 1-2 crore',
  'INR 2-5 crore',
  'INR 5 crore+'
]);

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
  const designation = String(body.designation || '').trim().slice(0, 100);
  const email = String(body.email || '').trim().toLowerCase().slice(0, 160);
  const phone = String(body.phone || '').trim().slice(0, 32);
  const propertyType = String(body.propertyType || body.spaceType || 'Corporate workplaces').trim().slice(0, 80);
  const budgetRange = String(body.budgetRange || '').trim().slice(0, 60);
  const consent = Boolean(body.consent);

  if (/residential|home\s*interior|kitchen/i.test(propertyType)) {
    return res.status(400).json({ ok: false, error: 'The Parallel Space undertakes commercial projects only (minimum INR 15 lakh).' });
  }
  if (budgetRange && !VALID_BUDGETS.has(budgetRange)) {
    return res.status(400).json({ ok: false, error: 'Please select a valid commercial project budget (minimum INR 15 lakh).' });
  }
  if (!name || !company || !EMAIL_RE.test(email) || phone.replace(/\D/g, '').length < 7) {
    return res.status(400).json({ ok: false, error: 'Please provide valid name, organisation, business email, and mobile number.' });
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

  const db = await loadDb();

  // Duplicate enquiry detection (same email + company within 10 minutes)
  const tenMinsAgo = Date.now() - 10 * 60 * 1000;
  const dup = db.leads.find(l =>
    l.email === email &&
    l.company.toLowerCase() === company.toLowerCase() &&
    new Date(l.createdAt).getTime() > tenMinsAgo
  );
  if (dup) {
    return res.status(200).json({ ok: true, refId: dup.refId, duplicate: true });
  }

  const refId = `TPS-${Math.floor(10000 + Math.random() * 90000)}`;
  const entry = {
    refId,
    name,
    company,
    designation,
    email,
    phone,
    location: String(body.location || '').trim().slice(0, 180),
    propertyType,
    area: String(body.area || '').trim().slice(0, 60),
    condition: String(body.condition || '').trim().slice(0, 80),
    scope: String(body.scope || '').trim().slice(0, 160),
    mobilisationDate: String(body.mobilisationDate || body.timeline || '').trim().slice(0, 100),
    budgetRange: budgetRange || 'INR 15-25 lakh',
    notes: String(body.notes || '').trim().slice(0, 1500),
    attachmentMeta,
    leadSource: String(body.leadSource || 'Direct').slice(0, 120),
    utm: body.utm && typeof body.utm === 'object' ? body.utm : null,
    landingPage: String(body.landingPage || body.sourcePage || '/contact').slice(0, 120),
    status: 'New',
    followUpDate: '',
    assignedTo: '',
    remarks: '',
    emailStatus: 'pending',
    emailError: null,
    createdAt: new Date().toISOString()
  };

  // Save to database BEFORE sending email
  db.leads.unshift(entry);
  db.leads = db.leads.slice(0, 500);
  await saveDb(db);

  // Dispatch branded notification & acknowledgement emails
  const delivery = await dispatchLeadEmails(entry, db.settings);
  entry.emailStatus = delivery.status;
  entry.emailError = delivery.error;
  db.emailLogs.unshift({ refId, ...delivery });
  db.emailLogs = db.emailLogs.slice(0, 300);
  await saveDb(db);

  return res.status(201).json({
    ok: true,
    refId,
    emailStatus: delivery.status
  });
}
