import fs from 'fs';
import path from 'path';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const name = String(body.name || '').trim();
  const company = String(body.company || '').trim();
  const email = String(body.email || '').trim();
  const phone = String(body.phone || '').trim();

  if (!name || !company || !email || !phone) {
    return res.status(400).json({ error: 'Please complete all required fields.' });
  }

  const refId = `TPS-${Math.floor(10000 + Math.random() * 90000)}`;
  const entry = {
    refId,
    name,
    company,
    email,
    phone,
    spaceType: String(body.spaceType || '').trim(),
    area: String(body.area || '').trim(),
    notes: String(body.notes || '').trim(),
    createdAt: new Date().toISOString()
  };

  // Best-effort ephemeral log in /tmp on Vercel serverless
  try {
    const tmpFile = path.join('/tmp', 'tps-leads.json');
    let existing = [];
    if (fs.existsSync(tmpFile)) {
      existing = JSON.parse(fs.readFileSync(tmpFile, 'utf8') || '[]');
    }
    existing.unshift(entry);
    fs.writeFileSync(tmpFile, JSON.stringify(existing.slice(0, 200), null, 2));
  } catch {
    // Ignore read-only filesystem errors
  }

  return res.status(201).json({ ok: true, refId, entry });
}
