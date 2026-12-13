/* ==========================================================================
   The Parallel Space Private Limited — Centralised Verified Data & Config
   ========================================================================== */
window.TPS_DATA = {
  company: {
    legalName: 'The Parallel Space Private Limited',
    shortName: 'The Parallel Space',
    cin: 'U74102UW2026PTC262271',
    registeredOffice: 'G-04, Ground Floor, Plot No-41, Block-B, Sector-63, Noida - 201301',
    telephone: '+91 8368239112',
    emails: {
      business: 'business@theparallelspace.in',
      general: 'hello@theparallelspace.in'
    },
    domain: 'https://theparallelspace.in'
  },

  estimator: {
    disclaimer: 'This estimate is for initial planning purposes only. Final project costs are determined by site assessment, approved scope, detailed BOQ, material specifications and applicable commercial terms and taxes.',
    minArea: 1000,
    maxArea: 100000,
    defaultArea: 10000,
    tiers: {
      Essential: {
        rate: 1800,
        label: 'Essential',
        description: 'A functional and considered workplace specification, balancing practical requirements with commercial efficiency.',
        weeksMin: 6,
        weeksMax: 8
      },
      Executive: {
        rate: 2550,
        label: 'Executive',
        description: 'A more refined environment with enhanced materials, detailing and workplace experience.',
        weeksMin: 8,
        weeksMax: 12
      },
      Bespoke: {
        rate: 3600,
        label: 'Bespoke',
        description: 'A tailored approach to architecture, materials and technical requirements, developed around the specific identity and ambitions of the business.',
        weeksMin: 12,
        weeksMax: 16
      }
    },
    projectTypes: {
      'Corporate workplaces': 1.0,
      'Flexible workspaces': 1.05,
      'Retail environments': 1.12,
      'Commercial interiors': 1.0
    },
    siteConditions: {
      'Bare Shell': 0,
      'Existing Fit-Out / Warm Shell': -180
    }
  },

  expertiseIndex: [
    {
      num: '01',
      title: 'Architecture & Spatial Planning',
      copy: 'We translate business requirements into intelligent spatial strategies, balancing functionality, circulation, workplace culture and the architectural potential of each environment.',
      image: '/public/images/projects/collaborative-workspace-open-studio-800w.webp',
      caption: 'Spatial planning & circulation study — Collaborative workplace exploration'
    },
    {
      num: '02',
      title: 'Commercial Interior Design',
      copy: 'We develop interior environments that reflect the identity of a business while responding to the practical needs of its people, operations and future growth.',
      image: '/public/images/projects/corporate-office-executive-lounge-800w.webp',
      caption: 'Material palette & timber joinery — Corporate executive lounge exploration'
    },
    {
      num: '03',
      title: 'Engineering & MEP Coordination',
      copy: 'We coordinate essential building services with the architectural design, considering electrical systems, lighting, HVAC, networking and relevant technical infrastructure throughout the project.',
      image: '/public/images/hero/flagship-stage-02-800w.webp',
      caption: 'Pre-execution MEP coordination — HVAC, fire-fighting & containment routing'
    },
    {
      num: '04',
      title: 'Procurement & Commercial Management',
      copy: 'Material selection, vendor coordination and commercial planning are integrated into the project from an early stage, supporting informed decisions and greater cost visibility.',
      image: '/public/images/hero/flagship-stage-03-800w.webp',
      caption: 'BOQ-aligned material staging & acoustic partition installation'
    },
    {
      num: '05',
      title: 'Turnkey Fit-Out Execution',
      copy: 'From site preparation and partitions to services, finishes, furniture and final detailing, we coordinate the execution process through a single integrated delivery framework.',
      image: '/public/images/hero/flagship-stage-04-800w.webp',
      caption: 'Completed turnkey workplace environment — Integrated design & build delivery'
    }
  ],

  /* Spatial explorations & prior team experience references (no fabricated client stats) */
  projects: [
    {
      id: 'corporate-workplace-exploration',
      category: 'Corporate workplaces',
      title: 'Executive Lounge & Reception Study',
      span: 'span-12',
      summary: 'Architectural timber panelling, acoustic ceiling baffles and concealed linear illumination calibrated for leadership reception zones.',
      overview: 'Spatial concept exploring warm architectural timber joinery paired with controlled acoustics and low-glare task lighting.',
      approach: 'Material discipline and concealed MEP integration keep visual clutter off the ceiling plane while maintaining service accessibility.',
      image: '/public/images/projects/corporate-office-executive-lounge.webp',
      image800: '/public/images/projects/corporate-office-executive-lounge-800w.webp',
      alt: 'Corporate executive lounge interior featuring smoked timber panelling and linear architectural lighting'
    },
    {
      id: 'flexible-workspace-exploration',
      category: 'Flexible workspaces',
      title: 'Daylit Collaborative Floorplate',
      span: 'span-7',
      summary: 'High-efficiency open studio balancing acoustic team zones, circulation clarity and perimeter daylighting.',
      overview: 'Flexible workspace exploration structured around perimeter daylight access and modular workstation clusters.',
      approach: 'Coordinated floor-box power and data reticulation allow reconfigurable seating layouts without ceiling disturbance.',
      image: '/public/images/projects/collaborative-workspace-open-studio.webp',
      image800: '/public/images/projects/collaborative-workspace-open-studio-800w.webp',
      alt: 'Open-plan flexible workspace studio with natural daylight and acoustic zoning'
    },
    {
      id: 'boardroom-commercial-interior',
      category: 'Commercial interiors',
      title: 'Acoustic Boardroom Suite',
      span: 'span-5',
      summary: 'Double-glazed acoustic partitions, integrated conferencing infrastructure and balanced air diffusion.',
      overview: 'Commercial interior study focused on speech privacy and clean architectural sightlines.',
      approach: 'Pre-execution MEP coordination aligns linear diffusers, sprinkler drops and acoustic ceiling planes.',
      image: '/public/images/projects/acoustic-boardroom-executive-suite.webp',
      image800: '/public/images/projects/acoustic-boardroom-executive-suite-800w.webp',
      alt: 'Acoustic commercial boardroom with full-height glazed partitions'
    },
    {
      id: 'retail-environment-exploration',
      category: 'Retail environments',
      title: 'Commercial Retail & Display Bay',
      span: 'span-6',
      summary: 'Off-site fabricated display millwork, high-CRI accent lighting and durable commercial flooring.',
      overview: 'Retail environment study designed for rapid site assembly under mall fit-out guidelines.',
      approach: 'Modular display joinery and pre-wired lighting tracks compress on-site installation schedules.',
      image: '/public/images/projects/retail-flagship-interior-fitout.webp',
      image800: '/public/images/projects/retail-flagship-interior-fitout-800w.webp',
      alt: 'Commercial retail interior with custom display millwork and architectural track lighting'
    },
    {
      id: 'breakout-commercial-interior',
      category: 'Commercial interiors',
      title: 'Workplace Café & Breakout',
      span: 'span-6',
      summary: 'Hospitality-grade breakout environment with integrated plumbing, ventilation and tactile finishes.',
      overview: 'Commercial breakout lounge balancing informal meeting utility with durable surface specifications.',
      approach: 'Waterproofing, grease-trap coordination and ambient lighting executed under milestone inspections.',
      image: '/public/images/projects/hospitality-dining-architectural-fitout.webp',
      image800: '/public/images/projects/hospitality-dining-architectural-fitout-800w.webp',
      alt: 'Commercial workplace breakout cafe with warm pendant lighting and timber seating'
    }
  ]
};
