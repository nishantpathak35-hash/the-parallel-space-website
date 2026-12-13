/* ==========================================================================
   The Parallel Space Private Limited — Shared Application Logic
   ========================================================================== */
(function () {
  'use strict';

  const DATA = window.TPS_DATA || {};

  // Privacy-safe analytics event dispatcher (never sends PII, file contents, or emails)
  function trackEvent(name, props) {
    try {
      const payload = { event: name, page: window.location.pathname, ...(props || {}) };
      window.dispatchEvent(new CustomEvent('tps:track', { detail: payload }));
      if (Array.isArray(window.dataLayer)) window.dataLayer.push(payload);
    } catch { /* no-op */ }
  }

  // Year in footer
  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = String(new Date().getFullYear());
  });

  // Scroll progress + sticky header shadow
  const hdr = document.getElementById('hdr');
  const prog = document.getElementById('scroll-progress');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (prog) prog.style.width = h > 0 ? `${Math.min(100, (y / h) * 100)}%` : '0%';
    if (hdr) hdr.classList.toggle('scrolled', y > 24);
  }, { passive: true });

  // Mobile drawer
  const mobileBtn = document.getElementById('mobileBtn');
  const mobileDrawer = document.getElementById('mobileMenu');
  if (mobileBtn && mobileDrawer) {
    const closeDrawer = () => {
      mobileDrawer.classList.remove('open');
      mobileBtn.setAttribute('aria-expanded', 'false');
    };
    mobileBtn.addEventListener('click', () => {
      const next = !mobileDrawer.classList.contains('open');
      mobileDrawer.classList.toggle('open', next);
      mobileBtn.setAttribute('aria-expanded', String(next));
    });
    mobileDrawer.querySelectorAll('a').forEach(a => a.addEventListener('click', closeDrawer));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });
  }

  // Track phone / email / CTA clicks (no PII)
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-track]');
    if (a) trackEvent(a.getAttribute('data-track'), { label: a.textContent.trim().slice(0, 48) });
  });

  // Hero Bare-Shell-to-Interior Transformation Sequence
  const wtMep = document.getElementById('wtMep');
  const wtFit = document.getElementById('wtFit');
  const wtFinal = document.getElementById('wtFinal');
  const stageBtns = document.querySelectorAll('#wtStageBtns .stage-pill');
  const wtPlayBtn = document.getElementById('wtPlayBtn');
  if (wtMep && wtFit && wtFinal && stageBtns.length) {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let wtIdx = reduceMotion ? 3 : 0;
    let wtPlaying = !reduceMotion;
    let wtTimer = null;

    const setStage = (i) => {
      wtIdx = (i + 4) % 4;
      wtMep.classList.toggle('revealed', wtIdx >= 1);
      wtFit.classList.toggle('revealed', wtIdx >= 2);
      wtFinal.classList.toggle('revealed', wtIdx >= 3);
      stageBtns.forEach((b, idx) => {
        const active = idx === wtIdx;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
    };

    const startTimer = () => {
      clearInterval(wtTimer);
      if (!reduceMotion) {
        wtTimer = setInterval(() => { if (wtPlaying) setStage(wtIdx + 1); }, 2100);
      }
    };

    stageBtns.forEach(b => b.addEventListener('click', () => {
      setStage(Number(b.dataset.i));
      startTimer();
    }));

    if (wtPlayBtn) {
      wtPlayBtn.addEventListener('click', () => {
        wtPlaying = !wtPlaying;
        wtPlayBtn.setAttribute('aria-label', wtPlaying ? 'Pause transformation sequence' : 'Play transformation sequence');
        wtPlayBtn.textContent = wtPlaying ? '❚❚' : '▶';
      });
    }
    setStage(wtIdx);
    startTimer();
  }

  // Technology Tabs
  const techTabs = document.getElementById('techTabs');
  const techPanel = document.getElementById('techPanel');
  if (techTabs && techPanel && Array.isArray(DATA.technology)) {
    const renderTech = (idx) => {
      const item = DATA.technology[idx] || DATA.technology[0];
      techTabs.innerHTML = DATA.technology.map((t, i) => `
        <button type="button" class="tech-tab ${i === idx ? 'active' : ''}" data-tech-idx="${i}" aria-pressed="${i === idx}">
          <div class="mono" style="font-size:11px; color:var(--tps-teal-accent);">${t.badge}</div>
          <div style="font-size:16px; font-weight:600; color:#fff; margin-top:4px;">${t.title}</div>
        </button>
      `).join('');
      techPanel.innerHTML = `
        <span class="tech-demo-note">ILLUSTRATIVE ECOSYSTEM WORKFLOW</span>
        <h3 class="serif" style="font-size:2rem; color:#fff; margin-bottom:10px;">${item.title}</h3>
        <p style="color:var(--tps-teal-accent); font-weight:600; font-size:14.5px; margin-bottom:12px;">${item.outcome}</p>
        <p style="color:var(--tps-mist); font-size:15px; margin-bottom:20px;">${item.description}</p>
        <ul style="display:grid; gap:10px; border-top:1px solid var(--tps-border-dark); padding-top:16px;">
          ${item.points.map(p => `<li style="color:#E2ECEB; font-size:14px; display:flex; gap:10px;"><span style="color:var(--tps-teal-accent);">✓</span><span>${p}</span></li>`).join('')}
        </ul>
      `;
    };
    techTabs.addEventListener('click', e => {
      const btn = e.target.closest('[data-tech-idx]');
      if (btn) renderTech(Number(btn.dataset.techIdx));
    });
    renderTech(0);
  }

  // Project Portfolio Filter & Accessible Lightbox Modal
  const projectGrid = document.getElementById('projectGrid');
  const filterBar = document.getElementById('projectFilters');
  const modal = document.getElementById('projectModal');
  if (projectGrid && Array.isArray(DATA.projects)) {
    let currentCat = 'All';
    const renderProjects = () => {
      const list = currentCat === 'All' ? DATA.projects : DATA.projects.filter(p => p.category === currentCat);
      projectGrid.innerHTML = list.map(p => `
        <article class="project-card">
          <div class="project-thumb">
            <img src="${p.image800}" srcset="${p.image800} 800w, ${p.image} 1600w" sizes="(max-width: 640px) 100vw, (max-width: 1040px) 50vw, 33vw" alt="${p.alt}" loading="lazy" decoding="async" />
          </div>
          <div class="project-body">
            <div class="project-cat">${p.category}</div>
            <h3 class="project-title">${p.title}</h3>
            <p class="project-scope">${p.scope}</p>
            <button type="button" class="project-link" data-project-id="${p.id}">
              Inspect Scope &amp; Methodology <span aria-hidden="true">→</span>
            </button>
          </div>
        </article>
      `).join('');
    };

    if (filterBar) {
      filterBar.addEventListener('click', e => {
        const btn = e.target.closest('[data-cat]');
        if (!btn) return;
        currentCat = btn.dataset.cat;
        filterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b === btn));
        renderProjects();
      });
    }

    if (modal) {
      const mClose = document.getElementById('mClose');
      const mImg = document.getElementById('mImg');
      const mCat = document.getElementById('mCat');
      const mTitle = document.getElementById('mTitle');
      const mScope = document.getElementById('mScope');
      const mApproach = document.getElementById('mApproach');
      const mMethod = document.getElementById('mMethod');
      let lastFocus = null;

      const closeModal = () => {
        modal.classList.remove('open');
        if (lastFocus) lastFocus.focus();
      };

      projectGrid.addEventListener('click', e => {
        const btn = e.target.closest('[data-project-id]');
        if (!btn) return;
        const p = DATA.projects.find(x => x.id === btn.dataset.projectId);
        if (!p) return;
        lastFocus = btn;
        mImg.src = p.image;
        mImg.alt = p.alt;
        mCat.textContent = `${p.category} · Prior Team & Studio Reference`;
        mTitle.textContent = p.title;
        mScope.textContent = p.scope;
        mApproach.textContent = p.approach;
        mMethod.textContent = p.methodology;
        modal.classList.add('open');
        mClose.focus();
        trackEvent('project_case_inspect', { projectId: p.id });
      });

      mClose.addEventListener('click', closeModal);
      modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) closeModal(); });
    }
    renderProjects();
  }

  // Enhanced Budget Estimator (Centralized Rates & Validated Inputs)
  const estRoot = document.getElementById('estimatorRoot');
  if (estRoot && DATA.estimator) {
    const cfg = DATA.estimator;
    const areaSlider = document.getElementById('areaSlider');
    const areaInput = document.getElementById('areaInput');
    const areaText = document.getElementById('areaText');
    const tierBtns = document.querySelectorAll('#tierGroup .tier-btn');
    const projTypeEl = document.getElementById('estProjectType');
    const siteCondEl = document.getElementById('estSiteCondition');
    const sysChecks = document.querySelectorAll('[data-est-sys]');
    const estAmount = document.getElementById('estAmount');
    const estBreakdown = document.getElementById('estBreakdown');
    const estWeeks = document.getElementById('estWeeks');
    const useEstimateBtn = document.getElementById('useEstimateBtn');

    let selectedTier = 'Executive';

    const formatINR = (val) => {
      if (val >= 10000000) return `₹${(val / 10000000).toFixed(2)} Cr`;
      return `₹${(val / 100000).toFixed(1)} Lakh`;
    };

    const clampArea = (raw) => {
      const n = Number(raw);
      if (!Number.isFinite(n) || n < cfg.minArea) return cfg.minArea;
      if (n > cfg.maxArea) return cfg.maxArea;
      return Math.round(n);
    };

    const computeEstimate = () => {
      const area = clampArea(areaSlider ? areaSlider.value : cfg.defaultArea);
      if (areaText) areaText.textContent = `${area.toLocaleString('en-IN')} sq.ft`;
      if (areaInput && Number(areaInput.value) !== area) areaInput.value = String(area);

      const tier = cfg.tiers[selectedTier] || cfg.tiers.Executive;
      const pTypeKey = projTypeEl ? projTypeEl.value : 'Corporate Office';
      const pType = cfg.projectTypes[pTypeKey] || { factor: 1.0, note: '' };
      const condKey = siteCondEl ? siteCondEl.value : 'Bare Shell';
      const cond = cfg.siteConditions[condKey] || { addPerSqft: 0, note: '' };

      let extraPerSqft = cond.addPerSqft;
      const selectedSystems = [];
      sysChecks.forEach(ch => {
        if (ch.checked) {
          const s = cfg.optionalSystems[ch.dataset.estSys];
          if (s) {
            extraPerSqft += s.addPerSqft;
            selectedSystems.push(s.label);
          }
        }
      });

      const effectiveRate = Math.max(900, Math.round((tier.rate * pType.factor) + extraPerSqft));
      const baseTotal = area * effectiveRate;
      const low = baseTotal * 0.95;
      const high = baseTotal * 1.05;
      const scaleWeeks = area > 25000 ? 3 : area > 15000 ? 1 : 0;

      if (estAmount) estAmount.textContent = `${formatINR(low)} – ${formatINR(high)}`;
      if (estWeeks) estWeeks.textContent = `${tier.weeksMin + scaleWeeks} – ${tier.weeksMax + scaleWeeks} Weeks`;
      if (estBreakdown) {
        estBreakdown.textContent = `Effective Rate: ₹${effectiveRate.toLocaleString('en-IN')}/sq.ft (excl. ${Math.round(cfg.gstRate * 100)}% GST) · ${tier.label} Tier`;
      }

      return { area, tier: tier.label, effectiveRate, range: `${formatINR(low)} – ${formatINR(high)}`, pTypeKey, condKey, selectedSystems };
    };

    if (areaSlider) {
      areaSlider.min = String(cfg.minArea);
      areaSlider.max = String(cfg.maxArea);
      areaSlider.addEventListener('input', () => {
        if (areaInput) areaInput.value = areaSlider.value;
        computeEstimate();
      });
    }
    if (areaInput) {
      areaInput.addEventListener('change', () => {
        const clamped = clampArea(areaInput.value);
        areaInput.value = String(clamped);
        if (areaSlider) areaSlider.value = String(clamped);
        computeEstimate();
      });
    }
    tierBtns.forEach(btn => btn.addEventListener('click', () => {
      selectedTier = btn.dataset.name;
      tierBtns.forEach(b => b.classList.toggle('active', b === btn));
      computeEstimate();
    }));
    if (projTypeEl) projTypeEl.addEventListener('change', computeEstimate);
    if (siteCondEl) siteCondEl.addEventListener('change', computeEstimate);
    sysChecks.forEach(ch => ch.addEventListener('change', computeEstimate));

    if (useEstimateBtn) {
      useEstimateBtn.addEventListener('click', () => {
        const est = computeEstimate();
        trackEvent('budget_estimator_complete', { tier: est.tier, areaBucket: est.area >= 20000 ? '20k+' : 'under-20k' });
        try { sessionStorage.setItem('tps_estimate', JSON.stringify(est)); } catch {}
        const cArea = document.getElementById('cArea');
        const cNotes = document.getElementById('cNotes');
        if (cArea && cNotes) {
          cArea.value = `${est.area.toLocaleString('en-IN')} sq.ft`;
          cNotes.value = `Indicative Estimate: ${est.range} (${est.tier} tier, ${est.pTypeKey}, ${est.condKey}).`;
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.location.href = '/contact';
        }
      });
    }
    computeEstimate();
  }

  // FAQ Accordion
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const open = !item.classList.contains('open');
      item.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
  });

  // Lead Enquiry Form (Validated + Honeypot + Double-Submit Guard + Real Backend Confirmation)
  const form = document.getElementById('consultationForm');
  if (form) {
    // Hydrate estimate if carried from Budget Estimator page
    try {
      const saved = sessionStorage.getItem('tps_estimate');
      if (saved) {
        const est = JSON.parse(saved);
        const cArea = document.getElementById('cArea');
        const cNotes = document.getElementById('cNotes');
        if (cArea && !cArea.value) cArea.value = `${Number(est.area).toLocaleString('en-IN')} sq.ft`;
        if (cNotes && !cNotes.value) cNotes.value = `Indicative Estimate: ${est.range} (${est.tier} tier, ${est.pTypeKey}, ${est.condKey}).`;
      }
    } catch {}

    const submitBtn = form.querySelector('button[type="submit"]');
    const successBox = document.getElementById('formSuccess');
    const errorBox = document.getElementById('formError');
    const fileInput = document.getElementById('cFile');
    let submitting = false;

    const ALLOWED_EXT = ['.pdf', '.xlsx', '.xls', '.csv', '.dwg', '.png', '.jpg', '.jpeg'];
    const MAX_FILE_BYTES = 5 * 1024 * 1024;

    if (fileInput) {
      fileInput.addEventListener('change', () => {
        const f = fileInput.files && fileInput.files[0];
        const field = fileInput.closest('.field');
        const errEl = field ? field.querySelector('.field-error') : null;
        if (!f) { field?.classList.remove('invalid'); return; }
        const ext = '.' + (f.name.split('.').pop() || '').toLowerCase();
        if (!ALLOWED_EXT.includes(ext)) {
          field?.classList.add('invalid');
          if (errEl) errEl.textContent = 'Unsupported file type. Upload PDF, Excel, CSV, DWG, PNG, or JPG.';
          fileInput.value = '';
        } else if (f.size > MAX_FILE_BYTES) {
          field?.classList.add('invalid');
          if (errEl) errEl.textContent = 'File exceeds 5 MB limit.';
          fileInput.value = '';
        } else {
          field?.classList.remove('invalid');
        }
      });
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (submitting) return;
      if (errorBox) { errorBox.classList.remove('show'); errorBox.textContent = ''; }

      // Validate required fields
      let valid = true;
      form.querySelectorAll('[required]').forEach(inp => {
        const field = inp.closest('.field');
        const ok = inp.type === 'checkbox' ? inp.checked : Boolean(inp.value.trim()) && inp.checkValidity();
        if (field) field.classList.toggle('invalid', !ok);
        if (!ok) valid = false;
      });
      if (!valid) {
        if (errorBox) {
          errorBox.textContent = 'Please complete all highlighted required fields before submitting.';
          errorBox.classList.add('show');
        }
        return;
      }

      const hp = document.getElementById('cWebsite');
      if (hp && hp.value.trim()) return; // Silent honeypot drop

      submitting = true;
      const origLabel = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Submitting...';

      const attachedFile = fileInput && fileInput.files && fileInput.files[0];
      const payload = {
        name: document.getElementById('cName').value.trim(),
        company: document.getElementById('cCompany').value.trim(),
        email: document.getElementById('cEmail').value.trim(),
        phone: document.getElementById('cPhone').value.trim(),
        location: (document.getElementById('cLocation')?.value || '').trim(),
        spaceType: document.getElementById('cType')?.value || '',
        area: (document.getElementById('cArea')?.value || '').trim(),
        budgetRange: (document.getElementById('cBudget')?.value || '').trim(),
        timeline: (document.getElementById('cTimeline')?.value || '').trim(),
        notes: (document.getElementById('cNotes')?.value || '').trim(),
        attachmentMeta: attachedFile ? { name: attachedFile.name, size: attachedFile.size, type: attachedFile.type } : null,
        consent: true,
        sourcePage: window.location.pathname
      };

      try {
        const res = await fetch('/api/leads', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.ok || !data.refId) {
          throw new Error(data.error || 'Unable to confirm receipt right now. Please email projects@theparallelspace.in.');
        }

        // Non-blocking FormSubmit forwarding (no fake success if primary fails)
        fetch('https://formsubmit.co/ajax/projects@theparallelspace.in', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({ _subject: `Website Enquiry (${data.refId}) — ${payload.company}`, reference: data.refId, ...payload })
        }).catch(() => {});

        form.style.display = 'none';
        if (successBox) {
          document.getElementById('formSuccessMsg').textContent =
            `Reference ${data.refId} recorded for ${payload.company}. Our team will respond within one business day.`;
          successBox.classList.add('show');
        }
        try { sessionStorage.removeItem('tps_estimate'); } catch {}
        trackEvent('lead_enquiry_submitted', { spaceType: payload.spaceType, hasAttachment: Boolean(attachedFile) });
      } catch (err) {
        if (errorBox) {
          errorBox.textContent = err.message || 'Submission failed. Please try again or email projects@theparallelspace.in.';
          errorBox.classList.add('show');
        }
      } finally {
        submitting = false;
        submitBtn.disabled = false;
        submitBtn.innerHTML = origLabel;
      }
    });
  }
})();
