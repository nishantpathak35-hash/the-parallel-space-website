const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT || 3050);
const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, 'data');
const LEADS_FILE = path.join(DATA_DIR, 'leads.json');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.ico': 'image/x-icon'
};

const CLEAN_PAGES = new Set([
  '/', '/about', '/services', '/projects', '/technology',
  '/how-we-work', '/budget-estimator', '/contact', '/insights', '/admin',
  '/privacy-policy', '/terms-of-use'
]);

const ALLOWED_EXT = new Set(['.pdf', '.xlsx', '.xls', '.csv', '.dwg', '.png', '.jpg', '.jpeg']);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function ensureDataFile() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(LEADS_FILE)) fs.writeFileSync(LEADS_FILE, '[]', 'utf8');
}

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'X-Content-Type-Options': 'nosniff' });
  res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];

  if (urlPath === '/api/health' && req.method === 'GET') {
    return sendJson(res, 200, {
      status: 'ok',
      company: 'The Parallel Space Private Limited',
      cin: 'U74102UW2026PTC262271',
      runtime: 'local-node',
      timestamp: new Date().toISOString()
    });
  }

  if (urlPath === '/api/leads' && req.method === 'POST') {
    let raw = '';
    req.on('data', chunk => {
      raw += chunk;
      if (raw.length > 1024 * 1024) req.destroy();
    });
    req.on('end', () => {
      try {
        const body = JSON.parse(raw || '{}');
        const name = String(body.name || '').trim();
        const company = String(body.company || '').trim();
        const email = String(body.email || '').trim();
        const phone = String(body.phone || '').trim();
        if (!name || !company || !EMAIL_RE.test(email) || phone.replace(/\D/g, '').length < 7) {
          return sendJson(res, 400, { ok: false, error: 'Please provide valid contact details.' });
        }
        if (!body.consent) {
          return sendJson(res, 400, { ok: false, error: 'Privacy consent is required.' });
        }
        if (body.attachmentMeta && body.attachmentMeta.name) {
          const ext = path.extname(String(body.attachmentMeta.name)).toLowerCase();
          if (!ALLOWED_EXT.has(ext) || Number(body.attachmentMeta.size) > 5 * 1024 * 1024) {
            return sendJson(res, 400, { ok: false, error: 'Invalid attachment metadata.' });
          }
        }
        ensureDataFile();
        const leads = JSON.parse(fs.readFileSync(LEADS_FILE, 'utf8') || '[]');
        const refId = `TPS-${Math.floor(10000 + Math.random() * 90000)}`;
        leads.unshift({ refId, name, company, email, phone, createdAt: new Date().toISOString() });
        fs.writeFileSync(LEADS_FILE, JSON.stringify(leads.slice(0, 500), null, 2), 'utf8');
        return sendJson(res, 201, { ok: true, refId });
      } catch {
        return sendJson(res, 400, { ok: false, error: 'Invalid request payload.' });
      }
    });
    return;
  }

  let targetRel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
  if (CLEAN_PAGES.has(urlPath) && urlPath !== '/') {
    targetRel = `${urlPath.slice(1)}.html`;
  } else if (/^\/(services|locations|insights)\/[a-z0-9-]+$/.test(urlPath)) {
    targetRel = `${urlPath.slice(1)}.html`;
  }

  const resolved = path.normalize(path.join(ROOT, targetRel));
  if (!resolved.startsWith(ROOT)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  if (fs.existsSync(resolved) && fs.statSync(resolved).isFile()) {
    const ext = path.extname(resolved).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'X-Content-Type-Options': 'nosniff'
    });
    return fs.createReadStream(resolved).pipe(res);
  }

  const notFound = path.join(ROOT, '404.html');
  res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
  if (fs.existsSync(notFound)) return fs.createReadStream(notFound).pipe(res);
  return res.end('404 Not Found');
});

server.listen(PORT, () => {
  console.log(`The Parallel Space local server listening on http://localhost:${PORT}`);
});
