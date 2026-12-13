/* ==========================================================================
   The Parallel Space — Lead CRM, Email Logs & Admin Settings Storage
   Supports Turso HTTP API (when TURSO_DATABASE_URL + TURSO_AUTH_TOKEN are set)
   with automatic fallback to local data/leads-db.json or /tmp/tps-db.json.
   ========================================================================== */
import fs from 'fs';
import path from 'path';

const LOCAL_FILE = path.join(process.cwd(), 'data', 'tps-db.json');
const TMP_FILE = path.join('/tmp', 'tps-db.json');

const DEFAULT_DB = {
  leads: [],
  emailLogs: [],
  settings: {
    primaryEmail: process.env.LEAD_NOTIFICATION_EMAIL || 'business@theparallelspace.in',
    ccEmails: process.env.LEAD_CC_EMAILS || '',
    sendCustomerAck: true,
    ackSubject: 'Enquiry Received | The Parallel Space Private Limited',
    ackMessage: 'Thank you for sharing your commercial project requirements with The Parallel Space Private Limited. Our engineering and project team will review your brief and respond within one business day.'
  }
};

function readFileDb() {
  for (const f of [LOCAL_FILE, TMP_FILE]) {
    try {
      if (fs.existsSync(f)) {
        const parsed = JSON.parse(fs.readFileSync(f, 'utf8') || '{}');
        return {
          leads: Array.isArray(parsed.leads) ? parsed.leads : [],
          emailLogs: Array.isArray(parsed.emailLogs) ? parsed.emailLogs : [],
          settings: { ...DEFAULT_DB.settings, ...(parsed.settings || {}) }
        };
      }
    } catch { /* try next */ }
  }
  return structuredClone(DEFAULT_DB);
}

function writeFileDb(db) {
  const payload = JSON.stringify(db, null, 2);
  try {
    const dir = path.dirname(LOCAL_FILE);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(LOCAL_FILE, payload, 'utf8');
    return true;
  } catch {
    try {
      fs.writeFileSync(TMP_FILE, payload, 'utf8');
      return true;
    } catch {
      return false;
    }
  }
}

async function tursoExec(sql, args = []) {
  const rawUrl = process.env.TURSO_DATABASE_URL || '';
  const token = process.env.TURSO_AUTH_TOKEN || '';
  if (!rawUrl || !token) return null;
  const httpUrl = rawUrl.replace(/^libsql:\/\//i, 'https://').replace(/\/+$/, '') + '/v2/pipeline';
  const res = await fetch(httpUrl, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      requests: [
        { type: 'execute', stmt: { sql, args: args.map(v => ({ type: 'text', value: String(v ?? '') })) } },
        { type: 'close' }
      ]
    })
  });
  if (!res.ok) throw new Error(`Turso HTTP ${res.status}`);
  return res.json();
}

async function ensureTursoTable() {
  if (!process.env.TURSO_DATABASE_URL || !process.env.TURSO_AUTH_TOKEN) return false;
  await tursoExec('CREATE TABLE IF NOT EXISTS tps_kv (k TEXT PRIMARY KEY, v TEXT NOT NULL)');
  return true;
}

export async function loadDb() {
  try {
    if (await ensureTursoTable()) {
      const data = await tursoExec('SELECT v FROM tps_kv WHERE k = ?', ['main_db']);
      const row = data?.results?.[0]?.response?.result?.rows?.[0]?.[0]?.value;
      if (row) {
        const parsed = JSON.parse(row);
        return {
          leads: Array.isArray(parsed.leads) ? parsed.leads : [],
          emailLogs: Array.isArray(parsed.emailLogs) ? parsed.emailLogs : [],
          settings: { ...DEFAULT_DB.settings, ...(parsed.settings || {}) }
        };
      }
      return structuredClone(DEFAULT_DB);
    }
  } catch { /* fallback to file */ }
  return readFileDb();
}

export async function saveDb(db) {
  try {
    if (await ensureTursoTable()) {
      await tursoExec(
        'INSERT INTO tps_kv (k, v) VALUES (?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v',
        ['main_db', JSON.stringify(db)]
      );
      return true;
    }
  } catch { /* fallback to file */ }
  return writeFileDb(db);
}

export function getStorageMode() {
  if (process.env.TURSO_DATABASE_URL && process.env.TURSO_AUTH_TOKEN) return 'turso-sqlite';
  if (process.env.VERCEL) return 'ephemeral-tmp';
  return 'local-json';
}
