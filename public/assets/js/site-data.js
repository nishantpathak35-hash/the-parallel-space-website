/* ==========================================================================
   The Parallel Space Private Limited — Centralized Verified Data & Config
   Note: Never fabricate client names, areas, financials, or phone numbers.
   ========================================================================== */
window.TPS_DATA = {
  company: {
    legalName: 'The Parallel Space Private Limited',
    shortName: 'The Parallel Space',
    cin: 'U74102UW2026PTC262271',
    registeredOffice: 'G-04, Ground Floor, Plot No-41, Block-B, Sector-63, Noida - 201301',
    serviceRegion: 'Delhi NCR (Noida, Gurugram, New Delhi) & Pan-India Commercial Mandates',
    emails: {
      projects: 'projects@theparallelspace.in',
      general: 'hello@theparallelspace.in'
    },
    domain: 'https://theparallelspace.in',
    lastUpdated: 'December 2026'
  },

  /* Centrally configurable Budget Estimator rates & documented scope adjustments */
  estimator: {
    disclaimer: 'All estimates are indicative and subject to site assessment, approved BOQ, specifications, commercial terms and applicable taxes.',
    minArea: 1000,
    maxArea: 100000,
    defaultArea: 10000,
    tiers: {
      Standard: {
        rate: 1800,
        label: 'Standard',
        summary: 'Functional commercial fit-out with modular workstations, acoustic ceiling, standard LED lighting, and essential MEP.',
        weeksMin: 6,
        weeksMax: 8
      },
      Executive: {
        rate: 2550,
        label: 'Executive',
        summary: 'Grade-A corporate workplace with acoustic glass partitions, executive cabins, custom joinery, BMS-ready HVAC, and layered lighting.',
        weeksMin: 8,
        weeksMax: 12
      },
      Custom: {
        rate: 3600,
        label: 'Custom',
        summary: 'Flagship headquarters, boardrooms, architectural stone/veneer millwork, AV automation, and bespoke retail or hospitality environments.',
        weeksMin: 12,
        weeksMax: 16
      }
    },
    /* Documented additive/adjustment allowances per sq.ft — clearly disclosed in UI breakdown */
    projectTypes: {
      'Corporate Office': { factor: 1.0, note: 'Standard corporate floorplate baseline' },
      'Co-working Space': { factor: 1.05, note: '+5% for higher partition density & acoustic zoning' },
      'Retail Flagship': { factor: 1.12, note: '+12% for storefront glazing, display millwork & night-shift mall compliance' },
      'Warehousing / Industrial Office': { factor: 0.92, note: '-8% for streamlined industrial-grade finishes' }
    },
    siteConditions: {
      'Bare Shell': { addPerSqft: 0, note: 'Baseline includes slab-to-slab civil, flooring & core MEP' },
      'Warm Shell / Existing Fit-out': { addPerSqft: -180, note: '-₹180/sq.ft credit where usable ceiling/HVAC/flooring exists (subject to site audit)' }
    },
    optionalSystems: {
      hvac: { label: 'Full HVAC & Fresh Air Ducting', addPerSqft: 240 },
      electrical: { label: 'Electrical, UPS & Structured Data Cabling', addPerSqft: 210 },
      firefighting: { label: 'Fire Detection & Sprinkler Modification', addPerSqft: 110 },
      furniture: { label: 'Modular Workstations & Loose Seating', addPerSqft: 380 }
    },
    gstRate: 0.18
  },

  /* Verified prior team/founder experience & ecosystem collaborators (no fabricated metrics) */
  credibilityPartners: [
    { name: 'Pridel', sector: 'Warehousing & Logistics' },
    { name: 'Swift Corporation', sector: 'Enterprise Operations' },
    { name: 'RSP', sector: 'Architects & Planners' },
    { name: 'Lifestyle', sector: 'Retail & Mall Environments' }
  ],

  services: [
    {
      id: 'commercial-office',
      code: '01',
      title: 'Commercial Office Interiors',
      summary: 'End-to-end corporate workplaces engineered for acoustics, ergonomics, brand presence, and Grade-A building compliance.',
      deliverables: ['Space planning & test-fits', 'GFC drawings & itemised BOQ', 'Acoustic partitions & custom joinery', 'IT/AV & structured cabling coordination']
    },
    {
      id: 'coworking',
      code: '02',
      title: 'Co-working Space Interiors',
      summary: 'High-density flexible workspaces balancing collaborative lounges, phone booths, meeting suites, and durable MEP infrastructure.',
      deliverables: ['High-efficiency seat-ratio layouts', 'Acoustic zoning & glazed pods', 'Access control & BMS readiness', 'Phased floor-by-floor handover']
    },
    {
      id: 'retail',
      code: '03',
      title: 'Retail Interiors',
      summary: 'Brand-aligned retail flagships and mall fit-outs delivered under strict mall-management guidelines and night-shift schedules.',
      deliverables: ['Mall fit-out NOC & safety compliance', 'Off-site fabricated display millwork', 'High-CRI architectural lighting', 'Rapid turnaround execution']
    },
    {
      id: 'architecture-planning',
      code: '04',
      title: 'Architecture & Space Planning',
      summary: 'Functional floorplate strategy, circulation efficiency, and material specification before a single wall is built.',
      deliverables: ['2D zoning & furniture layouts', '3D visualisations & material boards', 'Lighting & ceiling reflection plans', 'Value-engineered specification schedules']
    },
    {
      id: 'mep-engineering',
      code: '05',
      title: 'MEP & Engineering Coordination',
      summary: 'Integrated HVAC, electrical, ELV, plumbing, and fire-fighting engineering coordinated prior to site mobilisation.',
      deliverables: ['HVAC heat-load & duct routing', 'Electrical SLDs & load schedules', 'Fire sprinkler & alarm layouts', 'Pre-execution clash resolution']
    },
    {
      id: 'turnkey-design-build',
      code: '06',
      title: 'Turnkey Design & Build',
      summary: 'Single-point accountability from architectural concept and BOQ lock through procurement, site execution, and snag-free handover.',
      deliverables: ['Fixed-scope BOQ governance', 'Centralised vendor & PO tracking', 'Daily digital DPR reporting', '12-month workmanship warranty']
    }
  ],

  /* Authorised migrated photographs with honest typology titles (no fabricated areas/values/clients) */
  projects: [
    {
      id: 'corporate-executive-lounge',
      category: 'Corporate Office',
      title: 'Corporate Executive Lounge & Reception',
      scope: 'Turnkey Interior Fit-Out & Custom Millwork',
      approach: 'Warm architectural timber panelling paired with acoustic baffle ceilings, concealed linear lighting, and integrated hospitality zoning.',
      methodology: 'BOQ-locked procurement with off-site modular veneer fabrication to compress on-site finishing time.',
      image: '/public/images/projects/corporate-office-executive-lounge.webp',
      image800: '/public/images/projects/corporate-office-executive-lounge-800w.webp',
      alt: 'Corporate executive reception and lounge interior featuring timber panelling and architectural lighting'
    },
    {
      id: 'collaborative-open-studio',
      category: 'Co-working & Studio',
      title: 'Collaborative Open-Plan Workplace',
      scope: 'Space Planning, Workstations & Acoustic Zoning',
      approach: 'Daylit open floorplate combining ergonomic workstation clusters with informal collaboration zones and biophilic accents.',
      methodology: 'Coordinated floor-box electrical routing and ceiling MEP services prior to workstation installation.',
      image: '/public/images/projects/collaborative-workspace-open-studio.webp',
      image800: '/public/images/projects/collaborative-workspace-open-studio-800w.webp',
      alt: 'Open-plan collaborative office studio with ergonomic seating and daylighting'
    },
    {
      id: 'acoustic-boardroom-suite',
      category: 'Corporate Office',
      title: 'Acoustic Boardroom & Leadership Suite',
      scope: 'Double-Glazed Partitions, AV & HVAC Balancing',
      approach: 'High-STC double-glazed acoustic partitions with integrated AV conferencing, dimmable task lighting, and low-noise air diffusion.',
      methodology: 'Pre-execution MEP clash check ensuring zero interference between sprinkler drops, linear diffusers, and lighting.',
      image: '/public/images/projects/acoustic-boardroom-executive-suite.webp',
      image800: '/public/images/projects/acoustic-boardroom-executive-suite-800w.webp',
      alt: 'Acoustic corporate boardroom with glazed partitions and integrated conference lighting'
    },
    {
      id: 'retail-flagship-fitout',
      category: 'Retail',
      title: 'Commercial Retail & Display Environment',
      scope: 'Storefront Glazing, Display Millwork & Lighting',
      approach: 'Clean architectural display bays, high-CRI track illumination, and durable commercial flooring suited to high footfall.',
      methodology: 'Night-shift mall compliance and off-site millwork pre-assembly for rapid store commissioning.',
      image: '/public/images/projects/retail-flagship-interior-fitout.webp',
      image800: '/public/images/projects/retail-flagship-interior-fitout-800w.webp',
      alt: 'Commercial retail interior fit-out with architectural display shelving and track lighting'
    },
    {
      id: 'hospitality-breakout-cafe',
      category: 'Hospitality & Breakout',
      title: 'Executive Café & Breakout Lounge',
      scope: 'Civil, Plumbing, Custom Counters & Ambient Lighting',
      approach: 'Warm hospitality-grade breakout dining environment engineered for corporate campuses and commercial hubs.',
      methodology: 'Waterproofing, grease-trap plumbing, and exhaust ventilation executed under strict milestone inspections.',
      image: '/public/images/projects/hospitality-dining-architectural-fitout.webp',
      image800: '/public/images/projects/hospitality-dining-architectural-fitout-800w.webp',
      alt: 'Architectural cafe and corporate breakout lounge interior with warm pendant lighting'
    }
  ],

  technology: [
    {
      id: 'dpr',
      badge: '01 · DIGITAL SITE MONITORING',
      title: 'Daily Progress Reports (DPR) & Milestone Visibility',
      outcome: 'Improved project visibility without chasing site supervisors.',
      description: 'Site engineers log daily photo-backed progress reports, workforce attendance, and milestone completion percentages so stakeholders see real site movement.',
      points: ['Timestamped daily site photography', 'Trade-wise progress vs. baseline schedule', 'Proactive delay identification before critical-path impact']
    },
    {
      id: 'boq-governance',
      badge: '02 · BOQ & PROCUREMENT CONTROL',
      title: 'BOQ-Linked Purchase Orders & Cost Governance',
      outcome: 'Better cost governance from Day-1 approval to final billing.',
      description: 'Every vendor purchase order and rate agreement maps directly to an approved BOQ line item, preventing unapproved scope creep and duplicate ordering.',
      points: ['Itemised BOQ quantity & rate tracking', 'Vendor PO approval workflows', 'Material inward & site stock reconciliation']
    },
    {
      id: 'quality-snag',
      badge: '03 · QA & HANDOVER GATE',
      title: 'Structured Approvals, Snag Management & As-Built Closeout',
      outcome: 'Reduced coordination gaps across design, MEP, and site teams.',
      description: 'Drawing revisions, landlord NOCs, material submittals, and pre-handover snag lists are tracked centrally through to documented client sign-off.',
      points: ['GFC drawing & submittal sign-off trail', 'Room-by-room snag & rectification logs', 'Consolidated as-built drawings & warranty handover']
    }
  ],

  processSteps: [
    { step: '01', title: 'Site Audit & Brief', desc: 'Laser measurement, base-build MEP inspection, landlord fit-out rule review, and functional space brief.' },
    { step: '02', title: 'Space Planning & 3D', desc: 'Test-fit layouts, circulation zoning, 3D visualisations, and material mood boards.' },
    { step: '03', title: 'GFC & BOQ Lock', desc: 'Good-for-Construction drawings, coordinated MEP layouts, and an itemised, transparent BOQ.' },
    { step: '04', title: 'Landlord & Fire NOCs', desc: 'Submission of electrical SLDs, HVAC heat-load sheets, and fire-suppression plans for building approvals.' },
    { step: '05', title: 'Procurement & Mobilisation', desc: 'BOQ-linked vendor POs, sample approvals, off-site millwork fabrication, and site safety setup.' },
    { step: '06', title: 'Execution & Digital DPRs', desc: 'Supervised civil, MEP, and finishing works tracked through daily photo DPRs and milestone checks.' },
    { step: '07', title: 'Snag Closure & Handover', desc: 'Joint QA walkthrough, MEP commissioning, snag rectification, and as-built documentation.' }
  ]
};
