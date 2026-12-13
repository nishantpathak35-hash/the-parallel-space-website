import { loadDb, saveDb, getStorageMode } from './_lib/storage.js';
import { dispatchLeadEmails } from './_lib/mailer.js';

const LEAD_STAGES = [
  'New', 'Qualified', 'Contacted', 'Site Visit',
  'BOQ Preparation', 'Proposal Submitted', 'Negotiation', 'Won', 'Lost'
];

function isAuthorized(req) {
  const expected = process.env.ADMIN_ACCESS_TOKEN || '';
  if (!expected) return { configured: false, ok: false };
  const auth = String(req.headers.authorization || '');
  const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
  return { configured: true, ok: Boolean(token && token === expected) };
}

export default async function handler(req, res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'no-store');

  const auth = isAuthorized(req);
  if (!auth.configured) {
    return res.status(503).json({
      ok: false,
      error: 'Admin access not configured. Set ADMIN_ACCESS_TOKEN in Vercel environment variables.'
    });
  }
  if (!auth.ok) {
    return res.status(401).json({ ok: false, error: 'Unauthorized' });
  }

  const db = await loadDb();

  if (req.method === 'GET') {
    return res.status(200).json({
      ok: true,
      storageMode: getStorageMode(),
      leadStages: LEAD_STAGES,
      leads: db.leads,
      emailLogs: db.emailLogs,
      settings: db.settings,
      integrations: {
        brevoEmail: process.env.BREVO_API_KEY ? 'Connected' : 'Not Connected',
        tursoDatabase: (process.env.TURSO_DATABASE_URL && process.env.TURSO_AUTH_TOKEN) ? 'Connected' : 'Not Connected',
        googleSearchConsole: process.env.GSC_VERIFICATION_CODE ? 'Configured' : 'Not Connected',
        googleAnalytics4: process.env.GA4_MEASUREMENT_ID ? 'Configured' : 'Not Connected',
        microsoftClarity: process.env.CLARITY_PROJECT_ID ? 'Configured' : 'Not Connected'
      }
    });
  }

  if (req.method === 'POST') {
    const body = req.body && typeof req.body === 'object' ? req.body : {};

    if (body.action === 'updateLead') {
      const lead = db.leads.find(l => l.refId === body.refId);
      if (!lead) return res.status(404).json({ ok: false, error: 'Lead not found' });
      if (body.status && LEAD_STAGES.includes(body.status)) lead.status = body.status;
      if (typeof body.followUpDate === 'string') lead.followUpDate = body.followUpDate.slice(0, 30);
      if (typeof body.assignedTo === 'string') lead.assignedTo = body.assignedTo.slice(0, 100);
      if (typeof body.remarks === 'string') lead.remarks = body.remarks.slice(0, 500);
      await saveDb(db);
      return res.status(200).json({ ok: true, lead });
    }

    if (body.action === 'updateSettings') {
      if (typeof body.primaryEmail === 'string' && body.primaryEmail.trim()) {
        db.settings.primaryEmail = body.primaryEmail.trim().slice(0, 240);
      }
      if (typeof body.ccEmails === 'string') db.settings.ccEmails = body.ccEmails.trim().slice(0, 240);
      if (typeof body.sendCustomerAck === 'boolean') db.settings.sendCustomerAck = body.sendCustomerAck;
      if (typeof body.ackSubject === 'string') db.settings.ackSubject = body.ackSubject.trim().slice(0, 140);
      if (typeof body.ackMessage === 'string') db.settings.ackMessage = body.ackMessage.trim().slice(0, 600);
      await saveDb(db);
      return res.status(200).json({ ok: true, settings: db.settings });
    }

    if (body.action === 'retryEmail') {
      const lead = db.leads.find(l => l.refId === body.refId);
      if (!lead) return res.status(404).json({ ok: false, error: 'Lead not found' });
      const delivery = await dispatchLeadEmails(lead, db.settings);
      lead.emailStatus = delivery.status;
      lead.emailError = delivery.error;
      db.emailLogs.unshift({ refId: lead.refId, retried: true, ...delivery });
      db.emailLogs = db.emailLogs.slice(0, 300);
      await saveDb(db);
      return res.status(200).json({ ok: true, delivery });
    }

    return res.status(400).json({ ok: false, error: 'Unsupported action' });
  }

  return res.status(405).json({ ok: false, error: 'Method not allowed' });
}
