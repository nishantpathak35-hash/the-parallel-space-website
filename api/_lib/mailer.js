/* ==========================================================================
   The Parallel Space — Transactional Email Delivery (Brevo Free Tier API)
   Zero paid dependencies; keeps API credentials strictly server-side.
   ========================================================================== */
function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildLeadHtml(lead) {
  const digits = String(lead.phone || '').replace(/\D/g, '');
  const waNum = digits.length === 10 ? `91${digits}` : digits;
  const rows = [
    ['Reference', lead.refId],
    ['Client Name', lead.name],
    ['Company', lead.company],
    ['Designation', lead.designation || '—'],
    ['Work Email', lead.email],
    ['Mobile Number', lead.phone],
    ['Project Location', lead.location || '—'],
    ['Property Type', lead.propertyType || '—'],
    ['Carpet Area', lead.area || '—'],
    ['Existing Condition', lead.condition || '—'],
    ['Budget Range', lead.budgetRange || '—'],
    ['Scope of Work', lead.scope || '—'],
    ['Expected Mobilisation', lead.mobilisationDate || '—'],
    ['Attachment', lead.attachmentMeta ? `${lead.attachmentMeta.name} (${Math.round(lead.attachmentMeta.size / 1024)} KB)` : 'None'],
    ['Landing Page', lead.landingPage || lead.sourcePage || '/contact'],
    ['Lead Source / UTM', lead.leadSource || 'Direct'],
    ['Submitted At', lead.createdAt]
  ];

  return `
  <div style="font-family:Arial,Helvetica,sans-serif;background:#F5F0E8;padding:32px 16px;color:#292820;">
    <div style="max-width:640px;margin:0 auto;background:#FFFFFF;border:1px solid #DCD7CE;padding:32px;">
      <div style="border-bottom:2px solid #292820;padding-bottom:16px;margin-bottom:24px;">
        <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#B99C6C;font-weight:700;">THE PARALLEL SPACE PRIVATE LIMITED</div>
        <h1 style="font-size:20px;margin:6px 0 0 0;color:#292820;">New Commercial Project Enquiry</h1>
      </div>
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        ${rows.map(([k, v]) => `
          <tr>
            <td style="padding:8px 12px 8px 0;border-bottom:1px solid #EEEAE2;color:#79766E;width:38%;vertical-align:top;">${escapeHtml(k)}</td>
            <td style="padding:8px 0;border-bottom:1px solid #EEEAE2;color:#292820;font-weight:600;">${escapeHtml(v)}</td>
          </tr>`).join('')}
      </table>
      ${lead.notes ? `<div style="margin-top:20px;padding:14px;background:#F5F0E8;font-size:14px;"><strong>Project Notes:</strong><br/>${escapeHtml(lead.notes)}</div>` : ''}
      <div style="margin-top:24px;display:flex;gap:10px;flex-wrap:wrap;">
        <a href="tel:${escapeHtml(lead.phone)}" style="display:inline-block;padding:10px 16px;background:#292820;color:#F5F0E8;text-decoration:none;font-size:13px;font-weight:600;">Call Client</a>
        <a href="mailto:${escapeHtml(lead.email)}?subject=${encodeURIComponent(`Re: ${lead.refId} — The Parallel Space`)}" style="display:inline-block;padding:10px 16px;border:1px solid #292820;color:#292820;text-decoration:none;font-size:13px;font-weight:600;">Reply to Client</a>
        ${waNum ? `<a href="https://wa.me/${escapeHtml(waNum)}" style="display:inline-block;padding:10px 16px;border:1px solid #B99C6C;color:#292820;text-decoration:none;font-size:13px;font-weight:600;">WhatsApp Client</a>` : ''}
      </div>
    </div>
  </div>`;
}

function buildAckHtml(lead, settings) {
  return `
  <div style="font-family:Arial,Helvetica,sans-serif;background:#F5F0E8;padding:32px 16px;color:#292820;">
    <div style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #DCD7CE;padding:32px;">
      <div style="border-bottom:2px solid #292820;padding-bottom:16px;margin-bottom:22px;">
        <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#B99C6C;font-weight:700;">THE PARALLEL SPACE PRIVATE LIMITED</div>
        <h1 style="font-size:20px;margin:6px 0 0 0;color:#292820;">Enquiry Confirmation &middot; ${escapeHtml(lead.refId)}</h1>
      </div>
      <p style="font-size:14.5px;line-height:1.65;">Dear ${escapeHtml(lead.name)},</p>
      <p style="font-size:14.5px;line-height:1.65;">${escapeHtml(settings.ackMessage)}</p>
      <div style="margin:20px 0;padding:14px;background:#F5F0E8;font-size:13.5px;">
        <div><strong>Reference Number:</strong> ${escapeHtml(lead.refId)}</div>
        <div><strong>Organisation:</strong> ${escapeHtml(lead.company)}</div>
        <div><strong>Location:</strong> ${escapeHtml(lead.location || 'Delhi NCR')}</div>
        <div><strong>Indicative Budget:</strong> ${escapeHtml(lead.budgetRange || 'Commercial Mandate')}</div>
      </div>
      <p style="font-size:12.5px;color:#79766E;line-height:1.6;margin-top:24px;">
        The Parallel Space Private Limited &middot; CIN: U74102UW2026PTC262271<br/>
        G-04, Ground Floor, Plot No-41, Block-B, Sector-63, Noida - 201301<br/>
        +91 8368239112 &middot; business@theparallelspace.in
      </p>
    </div>
  </div>`;
}

async function sendViaBrevo({ toList, ccList, replyTo, subject, htmlContent }) {
  const apiKey = process.env.BREVO_API_KEY || '';
  if (!apiKey) return { ok: false, status: 'pending_provider_config', error: 'BREVO_API_KEY not configured' };

  const senderEmail = process.env.LEAD_SENDER_EMAIL || 'business@theparallelspace.in';
  const payload = {
    sender: { name: 'The Parallel Space', email: senderEmail },
    to: toList.map(email => ({ email })),
    subject,
    htmlContent
  };
  if (ccList.length) payload.cc = ccList.map(email => ({ email }));
  if (replyTo) payload.replyTo = { email: replyTo };

  const res = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': apiKey, 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    return { ok: false, status: 'failed', error: `Brevo ${res.status}: ${errText.slice(0, 180)}` };
  }
  const data = await res.json().catch(() => ({}));
  return { ok: true, status: 'sent', messageId: data.messageId || null };
}

export async function dispatchLeadEmails(lead, settings) {
  const rawPrimary = process.env.LEAD_NOTIFICATION_EMAIL || settings.primaryEmail || 'business@theparallelspace.in';
  const toList = rawPrimary.split(',').map(s => s.trim()).filter(Boolean);
  const rawCc = process.env.LEAD_CC_EMAILS || settings.ccEmails || '';
  const ccList = rawCc.split(',').map(s => s.trim()).filter(Boolean);

  const subject = `New Commercial Enquiry | ${lead.company} | ${lead.location || 'Delhi NCR'} | ${lead.budgetRange || 'Commercial'}`;
  const notifyRes = await sendViaBrevo({
    toList,
    ccList,
    replyTo: lead.email,
    subject,
    htmlContent: buildLeadHtml(lead)
  });

  let ackRes = null;
  if (notifyRes.ok && settings.sendCustomerAck !== false) {
    ackRes = await sendViaBrevo({
      toList: [lead.email],
      ccList: [],
      replyTo: toList[0],
      subject: `${settings.ackSubject || 'Enquiry Received'} (${lead.refId})`,
      htmlContent: buildAckHtml(lead, settings)
    });
  }

  return {
    status: notifyRes.status,
    error: notifyRes.error || null,
    subject,
    recipients: toList,
    ackStatus: ackRes ? ackRes.status : 'skipped',
    timestamp: new Date().toISOString()
  };
}
