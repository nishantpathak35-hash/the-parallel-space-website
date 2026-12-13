(function () {
  'use strict';
  const gate = document.getElementById('authGate');
  const app = document.getElementById('adminApp');
  const tokenInput = document.getElementById('adminToken');
  const authErr = document.getElementById('authErr');
  const loginBtn = document.getElementById('loginBtn');
  const refreshBtn = document.getElementById('refreshBtn');

  let token = sessionStorage.getItem('tps_admin_token') || '';

  async function api(method, body) {
    const res = await fetch('/api/admin', {
      method,
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: body ? JSON.stringify(body) : undefined
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
    return data;
  }

  function render(data) {
    gate.style.display = 'none';
    app.style.display = 'block';

    const ints = data.integrations || {};
    document.getElementById('statusCards').innerHTML = [
      ['Storage Mode', data.storageMode],
      ['Brevo Email', ints.brevoEmail],
      ['Search Console', ints.googleSearchConsole],
      ['Analytics (GA4)', ints.googleAnalytics4],
      ['Microsoft Clarity', ints.microsoftClarity],
      ['Qualified Leads', String((data.leads || []).length)]
    ].map(([k, v]) => `
      <div class="form-surface" style="padding:18px;">
        <div style="font-size:11px; text-transform:uppercase; letter-spacing:0.08em; color:var(--stone);">${k}</div>
        <div style="font-size:18px; font-weight:600; margin-top:6px;">${v || 'Not Connected'}</div>
      </div>
    `).join('');

    const stages = data.leadStages || [];
    const leads = data.leads || [];
    document.getElementById('leadsBody').innerHTML = leads.length ? leads.map(l => `
      <tr style="border-bottom:1px solid var(--line);">
        <td style="padding:10px 8px; font-weight:600;">${l.refId}</td>
        <td style="padding:10px 8px;">${l.name} &middot; ${l.company}<br/><span style="color:var(--stone); font-size:12px;">${l.email} &middot; ${l.phone}</span></td>
        <td style="padding:10px 8px;">${l.location || 'NCR'}<br/><span style="color:var(--stone); font-size:12px;">${l.budgetRange || ''}</span></td>
        <td style="padding:10px 8px;">${l.leadSource || 'Direct'}<br/><span style="color:var(--stone); font-size:12px;">${l.landingPage || ''}</span></td>
        <td style="padding:10px 8px;">${l.emailStatus || 'pending'}${l.emailError ? `<br/><span style="color:#7F1D1D; font-size:11px;">${l.emailError}</span>` : ''}</td>
        <td style="padding:10px 8px;">
          <select data-stage-ref="${l.refId}" style="padding:6px; border:1px solid var(--line-strong);">
            ${stages.map(s => `<option value="${s}" ${s === l.status ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </td>
        <td style="padding:10px 8px;">
          ${l.emailStatus !== 'sent' ? `<button type="button" class="btn btn-line" style="min-height:32px; padding:4px 10px; font-size:12px;" data-retry-ref="${l.refId}">Retry Email</button>` : '—'}
        </td>
      </tr>
    `).join('') : '<tr><td colspan="7" style="padding:18px; color:var(--stone);">No commercial enquiries recorded yet.</td></tr>';

    const s = data.settings || {};
    document.getElementById('setPrimary').value = s.primaryEmail || '';
    document.getElementById('setCc').value = s.ccEmails || '';
    document.getElementById('setAckSubj').value = s.ackSubject || '';
    document.getElementById('setAckEnabled').checked = s.sendCustomerAck !== false;

    const logs = data.emailLogs || [];
    document.getElementById('emailLogsList').innerHTML = logs.length ? logs.slice(0, 20).map(log => `
      <div style="padding:10px; border-bottom:1px solid var(--line);">
        <strong>${log.refId}</strong> &middot; <span>${log.status}</span>
        <div style="color:var(--stone); font-size:12px;">${log.subject || ''} (${log.timestamp || ''})</div>
        ${log.error ? `<div style="color:#7F1D1D; font-size:12px;">${log.error}</div>` : ''}
      </div>
    `).join('') : '<div style="color:var(--stone);">No delivery logs yet.</div>';
  }

  async function loadDashboard() {
    authErr.classList.remove('show');
    try {
      const data = await api('GET');
      sessionStorage.setItem('tps_admin_token', token);
      render(data);
    } catch (e) {
      authErr.textContent = e.message;
      authErr.classList.add('show');
      gate.style.display = 'block';
      app.style.display = 'none';
    }
  }

  loginBtn.addEventListener('click', () => {
    token = tokenInput.value.trim();
    loadDashboard();
  });
  refreshBtn.addEventListener('click', loadDashboard);

  document.getElementById('leadsBody').addEventListener('change', async e => {
    const sel = e.target.closest('[data-stage-ref]');
    if (!sel) return;
    await api('POST', { action: 'updateLead', refId: sel.dataset.stageRef, status: sel.value });
  });

  document.getElementById('leadsBody').addEventListener('click', async e => {
    const btn = e.target.closest('[data-retry-ref]');
    if (!btn) return;
    btn.disabled = true;
    await api('POST', { action: 'retryEmail', refId: btn.dataset.retryRef });
    await loadDashboard();
  });

  document.getElementById('saveSettingsBtn').addEventListener('click', async () => {
    await api('POST', {
      action: 'updateSettings',
      primaryEmail: document.getElementById('setPrimary').value,
      ccEmails: document.getElementById('setCc').value,
      ackSubject: document.getElementById('setAckSubj').value,
      sendCustomerAck: document.getElementById('setAckEnabled').checked
    });
    const msg = document.getElementById('settingsMsg');
    msg.textContent = 'Email notification settings saved.';
    msg.classList.add('show');
  });

  if (token) loadDashboard();
})();
