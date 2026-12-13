/* ==========================================================================
   The Parallel Space Private Limited — Flagship Interactive Layer
   ========================================================================== */
(function () {
  'use strict';
  const DATA = window.TPS_DATA || {};

  function trackEvent(name, props) {
    try {
      const payload = { event: name, page: window.location.pathname, ...(props || {}) };
      window.dispatchEvent(new CustomEvent('tps:track', { detail: payload }));
      if (Array.isArray(window.dataLayer)) window.dataLayer.push(payload);
    } catch { /* no-op */ }
  }

  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = String(new Date().getFullYear());
  });

  // Transparent-to-solid header transition
  const hdr = document.getElementById('hdr');
  if (hdr) {
    const onScroll = () => hdr.classList.toggle('scrolled', window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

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

  // Flagship 4-Stage Spatially Locked Hero Transformation
  const stageImgs = document.querySelectorAll('.hero-stage-img');
  const stageBtns = document.querySelectorAll('.stage-btn');
  const stageBarFill = document.getElementById('stageBarFill');
  const stageToggle = document.getElementById('stageToggle');
  if (stageImgs.length === 4 && stageBtns.length === 4) {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const durations = [1650, 1750, 2100, 2600];
    let current = reduceMotion ? 3 : 0;
    let playing = !reduceMotion;
    let timer = null;

    const showStage = (idx) => {
      current = (idx + 4) % 4;
      stageImgs.forEach((img, i) => img.classList.toggle('is-visible', i <= current));
      stageBtns.forEach((b, i) => {
        const active = i === current;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      if (stageBarFill) stageBarFill.style.width = `${(current + 1) * 25}%`;
    };

    const scheduleNext = () => {
      clearTimeout(timer);
      if (playing && !reduceMotion) {
        timer = setTimeout(() => {
          showStage(current + 1);
          scheduleNext();
        }, durations[current] || 3200);
      }
    };

    stageBtns.forEach(b => b.addEventListener('click', () => {
      showStage(Number(b.dataset.stage));
      scheduleNext();
    }));

    if (stageToggle) {
      if (reduceMotion) stageToggle.style.display = 'none';
      stageToggle.addEventListener('click', () => {
        playing = !playing;
        stageToggle.textContent = playing ? 'Pause' : 'Play';
        stageToggle.setAttribute('aria-label', playing ? 'Pause architectural transformation' : 'Play architectural transformation');
        scheduleNext();
      });
    }

    showStage(current);
    scheduleNext();
  }

  // Editorial Expertise Index (Changing Architectural Photograph)
  const expIndex = document.getElementById('expertiseIndex');
  const expImg = document.getElementById('expertiseImg');
  const expCap = document.getElementById('expertiseCaption');
  if (expIndex && expImg && Array.isArray(DATA.expertiseIndex)) {
    const activateExp = (idx) => {
      const item = DATA.expertiseIndex[idx];
      if (!item) return;
      expIndex.querySelectorAll('.expertise-row').forEach((r, i) => r.classList.toggle('active', i === idx));
      expImg.src = item.image;
      expImg.alt = item.caption;
      if (expCap) expCap.textContent = item.caption;
    };
    expIndex.addEventListener('click', e => {
      const row = e.target.closest('.expertise-row');
      if (row) activateExp(Number(row.dataset.expIdx));
    });
    expIndex.addEventListener('mouseover', e => {
      const row = e.target.closest('.expertise-row');
      if (row) activateExp(Number(row.dataset.expIdx));
    });
    expIndex.addEventListener('focusin', e => {
      const row = e.target.closest('.expertise-row');
      if (row) activateExp(Number(row.dataset.expIdx));
    });
  }

  // Selected Work Asymmetric Grid & Lightbox
  const workGrid = document.getElementById('workGrid');
  const filterBar = document.getElementById('projectFilters');
  const modal = document.getElementById('projectModal');
  if (workGrid && Array.isArray(DATA.projects)) {
    let activeCat = 'All';
    const renderWork = () => {
      const list = activeCat === 'All' ? DATA.projects : DATA.projects.filter(p => p.category === activeCat);
      workGrid.innerHTML = list.map((p, idx) => {
        const spanClass = activeCat === 'All' ? p.span : (idx === 0 ? 'span-12' : 'span-6');
        return `
          <article class="work-item ${spanClass}">
            <button type="button" class="work-media" data-project-id="${p.id}" aria-label="Inspect ${p.title}" style="text-align:left; width:100%;">
              <img src="${p.image800}" srcset="${p.image800} 800w, ${p.image} 1600w" sizes="(max-width: 1080px) 100vw, 60vw" alt="${p.alt}" loading="lazy" decoding="async" />
            </button>
            <div class="work-meta">
              <h3 class="work-title">${p.title}</h3>
              <span class="work-cat">${p.category}</span>
            </div>
            <p class="work-desc">${p.summary}</p>
          </article>
        `;
      }).join('');
    };

    if (filterBar) {
      filterBar.addEventListener('click', e => {
        const btn = e.target.closest('[data-cat]');
        if (!btn) return;
        activeCat = btn.dataset.cat;
        filterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b === btn));
        renderWork();
      });
    }

    if (modal) {
      const mClose = document.getElementById('mClose');
      const mImg = document.getElementById('mImg');
      const mCat = document.getElementById('mCat');
      const mTitle = document.getElementById('mTitle');
      const mOverview = document.getElementById('mOverview');
      const mApproach = document.getElementById('mApproach');
      let lastFocus = null;

      const closeModal = () => {
        modal.classList.remove('open');
        if (lastFocus) lastFocus.focus();
      };

      workGrid.addEventListener('click', e => {
        const trigger = e.target.closest('[data-project-id]');
        if (!trigger) return;
        const p = DATA.projects.find(x => x.id === trigger.dataset.projectId);
        if (!p) return;
        lastFocus = trigger;
        mImg.src = p.image;
        mImg.alt = p.alt;
        mCat.textContent = `${p.category} · Spatial Exploration`;
        mTitle.textContent = p.title;
        mOverview.textContent = p.overview;
        mApproach.textContent = p.approach;
        modal.classList.add('open');
        mClose.focus();
        trackEvent('project_inspect', { id: p.id });
      });

      mClose.addEventListener('click', closeModal);
      modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) closeModal(); });
    }
    renderWork();
  }

  // Budget Estimator (Verified Rates: Essential 1800, Executive 2550, Bespoke 3600)
  const estRoot = document.getElementById('estimatorRoot');
  if (estRoot && DATA.estimator) {
    const cfg = DATA.estimator;
    const areaSlider = document.getElementById('areaSlider');
    const areaInput = document.getElementById('areaInput');
    const areaText = document.getElementById('areaText');
    const typeEl = document.getElementById('estProjectType');
    const condEl = document.getElementById('estSiteCondition');
    const locEl = document.getElementById('estLocation');
    const specBtns = document.querySelectorAll('#specGroup .spec-btn');
    const estAmount = document.getElementById('estAmount');
    const estBreakdown = document.getElementById('estBreakdown');
    const estWeeks = document.getElementById('estWeeks');
    const useEstimateBtn = document.getElementById('useEstimateBtn');

    let selectedTier = 'Executive';

    const formatINR = (val) => val >= 10000000 ? `₹${(val / 10000000).toFixed(2)} Cr` : `₹${(val / 100000).toFixed(1)} Lakh`;

    const clampArea = (raw) => {
      const n = Number(raw);
      if (!Number.isFinite(n) || n < cfg.minArea) return cfg.minArea;
      if (n > cfg.maxArea) return cfg.maxArea;
      return Math.round(n);
    };

    const compute = () => {
      const area = clampArea(areaSlider ? areaSlider.value : cfg.defaultArea);
      if (areaText) areaText.textContent = `${area.toLocaleString('en-IN')} sq.ft`;
      if (areaInput && Number(areaInput.value) !== area) areaInput.value = String(area);

      const tier = cfg.tiers[selectedTier] || cfg.tiers.Executive;
      const typeKey = typeEl ? typeEl.value : 'Corporate workplaces';
      const typeFactor = cfg.projectTypes[typeKey] || 1.0;
      const condKey = condEl ? condEl.value : 'Bare Shell';
      const condDelta = cfg.siteConditions[condKey] || 0;

      const effectiveRate = Math.max(900, Math.round((tier.rate * typeFactor) + condDelta));
      const base = area * effectiveRate;
      const low = base * 0.95;
      const high = base * 1.05;
      const scaleWeeks = area > 25000 ? 3 : area > 15000 ? 1 : 0;

      if (estAmount) estAmount.textContent = `${formatINR(low)} – ${formatINR(high)}`;
      if (estWeeks) estWeeks.textContent = `${tier.weeksMin + scaleWeeks} – ${tier.weeksMax + scaleWeeks} Weeks`;
      if (estBreakdown) {
        estBreakdown.textContent = `Indicative rate ₹${effectiveRate.toLocaleString('en-IN')}/sq.ft (excl. taxes) · ${tier.label} specification`;
      }

      return {
        area,
        tier: tier.label,
        typeKey,
        condKey,
        location: locEl ? locEl.value.trim() : '',
        range: `${formatINR(low)} – ${formatINR(high)}`
      };
    };

    if (areaSlider) {
      areaSlider.addEventListener('input', () => {
        if (areaInput) areaInput.value = areaSlider.value;
        compute();
      });
    }
    if (areaInput) {
      areaInput.addEventListener('change', () => {
        const c = clampArea(areaInput.value);
        areaInput.value = String(c);
        if (areaSlider) areaSlider.value = String(c);
        compute();
      });
    }
    specBtns.forEach(btn => btn.addEventListener('click', () => {
      selectedTier = btn.dataset.tier;
      specBtns.forEach(b => b.classList.toggle('active', b === btn));
      compute();
    }));
    if (typeEl) typeEl.addEventListener('change', compute);
    if (condEl) condEl.addEventListener('change', compute);

    if (useEstimateBtn) {
      useEstimateBtn.addEventListener('click', () => {
        const est = compute();
        try { sessionStorage.setItem('tps_estimate', JSON.stringify(est)); } catch {}
        trackEvent('budget_estimator_submit', { tier: est.tier });
        window.location.href = '/contact';
      });
    }
    compute();
  }

  // Contact / Project Brief Form
  const form = document.getElementById('consultationForm');
  if (form) {
    try {
      const saved = sessionStorage.getItem('tps_estimate');
      if (saved) {
        const est = JSON.parse(saved);
        const cArea = document.getElementById('cArea');
        const cLoc = document.getElementById('cLocation');
        const cNotes = document.getElementById('cNotes');
        if (cArea && !cArea.value) cArea.value = `${Number(est.area).toLocaleString('en-IN')} sq.ft`;
        if (cLoc && !cLoc.value && est.location) cLoc.value = est.location;
        if (cNotes && !cNotes.value) cNotes.value = `Indicative estimate (${est.tier}, ${est.typeKey}, ${est.condKey}): ${est.range}.`;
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
          if (errEl) errEl.textContent = 'Unsupported format. Please attach PDF, Excel, CSV, DWG, PNG or JPG.';
          fileInput.value = '';
        } else if (f.size > MAX_FILE_BYTES) {
          field?.classList.add('invalid');
          if (errEl) errEl.textContent = 'Attachment exceeds the 5 MB limit.';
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

      let valid = true;
      form.querySelectorAll('[required]').forEach(inp => {
        const field = inp.closest('.field');
        const ok = inp.type === 'checkbox' ? inp.checked : Boolean(inp.value.trim()) && inp.checkValidity();
        if (field) field.classList.toggle('invalid', !ok);
        if (!ok) valid = false;
      });
      if (!valid) {
        if (errorBox) {
          errorBox.textContent = 'Please complete all required fields before sending your enquiry.';
          errorBox.classList.add('show');
        }
        return;
      }

      const hp = document.getElementById('cWebsite');
      if (hp && hp.value.trim()) return;

      submitting = true;
      const origText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';

      const attachedFile = fileInput && fileInput.files && fileInput.files[0];
      const payload = {
        name: document.getElementById('cName').value.trim(),
        company: document.getElementById('cCompany').value.trim(),
        email: document.getElementById('cEmail').value.trim(),
        phone: document.getElementById('cPhone').value.trim(),
        location: (document.getElementById('cLocation')?.value || '').trim(),
        spaceType: document.getElementById('cType')?.value || '',
        area: (document.getElementById('cArea')?.value || '').trim(),
        timeline: (document.getElementById('cTimeline')?.value || '').trim(),
        notes: (document.getElementById('cNotes')?.value || '').trim(),
        attachmentMeta: attachedFile ? { name: attachedFile.name, size: attachedFile.size } : null,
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
          throw new Error(data.error || 'Unable to confirm receipt. Please write to projects@theparallelspace.in.');
        }

        fetch('https://formsubmit.co/ajax/projects@theparallelspace.in', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({ _subject: `Project Enquiry (${data.refId}) — ${payload.company}`, reference: data.refId, ...payload })
        }).catch(() => {});

        form.style.display = 'none';
        if (successBox) {
          const msg = document.getElementById('formSuccessMsg');
          if (msg) msg.textContent = `Reference: ${data.refId}`;
          successBox.classList.add('show');
        }
        try { sessionStorage.removeItem('tps_estimate'); } catch {}
        trackEvent('lead_enquiry_submitted', { spaceType: payload.spaceType });
      } catch (err) {
        if (errorBox) {
          errorBox.textContent = err.message || 'Submission failed. Please try again.';
          errorBox.classList.add('show');
        }
      } finally {
        submitting = false;
        submitBtn.disabled = false;
        submitBtn.textContent = origText;
      }
    });
  }
})();
