const http = require('http');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const PORT = process.env.PORT || 3050;
const DATA_DIR = path.join(__dirname, 'data');
const LEADS_FILE = path.join(DATA_DIR, 'leads.json');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

function readLeads() {
  try {
    if (!fs.existsSync(LEADS_FILE)) return [];
    const raw = fs.readFileSync(LEADS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveLead(lead) {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  const list = readLeads();
  list.unshift(lead);
  fs.writeFileSync(LEADS_FILE, JSON.stringify(list, null, 2), 'utf8');
}

function sendJson(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-cache, no-store, must-revalidate'
  });
  res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
  const reqPath = (req.url || '/').split('?')[0];

  // Health endpoint
  if (reqPath === '/api/health' && req.method === 'GET') {
    return sendJson(res, 200, {
      status: 'ok',
      company: 'The Parallel Space Private Limited',
      cin: 'U74102UW2026PTC262271',
      leadsCount: readLeads().length,
      uptimeSec: Math.round(process.uptime())
    });
  }

  // Leads API
  if (reqPath === '/api/leads') {
    if (req.method === 'GET') {
      const leads = readLeads();
      return sendJson(res, 200, { ok: true, count: leads.length, leads });
    }
    if (req.method === 'POST') {
      let body = '';
      req.on('data', chunk => {
        body += chunk;
        if (body.length > 100 * 1024) req.destroy();
      });
      req.on('end', () => {
        try {
          const data = JSON.parse(body || '{}');
          const name = String(data.name || '').trim();
          const company = String(data.company || '').trim();
          const email = String(data.email || '').trim();
          const phone = String(data.phone || '').trim();
          if (!name || !company || !email || !phone) {
            return sendJson(res, 400, { ok: false, error: 'Name, company, email, and phone are required.' });
          }
          const refId = `TPS-${Math.floor(10000 + Math.random() * 90000)}`;
          const record = {
            refId,
            name,
            company,
            email,
            phone,
            spaceType: String(data.spaceType || 'Corporate HQ').trim(),
            area: String(data.area || '').trim(),
            notes: String(data.notes || '').trim(),
            createdAt: new Date().toISOString()
          };
          saveLead(record);
          return sendJson(res, 201, { ok: true, refId, lead: record });
        } catch (err) {
          return sendJson(res, 400, { ok: false, error: 'Invalid JSON payload.' });
        }
      });
      return;
    }
  }

  // Static files
  let target = reqPath === '/' || reqPath === '' ? '/index.html' : reqPath;
  const safePath = path.normalize(target).replace(/^(\.\.[/\\])+/, '');
  const filePath = path.join(__dirname, safePath);
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 Not Found');
      } else {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('500 Server Error: ' + err.message);
      }
    } else {
      res.writeHead(200, {
        'Content-Type': contentType,
        'Cache-Control': 'no-cache, no-store, must-revalidate'
      });
      res.end(content);
    }
  });
});

server.listen(PORT, '127.0.0.1', () => {
  const url = `http://localhost:${PORT}`;
  console.log('\n======================================================');
  console.log('  The Parallel Space Private Limited is live locally!');
  console.log(`  URL: ${url}`);
  console.log(`  API: ${url}/api/health | ${url}/api/leads`);
  console.log('======================================================\n');

  if (process.platform === 'win32' && process.env.AUTO_OPEN !== '0') {
    exec(`start "" "${url}"`);
  }
});
