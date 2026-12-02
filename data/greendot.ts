import type {
  EngineeringSystem,
  FaqItem,
  GovernanceCommitment,
  ProjectCaseStudy,
  SpaceTypology,
} from '@/types/greendot';

export const BRAND = {
  name: 'GreenDot Build & Interiors',
  shortName: 'GreenDot',
  tagline: 'Build & Interiors',
  domain: 'https://greendotbuild.com',
  email: 'enquiry@greendotbuild.com',
  region: 'Chennai, Tamil Nadu',
  areaServed: ['Chennai', 'Tamil Nadu', 'South India'],
  founder: 'Hakash R',
  philosophy:
    'Sustainable solutions. Defined timelines. Agreed costs. End-to-end execution.',
} as const;

export const HERO_SLIDES = [
  {
    id: 'prefab',
    theme: 'dark' as const,
    tag: 'Prefab Architecture',
    eyebrow: 'Chennai & South India · Ready-Made Spaces',
    headline: 'Build the extra space you need—without the 6-month mess.',
    lead: 'Strong, lightweight steel-and-insulated rooms built in 3 to 4 weeks. Safe for rooftops, cafés, and open plots, with a fixed budget agreed before we start.',
    image: '/images/hero-architectural.jpg',
    alt: 'Modern prefabricated steel and glass rooftop pavilion at dusk in Chennai',
    secondaryCta: {
      label: 'How Prefab Works',
      href: '#prefab',
    },
    metrics: [
      { value: '75%', label: 'Lighter on Your Roof' },
      { value: '3–4 wks', label: 'Ready to Move In' },
      { value: 'Cooler', label: 'Heat-Blocking Walls' },
      { value: '100+', label: 'Sites Completed' },
    ],
  },
  {
    id: 'interiors',
    theme: 'light' as const,
    tag: 'Interior Fit-Outs',
    eyebrow: 'Complete Interiors · Homes, Cafés & Offices',
    headline: 'Interiors that look great and feel peaceful.',
    lead: 'From custom woodwork and sound-absorbing ceilings to hidden wiring and lighting—we finish every corner so your space is ready to use on day one.',
    image: '/images/interior-fitout.jpg',
    alt: 'Bespoke commercial and residential interior fit-out with warm oak acoustic ceiling and custom joinery',
    imageCaption: 'Warm timber ceilings, custom storage & clean recessed lighting',
    secondaryCta: {
      label: 'See Interior Services',
      href: '#interiors',
    },
    metrics: [
      { value: 'One Team', label: 'Design to Handover' },
      { value: 'Custom', label: 'Woodwork & Storage' },
      { value: 'Clean', label: 'Hidden Wires & Pipes' },
      { value: 'Fixed', label: 'Budget Agreed Upfront' },
    ],
  },
  {
    id: 'turnkey',
    theme: 'forest' as const,
    tag: 'Turnkey Delivery',
    eyebrow: 'Outside to Inside · Single-Point Team',
    headline: 'One team handles everything, from empty space to keys.',
    lead: 'No chasing separate masons, fabricators, and interior carpenters. We build the structure and finish the interiors together—on time and on budget.',
    image: '/images/turnkey-integration.jpg',
    alt: 'Seamless architectural transition from exterior steel-and-glass veranda to warm finished interior lounge',
    secondaryCta: {
      label: 'See How We Deliver',
      href: '#turnkey',
    },
    metrics: [
      { value: '1 Point', label: 'Of Contact' },
      { value: 'Outside + In', label: 'Built Together' },
      { value: 'Agreed', label: 'Price & Finish Date' },
      { value: 'South India', label: 'Chennai & Beyond' },
    ],
  },
] as const;

export const HERO_METRICS = [
  { value: '75%', label: 'Lighter on Your Roof' },
  { value: '3–4 wks', label: 'Ready to Move In' },
  { value: 'Cooler', label: 'Heat-Blocking Walls' },
  { value: '100+', label: 'Sites Completed' },
] as const;

export const CONTRAST_LEDGER = [
  {
    dimension: 'Wait Time',
    conventional: '6+ months of cement curing & rain delays',
    greendot: '3–4 weeks clean, dry build on your site',
  },
  {
    dimension: 'Weight on Roof',
    conventional: 'Heavy brick walls that risk ceiling cracks',
    greendot: '75% lighter build that stays safe on your terrace',
  },
  {
    dimension: 'Budget Surprises',
    conventional: 'Rough quotes that jump 25–40% mid-way',
    greendot: 'Written price list agreed before work starts',
  },
  {
    dimension: 'Who’s Responsible',
    conventional: '3–4 separate contractors blaming each other',
    greendot: 'One accountable team from start to keys',
  },
] as const;

export const INTERIOR_PILLARS = [
  {
    title: 'Cafés, Offices & Shops',
    detail:
      'Complete interior setups for coffee shops, studios, and workspaces—built to look distinctive and open fast without losing weeks of rent.',
  },
  {
    title: 'Custom Woodwork & Quiet Rooms',
    detail:
      'Tailor-made counters, wardrobes, sound-dampening walls, warm wood ceilings, and durable flooring designed around how you use the room.',
  },
  {
    title: 'Hidden Wiring & Great Lighting',
    detail:
      'Every electrical wire, AC pipe, and plumbing line is neatly tucked inside the walls—leaving clean surfaces and warm, well-lit spaces.',
  },
  {
    title: 'New Builds or Existing Spaces',
    detail:
      'Whether we are finishing a brand-new GreenDot rooftop room or renovating an existing shop or office, one team handles the entire interior.',
  },
] as const;

export const PREFAB_ADVANTAGES = [
  {
    metric: '75% Lighter',
    title: 'Safe for Existing Rooftops',
    detail:
      'Because our steel-and-panel walls weigh a fraction of red brick and concrete, you can add a terrace room without overloading your house.',
  },
  {
    metric: '3–4 Weeks',
    title: 'Fast Build, Zero Cement Mess',
    detail:
      'Parts are precision-made off-site while your space is prepped, so on-site assembly is quick, quiet, and unaffected by rain delays.',
  },
  {
    metric: 'Stays Cool',
    title: 'Built for Chennai Heat',
    detail:
      'Thick insulated wall and roof panels block harsh summer heat—keeping your room comfortable and cutting down AC power bills.',
  },
  {
    metric: 'Fits Tight Spots',
    title: 'Easy for Narrow Streets',
    detail:
      'Compact building parts are easy to carry up residential stairs or into tight city plots where heavy trucks and mixers cannot reach.',
  },
] as const;

export const PREFAB_ENVELOPE_LAYERS = [
  {
    layer: 'Strong Steel Frame',
    role: 'Hidden Skeleton',
    spec: 'Rust-Proof Galvanized Steel',
    detail:
      'A high-strength steel frame precision-cut to your room size—giving full structural safety at a fraction of brick weight.',
  },
  {
    layer: 'Heat-Blocking Core',
    role: 'Cool & Quiet Walls',
    spec: 'Thick Insulated Sandwich Panels',
    detail:
      'Locked-in insulation panels that keep summer heat out, reduce outside traffic noise, and stop monsoon water leaks.',
  },
  {
    layer: 'Weatherproof Outer Wall',
    role: 'Tough Exterior',
    spec: 'Termite-Proof & Fire-Safe Boards',
    detail:
      'Solid exterior boards built to handle coastal salt air, harsh sun, and heavy South Indian monsoons without peeling or cracking.',
  },
  {
    layer: 'Smooth Interior Finish',
    role: 'Ready for Living',
    spec: 'Hidden Wiring + Clean Wall & Ceiling Finishes',
    detail:
      'Wires and pipes stay hidden inside the wall cavity behind smooth painted walls, wood accents, and modern lighting.',
  },
] as const;

export const TURNKEY_CONTINUUM = [
  {
    title: 'Built Together, Not in Pieces',
    description:
      'We plan the structure and the interiors at the same time—so you never get stuck waiting for one contractor to finish before the next starts.',
  },
  {
    title: 'No Messy Wires or Pipes',
    description:
      'Electrical conduits, AC lines, and plumbing are planned into the walls before closing, keeping every room clean and clutter-free.',
  },
  {
    title: 'Clear Price List Upfront',
    description:
      'From steel strength and wall insulation to flooring, lights, and woodwork, every cost is written down clearly before work begins.',
  },
  {
    title: 'Ready-to-Use Handover',
    description:
      'One project team manages fabrication, installation, and finishing—handing over the keys only after testing every switch and tap.',
  },
] as const;

export const TYPOLOGIES: SpaceTypology[] = [
  {
    index: '01',
    eyebrow: 'ROOFTOP EXTENSIONS · 75% LIGHTER',
    title: 'Terrace Studios & Slab Additions',
    description:
      'Lightweight rooftop workspace, gym, or guest suite engineered to rest over existing column points without overloading terrace slabs.',
    specTag: 'LGSF Steel + PUF Core + Fibre Cement',
    image: {
      url: '/images/typology-rooftop.jpg',
      alt: 'Lightweight LGSF steel and timber-louvered rooftop studio extension in Chennai',
    },
  },
  {
    index: '02',
    eyebrow: 'CAFÉS & COMMERCIAL · 3–4 WEEKS',
    title: 'Fast-Track Dining & QSR Pavilions',
    description:
      'Factory-fabricated dry assembly minimizes pre-opening rental burn while integrating commercial kitchen MEP conduits from day one.',
    specTag: 'Clear-Span LGSF + Glazed Facade',
    image: {
      url: '/images/typology-cafe.jpg',
      alt: 'Boutique contemporary steel and glass garden café pavilion at golden hour',
    },
  },
  {
    index: '03',
    eyebrow: 'FARMHOUSES & STAYS · R-18+ THERMAL',
    title: 'Coastal Retreats & Eco-Cottages',
    description:
      'Built with corrosion-resistant galvanized steel and moisture-proof weatherboards engineered for coastal humidity and monsoon rain.',
    specTag: 'Hybrid Steel + PUF + Acoustic Timber',
    image: {
      url: '/images/typology-farmhouse.jpg',
      alt: 'Elevated coastal weekend farmhouse along East Coast Road with shaded veranda deck',
    },
  },
  {
    index: '04',
    eyebrow: 'WORKSPACES & INTERIORS · TURNKEY BOQ',
    title: 'Commercial Annexes & Fit-Outs',
    description:
      'Quiet, acoustically insulated office annexes and standalone commercial interior fit-outs delivered by one accountable team.',
    specTag: 'Drywall Partitions + Custom Joinery',
    image: {
      url: '/images/typology-workspace.jpg',
      alt: 'Minimalist commercial design studio annex with black steel framing and acoustic partitions',
    },
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: 'urban-rooftop-studio-anna-nagar',
    title: 'Urban Rooftop Studio & Workspace',
    sector: 'rooftop',
    sectorLabel: 'Rooftop Studios',
    location: 'Anna Nagar, Chennai',
    summary:
      'A quiet 600 sq.ft. rooftop office built safely over an existing home in 3–4 weeks, with zero cement mess.',
    system: 'Steel + Insulated Walls',
    area: '600 Sq.Ft',
    handover: '3–4 Weeks',
    timelineStatus: 'Completed on schedule as per agreed project milestone plan',
    image: {
      url: '/images/typology-rooftop.jpg',
      alt: 'Urban Rooftop Studio and Workspace in Anna Nagar, Chennai',
      caption: 'LGSF structure with exterior fibre cement cladding and glass aperture.',
    },
    problem:
      'The client needed a quiet 600 sq.ft. executive workspace addition above an existing 2-story residential building in a congested Chennai neighborhood. Traditional brick construction was rejected due to heavy slab load, water usage, and narrow street access constraints.',
    siteCondition:
      'Existing concrete slab with restricted narrow access stairwell and severe overhead sunlight exposure during summer months.',
    clientRequirement:
      'A structurally safe, thermally insulated rooftop room with private entrance, high ceilings, large windows, and fast handover.',
    engineeringApproach:
      'GreenDot conducted a structural slab evaluation and engineered an LGSF framing layout resting directly on load-bearing column points. High-density PUF wall panels and fibre cement cladding were selected for thermal comfort and low dead weight.',
    executionHighlights: [
      'Precision-cut steel members transported via standard vehicles and assembled on site within 4 days',
      'Interlocking insulated roof panels installed with continuous weatherproofing flashings',
      'Clean interior walls with hidden electrical wiring pre-routed inside',
      'Durable commercial flooring and energy-efficient LED lighting',
    ],
    result:
      'A sleek, cool rooftop workspace with 75% less weight than a brick room and strong summer heat protection.',
  },
  {
    slug: 'boutique-garden-cafe-chennai',
    title: 'Boutique Garden Café Enclosure',
    sector: 'cafes',
    sectorLabel: 'Cafés & Retail',
    location: 'Chennai',
    summary:
      'A bright, open-span steel and glass café with full kitchen wiring and counter interiors—built in 4 weeks to open fast.',
    system: 'Clear-Span Steel + Glass',
    area: '1,150 Sq.Ft',
    handover: '4 Weeks',
    timelineStatus: 'Executed within planned commercial timeline',
    image: {
      url: '/images/typology-cafe.jpg',
      alt: 'Boutique Garden Café Enclosure in Chennai',
      caption:
        'Modern black steel frame with warm timber-finish cladding and floor-to-ceiling glass.',
    },
    problem:
      'A hospitality client secured a leased outdoor plot in Chennai and needed an operational café shell within a strict launch deadline to minimize rental burn prior to opening.',
    siteCondition:
      'Open outdoor plot requiring quick foundation pads, rain-proofing, and heavy kitchen electrical utility infrastructure.',
    clientRequirement:
      'An architectural shell with indoor counter seating, outdoor garden deck integration, kitchen exhaust provisions, and fast turnaround.',
    engineeringApproach:
      'GreenDot designed a clear-span steel frame with tall glass apertures, wood-grain external paneling, and an integrated kitchen utility plan.',
    executionHighlights: [
      'Modular steel frame erected over reinforced concrete pad footings',
      'Fire-safe partition walls separating kitchen and guest areas',
      'Heavy-duty utility rough-ins for espresso machines, refrigeration, and drainage',
      'Custom counter woodwork, pendant lighting, and non-slip commercial flooring',
    ],
    result:
      'A striking, ready-to-open café destination built cleanly with zero wet-site delays.',
  },
  {
    slug: 'coastal-weekend-farmhouse-ecr',
    title: 'Coastal Weekend Farmhouse',
    sector: 'hospitality',
    sectorLabel: 'Coastal Farmhouses',
    location: 'East Coast Road (ECR)',
    summary:
      'An elevated coastal getaway with shaded veranda decks, built with rust-proof steel and weatherboards for sea breeze and rain.',
    system: 'Hybrid Steel + Insulated Panels',
    area: '1,400 Sq.Ft',
    handover: '5 Weeks',
    timelineStatus: 'Delivered as per scheduled milestone agreement',
    image: {
      url: '/images/typology-farmhouse.jpg',
      alt: 'Coastal Weekend Farmhouse along East Coast Road, Tamil Nadu',
      caption: 'Elevated farmhouse structure with shaded veranda deck along ECR.',
    },
    problem:
      'The client wanted a durable weekend getaway on an ECR plot near the coast, resistant to humid salt air and monsoon downpours, without managing a long multi-month civil construction project.',
    siteCondition:
      'Sandy soil conditions near the coast exposed to salt humidity and high wind loads.',
    clientRequirement:
      'A spacious 2-bedroom farmhouse with high vaulted ceilings, wide shaded verandas, low maintenance exterior, and rapid site handover.',
    engineeringApproach:
      'GreenDot engineered a galvanized steel structure anchored to pier foundations. Moisture-proof fibre cement weatherboard cladding was combined with insulated roof panels to combat coastal humidity.',
    executionHighlights: [
      'Raised foundation to keep the structure above ground moisture',
      'High-tensile galvanized steel framing designed for coastal wind speeds',
      'Weatherboard exterior finished with UV-stable architectural coating',
      'Spacious living area with floor-to-ceiling sliding glass doors opening to a shaded deck',
    ],
    result:
      'A serene, weather-resilient coastal sanctuary built with minimal disruption to the surrounding plot.',
  },
  {
    slug: 'commercial-design-studio-annex',
    title: 'Commercial Design Studio Annex',
    sector: 'commercial',
    sectorLabel: 'Studio Annexes',
    location: 'Chennai',
    summary:
      'A quiet, sound-insulated courtyard office extension assembled cleanly without disturbing ongoing office work.',
    system: 'Steel + Acoustic Interiors',
    area: '950 Sq.Ft',
    handover: '4 Weeks',
    timelineStatus: 'Completed on schedule',
    image: {
      url: '/images/typology-workspace.jpg',
      alt: 'Commercial Design Studio Annex in Chennai',
      caption: 'Minimalist commercial annex with glass acoustic partitions.',
    },
    problem:
      'A growing creative firm required additional client meeting rooms and a high-focus design studio annex without interrupting daily office operations in the primary building.',
    siteCondition:
      'Adjoining commercial courtyard with strict noise limits and zero space for heavy construction machinery.',
    clientRequirement:
      'A clean, quiet, acoustically insulated workspace with high aesthetic appeal and concealed cable management.',
    engineeringApproach:
      'GreenDot utilized high-density insulated wall panels lined internally with acoustic drywall to insulate against urban traffic and courtyard noise.',
    executionHighlights: [
      'Quiet off-site panel assembly with zero dust or heavy masonry noise on site',
      'Double-glazed glass window units for natural light and sound dampening',
      'Concealed networking channels and modular wall outlets',
      'Seamless ceiling grid with recessed LED task lighting',
    ],
    result:
      'A quiet, focused studio annex ready for client presentations and creative work.',
  },
];

export const SYSTEMS: EngineeringSystem[] = [
  {
    id: 'lgsf',
    tabLabel: 'LGSF Steel Framing',
    heading: 'Light Gauge Steel Framing (LGSF)',
    description:
      'Precision cold-formed high-tensile galvanized steel sections engineered via CAD to eliminate structural dead-weight overload on existing terrace slabs and challenging plots.',
    highlights: [
      '75% lighter structural dead weight than conventional RCC and brick masonry',
      'AZ150 Galvalume corrosion protection suited for Chennai coastal humidity',
      'Factory pre-punched service channels for clean electrical & plumbing routing',
    ],
    specs: [
      { label: 'Steel Grade', value: '550 MPa High-Tensile' },
      { label: 'Dead Weight', value: '~35 kg / sq.m' },
      { label: 'Clear Span', value: 'Up to 9.5 Meters' },
      { label: 'Erection Speed', value: '10–14 Days Frame' },
    ],
  },
  {
    id: 'puf',
    tabLabel: 'PUF Thermal Envelope',
    heading: 'Rigid PUF Thermal Sandwich Envelope',
    description:
      'High-density polyurethane foam insulated wall and roof panels designed to reject South India’s intense solar heat gain while maintaining clean acoustic separation.',
    highlights: [
      'Continuous interlocking joints prevent monsoon water ingress and thermal bridging',
      'Dramatically reduces indoor HVAC cooling load on sun-exposed rooftops',
      'Dry bolted assembly eliminates wet plastering and site curing delays',
    ],
    specs: [
      { label: 'Core Density', value: '40 ± 2 kg/m³ Rigid PUF' },
      { label: 'Conductivity', value: '0.022 W/mK' },
      { label: 'Panel Thickness', value: '50mm – 100mm' },
      { label: 'Acoustic Drop', value: '32–38 dB STC' },
    ],
  },
  {
    id: 'hybrid',
    tabLabel: 'Hybrid Architecture',
    heading: 'GreenDot Hybrid Shell + Turnkey Interiors',
    description:
      'Our signature multi-layer assembly combining LGSF structural skeletons, PUF + rockwool cavities, fibre cement weatherboards, Low-E glazing, and complete interior fit-outs.',
    highlights: [
      'Single-point accountability from structural steel to custom joinery and MEP',
      'Architectural finishes indistinguishable from luxury conventional builds',
      'Engineered around your exact spatial brief, site access, and locked BOQ',
    ],
    specs: [
      { label: 'Assembly Model', value: 'Dry Bolted Turnkey' },
      { label: 'Thermal Core', value: 'PUF + Rockwool Cavity' },
      { label: 'Glazing Spec', value: 'Double-Glazed Low-E' },
      { label: 'Total Handover', value: '3–5 Weeks Complete' },
    ],
  },
];

export const GOVERNANCE_COMMITMENTS: GovernanceCommitment[] = [
  {
    number: '01',
    title: 'Clear Scope',
    description:
      'A full written checklist of what is included—with zero vague allowances or hidden exclusions.',
  },
  {
    number: '02',
    title: 'Locked Materials',
    description:
      'Exact steel strength, wall insulation, glass, and interior finishes agreed on paper before signing.',
  },
  {
    number: '03',
    title: 'No Surprise Bills',
    description:
      'Your price only changes if you request an add-on or upgrade in writing during the project.',
  },
  {
    number: '04',
    title: 'Checked Before Keys',
    description:
      'We test every light, switch, pipe, and weather seal together with you before handing over the keys.',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'What does GreenDot Build & Interiors do?',
    answer:
      'GreenDot builds custom prefabricated spaces and handles complete interiors in Chennai and South India. We look at your space and budget, design the right lightweight structure and interior layout, and manage everything from start to key handover.',
  },
  {
    question: 'How is GreenDot different from regular civil contractors?',
    answer:
      'Regular construction often means chasing multiple contractors, long cement-curing delays, and surprise price hikes mid-way. GreenDot gives you one team, a clear written price list before we start, and a fast, clean build.',
  },
  {
    question: 'Is a prefabricated room hot or noisy inside?',
    answer:
      'No. Unlike basic metal sheds, our walls and roofs are built with thick heat-blocking insulation, sound-dampening linings, and quality glass windows—keeping your space cool in Chennai summers and quiet inside.',
  },
  {
    question: 'Will building on my terrace cause cracks downstairs?',
    answer:
      'Our steel-and-panel structures are roughly 75% lighter than traditional brick-and-concrete walls and are placed to rest safely over your existing structural pillars. Every rooftop project starts with a site check.',
  },
  {
    question: 'How long does a typical project take?',
    answer:
      'Most projects are assembled and finished on-site in 3 to 5 weeks depending on size, site access, and interior finishes—while frame parts are prepared off-site in parallel.',
  },
  {
    question: 'Do you handle both the building and the interiors?',
    answer:
      'Yes. We handle both the outer structure and the complete interiors—including hidden wiring, plumbing, flooring, false ceilings, lighting, and custom woodwork—under one contract.',
  },
];
