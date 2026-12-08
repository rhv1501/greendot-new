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
  phoneDisplay: '+91 81481 30116',
  phoneHref: 'tel:+918148130116',
  whatsappHref:
    'https://wa.me/918148130116?text=Hi%20GreenDot%2C%20I%20would%20like%20to%20discuss%20a%20project.',
  region: 'Chennai, Tamil Nadu',
  areaServed: ['Chennai', 'Tamil Nadu', 'South India'],
  founder: 'Hakash R',
  philosophy:
    'Sustainable solutions. Defined timelines. End-to-end execution.',
} as const;

export const HERO_SLIDES = [
  {
    id: 'prefab',
    theme: 'dark' as const,
    tag: 'Prefab Architecture',
    eyebrow: 'Chennai & South India · Custom Prefab Spaces',
    headline: 'Build the space you need without the 6-month mess.',
    lead: 'Strong, lightweight steel-and-insulated rooms built on time with no delays. Perfect for rooftops, cafés, and open plots, with clear scope and timelines agreed before we start.',
    image: '/images/hero-architectural.jpg',
    alt: 'Modern prefabricated steel and glass rooftop pavilion at dusk in Chennai',
    secondaryCta: {
      label: 'See how it works →',
      href: '#prefab',
    },
    metrics: [
      { value: '65%', label: 'Lighter vs. Brick & RCC' },
      { value: '4–8 wks', label: 'Up to 600 Sq.Ft · 8–12 Larger' },
      { value: '25–40%', label: 'Lower Cooling Load vs. Brick' },
      { value: '100+', label: 'Sites Delivered' },
    ],
  },
  {
    id: 'interiors',
    theme: 'light' as const,
    tag: 'Interior Fit-Outs',
    eyebrow: 'Complete Interiors · Homes, Cafés & Offices',
    headline: 'Spaces that feel like they belong.',
    lead: 'Thoughtfully crafted interiors for homes, cafés and offices, finished so you can simply walk in and begin.',
    image: '/images/interior-fitout.jpg',
    alt: 'Bespoke commercial and residential interior fit-out with warm oak acoustic ceiling and custom joinery',
    imageCaption: 'Warm timber ceilings, custom storage & clean recessed lighting',
    secondaryCta: {
      label: 'See Interior Services',
      href: '#interiors',
    },
    metrics: [
      { value: 'One Roof', label: 'Design to Handover' },
      { value: 'Precise', label: 'Joinery & Smart Storage' },
      { value: 'Clean', label: 'Concealed Wires & Connections' },
      { value: 'Reliable', label: 'Quality & Workmanship' },
    ],
  },
  {
    id: 'turnkey',
    theme: 'forest' as const,
    tag: 'Turnkey Delivery',
    eyebrow: 'One Team · Start to Finish',
    headline: 'You dream it. We build it, and hand you the keys—ready to begin.',
    lead: 'Skip the stress of juggling masons, fabricators and carpenters. One team builds the structure and finishes the interiors, with a price and a finish date you’ll know before we begin.',
    image: '/images/turnkey-integration.jpg',
    alt: 'Seamless architectural transition from exterior steel-and-glass veranda to warm finished interior lounge',
    primaryCtaLabel: 'Talk to our team →',
    secondaryCta: {
      label: 'See How We Deliver',
      href: '#turnkey',
    },
    metrics: [
      { value: 'Single Point', label: 'From Plan to Keys' },
      { value: 'One Call', label: 'For Every Question' },
      { value: 'Agreed', label: 'Before We Begin' },
      { value: 'South India', label: 'Where We Build' },
    ],
  },
] as const;

export const HERO_METRICS = [
  { value: '65%', label: 'Lighter vs. Brick & RCC' },
  { value: '4–8 wks', label: 'Up to 600 Sq.Ft · 8–12 Larger' },
  { value: '50–100mm', label: 'Insulated PUF Wall Core' },
  { value: '100+', label: 'Sites Delivered' },
] as const;

export const CONTRAST_LEDGER = [
  {
    dimension: 'Wait Time',
    conventional: '6+ months of cement curing & rain delays',
    greendot: '4–8 weeks (up to 600 sq.ft) · 8–12 weeks (larger builds)',
  },
  {
    dimension: 'Weight on Roof',
    conventional: 'Heavy brick walls that risk ceiling cracks',
    greendot: 'Up to 65% lighter vs. brick & RCC—safe on your terrace',
  },
  {
    dimension: 'Heat & AC Load',
    conventional: 'Uninsulated 9-inch brick (~0.45+ W/m²K U-value)',
    greendot: '50–100mm PUF (~0.21–0.41 W/m²K) · 25–40% lower AC load',
  },
  {
    dimension: 'Scope & Cost Clarity',
    conventional: 'Rough quotes that escalate mid-way',
    greendot: 'Transparent estimate and scope agreed before work starts',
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
    metric: '65% Lighter',
    title: 'Safe for Existing Rooftops',
    detail:
      'PUF panels weigh ~10–15 kg/m² vs. 200–300 kg/m² for brick, and LGSF structures are up to 65% lighter than RCC—reducing foundation costs by 20–40% and protecting your terrace.',
  },
  {
    metric: '4–8 / 8–12 Wks',
    title: 'Fast Dry Assembly, Minimal Mess',
    detail:
      'Up to 600 sq.ft builds finish in 4–8 weeks and larger builds in 8–12 weeks—parts are prepared off-site while your space is prepped.',
  },
  {
    metric: '25–40% Less AC',
    title: 'Built for Chennai Heat',
    detail:
      '50–100mm PUF roof and wall panels (0.21–0.41 W/m²K) and insulated LGSF cavities deliver 2–3× the thermal resistance of a 9-inch brick wall—cutting cooling energy by 25–40%.',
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
    spec: 'Galvanized Steel (AZ150 Corrosion-Resistant)',
    detail:
      'A high-strength galvanized steel frame that doesn’t rust—precision-cut to your room size for structural safety at a fraction of brick weight.',
  },
  {
    layer: 'Heat-Blocking Core',
    role: 'Cool & Quiet Walls + Roof',
    spec: '50–100mm PUF Panels (0.21–0.41 W/m²K)',
    detail:
      'Interlocking PUF wall and roof panels outperform 9-inch brick (~0.45+ W/m²K) to block roof heat gain, cut AC energy by 25–40%, and seal joints against monsoon rain.',
  },
  {
    layer: 'Weatherproof Outer Wall',
    role: 'Tough Exterior',
    spec: 'Fibre-Cement Boards (Fire, Termite & Weather Resistant)',
    detail:
      'Non-combustible fibre-cement exterior boards that are fire-safe, termite-resistant, and weather-durable against coastal salt air and monsoons.',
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
      'We plan the structure and the interiors at the same time—so you never wait for one contractor to finish before the next starts.',
  },
  {
    title: 'No Messy Wires or Pipes',
    description:
      'Electrical conduits, AC lines, and plumbing are routed inside the walls before closing, keeping every room clean and clutter-free.',
  },
  {
    title: 'Tested Before Key Handover',
    description:
      'We inspect every light, switch, pipe, and weather seal together with you before handing over the keys.',
  },
] as const;

export const TYPOLOGIES: SpaceTypology[] = [
  {
    index: '01',
    eyebrow: 'ROOFTOP EXTENSIONS · 65% LIGHTER',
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
    eyebrow: 'CAFÉS & COMMERCIAL · 8–12 WEEKS',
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
      'Built with corrosion-resistant galvanized steel and weather-resistant fibre-cement boards engineered for coastal humidity and monsoon rain.',
    specTag: 'Hybrid Steel + PUF + Acoustic Timber',
    image: {
      url: '/images/typology-farmhouse.jpg',
      alt: 'Elevated coastal weekend farmhouse along East Coast Road with shaded veranda deck',
    },
  },
  {
    index: '04',
    eyebrow: 'WORKSPACES & INTERIORS · TURNKEY',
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
    slug: 'magizh-clinic-vadaperumbakkam',
    title: 'Magizh Multispeciality Clinic',
    status: 'Completed Project',
    sector: 'commercial',
    sectorLabel: 'Turnkey Interiors',
    location: 'Vadaperumbakkam, Madhavaram, Chennai',
    summary:
      'A 1,200 sq.ft empty building shell, turned into a fully equipped, high-traffic neighbourhood clinic in about six weeks.',
    system: 'Turnkey Interiors + MS Mezzanine',
    area: '1,200 Sq.Ft',
    handover: '6 Weeks',
    timelineStatus: 'Completed within the 45-day timeline (10 Aug 2026 – 20 Sep 2026)',
    timelineDetail:
      'Area 1,200 sq.ft · Ceiling height 16 ft · Scope Turnkey interiors with mezzanine · Started 10 Aug 2026 · Handed over 20 Sep 2026',
    image: {
      url: '/images/projects/magizh-clinic/cover.jpg',
      alt: 'Magizh Multispeciality Clinic reception and fluted timber feature wall in Vadaperumbakkam, Chennai',
      caption:
        'Reception desk and vertical fluted timber feature wall with concealed LED lighting.',
    },
    problem:
      'The client needed a fully working multispeciality clinic for Vadaperumbakkam, Madhavaram—where residents previously had no quick access to medical support nearby—in a building that was an empty shell. Every room, service, and finish had to be planned and built within a fixed 45-day timeline.',
    siteCondition:
      'Empty building with walls only, 1,200 sq.ft floor area and 16 ft ceiling height. Work ran on a temporary electrical connection with frequent power cuts.',
    clientRequirement:
      'Make the most of the space and its 16 ft height, and open as a fully functional clinic within 45 days.',
    engineeringApproach:
      'GreenDot used the ceiling height to add a customised, structurally designed mild-steel (MS) mezzanine, reached by an MS staircase. It holds the lab, storage room, admin room, and changing room, adding usable area without enlarging the footprint. The ground floor was planned for patient-facing areas: reception, an X-ray room with lead-shielded doors, a procedure room, a physiotherapy room, consultation rooms for orthopaedics and paediatrics, and a pharmacy with direct access from outside.',
    executionHighlights: [
      'Structurally designed MS mezzanine with MS staircase for the lab, storage, admin, and changing rooms',
      'Gypsum partitions and tile flooring across the clinic',
      'Concealed wiring and service lines, with a 1-ton AC in every room',
      'X-ray room fitted with lead sheets layered into the doors for radiation shielding, as per norms',
      'Reception and waiting area planned for 15 patients',
      'Work on a temporary power connection with frequent outages, run in planned shifts of over 20 hours a day under a safety-first site schedule',
      'Full quality checks and deep cleaning completed before handover',
    ],
    result:
      'A fully functional, high-traffic neighbourhood clinic, handed over on 20 September 2026 after final quality checks and deep cleaning, exactly as the client envisioned.',
    video: {
      url: '/images/projects/magizh-clinic/process-reel.mp4',
      title: 'Magizh Clinic — 45-Day Turnkey Execution Reel',
      caption:
        'From an empty 16 ft shell to a functional multispeciality clinic with MS mezzanine, X-ray shielding, and custom interiors.',
    },
    gallery: [
      {
        url: '/images/projects/magizh-clinic/floor-plan.jpg',
        alt: 'Magizh Multispeciality Clinic architectural floor plan and AERB X-ray room layout',
        caption:
          'Clinic floor plan: reception, consultation rooms, physio, procedure room, pharmacy, and lead-shielded X-ray suite.',
      },
      {
        url: '/images/projects/magizh-clinic/reception-spec-sheet.jpg',
        alt: 'Magizh Multispeciality Clinic reception fluted panel and LED specification sheet',
        caption:
          'Reception feature wall specification: fluted panels with concealed 3000K aluminium LED profiles.',
      },
      {
        url: '/images/projects/magizh-clinic/site-shell-steel.jpg',
        alt: 'Empty 16 ft shell with fabricated mild-steel mezzanine beams on site',
        caption:
          'Empty 1,200 sq.ft shell with fabricated mild-steel (MS) mezzanine sections arriving on site.',
      },
      {
        url: '/images/projects/magizh-clinic/steel-delivery-shell.jpg',
        alt: 'MS mezzanine steel members staged inside the clinic shell',
        caption:
          'Custom mild-steel structural beams staged for mezzanine erection.',
      },
      {
        url: '/images/projects/magizh-clinic/partitions-mezzanine.jpg',
        alt: 'Gypsum partitions and MS mezzanine staircase framing in progress',
        caption:
          'MS mezzanine framing, staircase, and gypsum partition walls taking shape.',
      },
      {
        url: '/images/projects/magizh-clinic/fluted-led-install.jpg',
        alt: 'Fluted timber wall with vertical LED strip lighting installation',
        caption:
          'Vertical LED strip lighting being fitted into the reception fluted wall.',
      },
      {
        url: '/images/projects/magizh-clinic/joinery-level-check.jpg',
        alt: 'Spirit level alignment check on fluted timber paneling',
        caption:
          'Precision spirit-level alignment check during fluted panel installation.',
      },
      {
        url: '/images/projects/magizh-clinic/reception-fluted-wall.jpg',
        alt: 'Installed fluted timber reception wall with concealed LED strips and Magizh logo',
        caption:
          'On-site installation of the fluted timber reception feature wall and integrated LED strips.',
      },
      {
        url: '/images/projects/magizh-clinic/exterior-signage.jpg',
        alt: 'Illuminated Magizh Multispeciality Clinic exterior signage at dusk',
        caption:
          'Exterior signage installation ahead of clinic launch in Vadaperumbakkam.',
      },
    ],
  },
  {
    slug: '1bhk-house-extension-mylapore',
    title: '1BHK House Extension',
    status: 'Completed Project',
    sector: 'rooftop',
    sectorLabel: 'House Extensions',
    location: 'Mylapore, Chennai',
    summary:
      'A bare 600 sq.ft first-floor slab on an independent house in Mylapore, turned into a complete 1BHK with two balconies in 35 days, with minimal disturbance to the residents.',
    system: 'LGSF + Turnkey Interiors',
    area: '600 Sq.Ft',
    handover: '35 Days',
    timelineStatus: 'Completed in 35 days (November–December 2024)',
    timelineDetail:
      'Area 600 sq.ft · Floor First floor, independent house · Layout 1BHK with kitchen, dining area and two balconies · Scope LGSF structure with turnkey interiors · Duration 35 days · Period November–December 2024',
    image: {
      url: '/images/projects/mylapore-extension/cover.jpg',
      alt: '1BHK LGSF house extension on the first floor of an independent house in Mylapore, Chennai',
      caption:
        'Completed 600 sq.ft first-floor 1BHK extension with warm exterior lighting and road-facing balcony.',
    },
    problem:
      'The client had an open, unusable slab on the first floor of their house. They wanted a complete home extension on it, but the house below stayed occupied during the work, so the build had to cause as little disturbance as possible.',
    siteCondition:
      'Bare, open 600 sq.ft slab on the first floor of an occupied independent house.',
    clientRequirement:
      'A 1BHK with a kitchen and dining area, a balcony facing the road, and a private balcony reached from the 1BHK and overlooking the house’s lawn, delivered quickly and with minimal disturbance to the residents.',
    engineeringApproach:
      'GreenDot built a lightweight LGSF structure on the existing first-floor slab and finished it with complete turnkey interiors—pre-fabricating frame sections off-site and scheduling assembly cleanly so the family downstairs could carry on with daily life.',
    executionHighlights: [
      'LGSF structure built on the existing first-floor slab',
      '1BHK with a bedroom, kitchen, and dining area',
      'A road-facing balcony, and a private balcony reached from the 1BHK that overlooks the lawn',
      'Turnkey interiors: flooring, electrical, plumbing, AC, painting, kitchen units, and wardrobes',
      'Built with minimal disturbance to the residents living in the house',
      'Handed over in 35 days',
    ],
    result:
      'A bare, unusable slab converted into a complete 600 sq.ft 1BHK with two balconies, handed over as the client envisioned in 35 days.',
    video: {
      url: '/images/projects/mylapore-extension/walkthrough.mp4',
      title: 'Mylapore 1BHK Extension — Site Walkthrough',
      caption:
        'From bare first-floor slab and LGSF frame assembly to a finished 600 sq.ft 1BHK home extension.',
    },
    gallery: [
      {
        url: '/images/projects/mylapore-extension/slab-assembly.jpg',
        alt: 'Bare first-floor slab with LGSF steel framing assembly in Mylapore',
        caption:
          'Bare 600 sq.ft first-floor slab with pre-engineered LGSF steel sections staged for assembly.',
      },
      {
        url: '/images/projects/mylapore-extension/lgsf-frame.jpg',
        alt: 'LGSF structural frame erected on the first-floor slab',
        caption:
          'Galvanized LGSF structural wall framing erected on the existing slab.',
      },
      {
        url: '/images/projects/mylapore-extension/facade-boards.jpg',
        alt: 'Exterior cement-board cladding and window opening installation',
        caption:
          'Exterior fibre-cement cladding and window openings taking shape.',
      },
      {
        url: '/images/projects/mylapore-extension/windows-interiors.jpg',
        alt: 'Window framing overlooking the private lawn',
        caption:
          'Window installation overlooking the house’s private lawn and greenery.',
      },
      {
        url: '/images/projects/mylapore-extension/tile-flooring.jpg',
        alt: 'Interior checkered tile flooring installation',
        caption:
          'Interior tile flooring and finishing work inside the 1BHK extension.',
      },
      {
        url: '/images/projects/mylapore-extension/finished-day.jpg',
        alt: 'Completed 1BHK house extension exterior in daylight',
        caption:
          'Completed 600 sq.ft 1BHK extension with road-facing balcony in Mylapore.',
      },
    ],
  },
  {
    slug: 'highrise-gym-tnagar',
    title: 'Highrise Gym',
    status: 'Completed Project',
    sector: 'commercial',
    sectorLabel: 'Rooftop Commercial',
    location: 'T. Nagar, Chennai',
    summary:
      'A complete 1,800 sq.ft terrace in T. Nagar, converted into a private gym with open CrossFit and strength training areas in 90 days.',
    system: 'LGSF + Turnkey Interiors',
    area: '1,800 Sq.Ft',
    handover: '90 Days',
    timelineStatus: 'Completed within the 90-day timeline (Started May 2025)',
    timelineDetail:
      'Area 1,800 sq.ft (complete terrace) · Location T. Nagar, Chennai · Setback 5 ft · Layout Open CrossFit & strength training floor, washroom · Scope LGSF structure with high-top tent & turnkey interiors · Started May 2025 · Duration 90 days',
    image: {
      url: '/images/projects/highrise-gym-tnagar/cover.jpg',
      alt: 'Highrise Gym rooftop LGSF and high-top tensile structure with artificial turf floor in T. Nagar, Chennai',
      caption:
        'Completed 1,800 sq.ft rooftop private gym with high-top PVC-coated tent, turf training floor, and city views.',
    },
    problem:
      'The client wanted to turn an open terrace into a full gym with its own private space. The building left only a 5 ft setback around the terrace, and access for moving materials was tight, which made conventional construction impractical.',
    siteCondition:
      'Complete open terrace of 1,800 sq.ft with a 5 ft setback and tight access for material movement.',
    clientRequirement:
      'A fully functional, private gym on the whole terrace, with an open floor for CrossFit and strength training, finished and ready within 90 days.',
    engineeringApproach:
      'GreenDot built an LGSF structure covered by a high-top tent made of heavy-duty PVC-coated fabric, giving the gym weather protection, heat reduction, and privacy on an open terrace. A custom-built external crane carried heavy materials straight to the terrace so the 5 ft setback and tight access did not slow the work.',
    executionHighlights: [
      'LGSF structure covering the complete 1,800 sq.ft terrace',
      'High-top tent in heavy-duty PVC-coated fabric for weather protection, heat reduction, and privacy',
      'Custom-built external crane lifting heavy materials straight to the terrace despite the 5 ft setback',
      'Open floor planned for CrossFit and strength training',
      'Insulated flooring with an artificial turf mat across the open training area for impact and noise reduction',
      'Washroom with tiled floor, tiled walls, and custom double-vanity unit',
      'End-to-end electrical, plumbing, AC works, complete painting, and final finishing',
    ],
    result:
      'A fully functional, air-conditioned private gym on the complete terrace, handed over as the client envisioned and within the 90-day timeline.',
    gallery: [
      {
        url: '/images/projects/highrise-gym-tnagar/bare-terrace.jpg',
        alt: 'Bare 1,800 sq.ft open terrace in T. Nagar before construction',
        caption:
          'Bare 1,800 sq.ft open terrace prior to LGSF frame and crane setup.',
      },
      {
        url: '/images/projects/highrise-gym-tnagar/frame-erection.jpg',
        alt: 'LGSF steel frame and high-top roof trusses going up on the terrace',
        caption:
          'Galvanized steel framing and high-top roof trusses being erected on the terrace.',
      },
      {
        url: '/images/projects/highrise-gym-tnagar/cladding-partitions.jpg',
        alt: 'Cement-board wall enclosures and roof structure in progress',
        caption:
          'Cement-board enclosures and washroom core taking shape beneath the roof frame.',
      },
      {
        url: '/images/projects/highrise-gym-tnagar/training-floor.jpg',
        alt: 'Finished open training floor with artificial turf and utility core',
        caption:
          'Open CrossFit and strength training floor with cushioned artificial turf mat.',
      },
      {
        url: '/images/projects/highrise-gym-tnagar/washroom.jpg',
        alt: 'Completed tiled washroom inside the rooftop gym',
        caption:
          'Completed washroom with full-height tilework and ventilation.',
      },
      {
        url: '/images/projects/highrise-gym-tnagar/vanity.jpg',
        alt: 'Custom double-sink vanity with backlit mirrors in the gym washroom',
        caption:
          'Custom double-sink vanity and backlit LED mirrors.',
      },
    ],
  },
  {
    slug: 'ags-cafe-tnagar',
    title: 'AGS Cafe',
    status: 'Completed Project',
    sector: 'cafes',
    sectorLabel: 'Cafés & Retail',
    location: 'Multiplex, T. Nagar, Chennai',
    summary:
      'A 900 sq.ft, 20-seat rooftop café on the 9th floor of a working multiplex, built around the theatre’s business hours and delivered in 75 days.',
    system: 'LGSF + Turnkey Interiors',
    area: '900 Sq.Ft',
    handover: '75 Days',
    timelineStatus: 'Completed within the 75-day timeline',
    timelineDetail:
      'Area 900 sq.ft · Location 9th-floor terrace · Scope LGSF structure with turnkey interiors · Work window 2 am–11 am · Lifting Custom external crane, 500 kg capacity · Duration 75 days · Seating 20',
    image: {
      url: '/images/projects/ags-cafe-tnagar/cover.jpg',
      alt: 'Finished 20-seat AGS Cafe rooftop interior on the 9th floor of a multiplex in T. Nagar, Chennai',
      caption:
        'Completed 900 sq.ft, 20-seat air-conditioned rooftop café on the 9th-floor multiplex terrace.',
    },
    problem:
      'The client wanted a café on the terrace of a busy multiplex. Conventional construction was not practical at this height, and the work carried significant safety risks. The cinema’s screens and public movement also could not be inconvenienced during business hours.',
    siteCondition:
      'Open terrace on the 9th floor of an operating multiplex. No material could be moved through the theatre, and work was allowed only between 2 am and 11 am.',
    clientRequirement:
      'A finished, air-conditioned café with seating for 20 and a counter top for the coffee machine, built with no inconvenience to the theatre during business hours.',
    engineeringApproach:
      'GreenDot proposed a Light Gauge Steel Frame (LGSF) structure with turnkey interiors. To keep night work short and quiet, most cutting and fabrication was done in the factory, leaving only minimal work on site. A custom-built external crane, with a 500 kg lifting capacity, a purpose-made load-handling frame, and a counterweight, reached about 28 m in height and carried the materials straight to the terrace, so nothing moved through the theatre. A 50 mm PUF roof was used to reduce heat on the open terrace.',
    executionHighlights: [
      'LGSF structure, factory-cut and fabricated before reaching the site, with minimal on-site work',
      'Custom-built external crane (500 kg capacity, counterweighted load-handling frame, about 28 m high) lifting all materials to the 9th floor, with no movement through the theatre',
      'All work planned within the 2 am–11 am window',
      'Safety measures in place throughout: edge protection, harnesses, planned lifting arrangements, and night-time lighting',
      '50 mm PUF roof to reduce heat on an open terrace',
      'Tile flooring, end-to-end electrical, plumbing and AC works, and complete painting',
      '20-seat café with air conditioning and a counter top for the coffee machine',
    ],
    result:
      'A fully finished, air-conditioned 20-seat café on the multiplex’s 9th-floor terrace, handed over as the client envisioned and within the 75-day timeline.',
    video: {
      url: '/images/projects/ags-cafe-tnagar/walkthrough.mp4',
      title: 'AGS Cafe — 9th-Floor Rooftop Walkthrough',
      caption:
        'Finished 20-seat air-conditioned rooftop café built on the 9th floor of a working multiplex in T. Nagar.',
    },
    gallery: [
      {
        url: '/images/projects/ags-cafe-tnagar/bare-terrace.jpg',
        alt: 'Bare 9th-floor multiplex terrace before construction',
        caption:
          'Existing 9th-floor terrace prior to LGSF frame erection.',
      },
      {
        url: '/images/projects/ags-cafe-tnagar/crane-hoist.jpg',
        alt: 'Custom 500 kg external crane lifting LGSF steel 28 m to the 9th-floor terrace',
        caption:
          'Custom 500 kg external crane hoisting LGSF members ~28 m directly to the 9th floor without entering the theatre.',
      },
      {
        url: '/images/projects/ags-cafe-tnagar/lgsf-frame.jpg',
        alt: 'Factory-fabricated LGSF steel framing erected on the 9th-floor terrace',
        caption:
          'Factory-fabricated LGSF structural frame erected on the 9th-floor terrace.',
      },
      {
        url: '/images/projects/ags-cafe-tnagar/night-work.jpg',
        alt: 'Night-shift assembly within the 2 am to 11 am window',
        caption:
          'Controlled off-hours execution within the 2 am–11 am work window.',
      },
      {
        url: '/images/projects/ags-cafe-tnagar/cafe-counter.jpg',
        alt: 'Finished café interior with coffee machine counter and seating',
        caption:
          'Finished café interior with coffee machine counter, lighting, and seating.',
      },
      {
        url: '/images/projects/ags-cafe-tnagar/cafe-seating.jpg',
        alt: '20-seat air-conditioned rooftop café interior in T. Nagar',
        caption:
          '20-seat air-conditioned dining layout ready for multiplex guests.',
      },
    ],
  },
  {
    slug: 'access-cafe-mylapore',
    title: 'Access Cafe',
    status: 'Completed Project',
    sector: 'cafes',
    sectorLabel: 'Cafés & Retail',
    location: 'RK Salai, Mylapore, Chennai',
    summary:
      'A 1,100 sq.ft, 30-seat rooftop café on the 5th floor of a busy RK Salai office building, built within the slab’s strict load limit and delivered in 90 days.',
    system: 'LGSF + Turnkey Interiors',
    area: '1,100 Sq.Ft',
    handover: '90 Days',
    timelineStatus: 'Completed within the 90-day timeline (Handed over September 2024)',
    timelineDetail:
      'Area 1,100 sq.ft · Location 5th-floor terrace, RK Salai, Mylapore · Scope LGSF structure with turnkey interiors · Slab Post-tensioned (PT) · Seating 30 · Duration 90 days · Handed over September 2024',
    image: {
      url: '/images/projects/access-cafe-mylapore/cover.jpg',
      alt: 'Finished 30-seat Access Cafe rooftop interior on the 5th floor along RK Salai, Mylapore, Chennai',
      caption:
        'Completed 1,100 sq.ft, 30-seat air-conditioned rooftop café overlooking RK Salai.',
    },
    problem:
      'The client wanted a café on the 5th-floor terrace of a working commercial building. Conventional construction was not possible. The slab is post-tensioned (PT), reinforced with high-tension steel, and the load on it could not exceed the limit advised by the structural team that built the building. Two further rules applied: the lifts inside the premises could not be used, and no material could be moved after 8 am, during office hours.',
    siteCondition:
      '5th-floor terrace on a PT slab with a fixed load limit, in a high-traffic area, above working offices.',
    clientRequirement:
      'A finished, air-conditioned café with seating for 30 people from the offices in the building and a counter top for the coffee machine, built with no inconvenience to the offices during business hours.',
    engineeringApproach:
      'The client awarded the project to GreenDot after a careful review of the building’s load-bearing capacity. We planned the LGSF structure, the interiors, and every material to stay within the limit advised by the building’s structural team, and the design was reviewed against that limit. A custom-built external crane carried heavy materials straight to the terrace, so the lifts inside the premises were never used. A 50 mm PUF roof was used to reduce heat on the open terrace.',
    executionHighlights: [
      'LGSF structure, with the structure, interiors, and every material planned to stay within the PT slab’s advised load limit',
      'Design reviewed against the limit advised by the building’s structural team',
      'Custom-built external crane lifting heavy materials to the terrace, with no use of the lifts inside the premises',
      'No material movement after 8 am, so office hours were not disturbed',
      '50 mm PUF roof to reduce heat on an open terrace',
      '30-seat, air-conditioned café with a counter top for the coffee machine',
      'Safety measures maintained throughout the project',
      'Turnkey interiors: flooring, electrical, plumbing, AC, painting, and custom seating',
    ],
    result:
      'A finished, air-conditioned 30-seat café on the building’s 5th-floor terrace, handed over in September 2024 within the 90-day timeline, with no inconvenience to the offices below.',
    video: {
      url: '/images/projects/access-cafe-mylapore/walkthrough.mp4',
      title: 'Access Cafe — 5th-Floor Rooftop Walkthrough',
      caption:
        '30-seat air-conditioned rooftop café engineered for a post-tensioned slab on RK Salai, Mylapore.',
    },
    gallery: [
      {
        url: '/images/projects/access-cafe-mylapore/night-steel-staging.jpg',
        alt: 'LGSF steel trusses staged on the 5th-floor terrace before 8 am',
        caption:
          'Pre-fabricated LGSF trusses staged on the 5th-floor PT slab during early-morning hours.',
      },
      {
        url: '/images/projects/access-cafe-mylapore/lgsf-erection.jpg',
        alt: 'Lightweight LGSF wall frames going up on the 5th-floor terrace',
        caption:
          'Galvanized LGSF wall frames erected to stay strictly within the PT slab load limit.',
      },
      {
        url: '/images/projects/access-cafe-mylapore/lgsf-wall-truss.jpg',
        alt: 'LGSF wall framing and roof truss assembly with concealed wiring',
        caption:
          'LGSF wall and roof truss grid with electrical conduits routed inside.',
      },
      {
        url: '/images/projects/access-cafe-mylapore/insulation-mr-boards.jpg',
        alt: 'Rockwool insulation and moisture-resistant boards installed inside the LGSF frame',
        caption:
          'Rockwool thermal/acoustic insulation and moisture-resistant boards installed within the frame.',
      },
      {
        url: '/images/projects/access-cafe-mylapore/flooring-ceiling.jpg',
        alt: 'Tile flooring and recessed grid ceiling installation',
        caption:
          'Large-format tile flooring and central grid ceiling taking shape.',
      },
      {
        url: '/images/projects/access-cafe-mylapore/finished-seating.jpg',
        alt: 'Completed 30-seat Access Cafe with cane-back chairs and RK Salai views',
        caption:
          'Completed 30-seat air-conditioned café with city views along RK Salai.',
      },
    ],
  },
  {
    slug: 'urban-rooftop-studio-anna-nagar',
    title: 'Urban Rooftop Studio & Workspace',
    status: 'Concept Design',
    sector: 'rooftop',
    sectorLabel: 'Rooftop Studios',
    location: 'Anna Nagar, Chennai',
    summary:
      'A quiet 600 sq.ft. rooftop office concept designed to build safely over an existing home in 4–8 weeks, with minimal site mess.',
    system: 'Steel + Insulated Walls',
    area: '600 Sq.Ft',
    handover: '4–8 Weeks',
    timelineStatus: 'Estimated turnkey schedule for builds up to 600 sq.ft',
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
      'A sleek, cool rooftop workspace up to 65% lighter than a brick-and-RCC room, with strong summer heat protection.',
  },
  {
    slug: 'boutique-garden-cafe-chennai',
    title: 'Boutique Garden Café Enclosure',
    status: 'Concept Design',
    sector: 'cafes',
    sectorLabel: 'Cafés & Retail',
    location: 'Chennai',
    summary:
      'A bright, open-span steel and glass café concept with full kitchen wiring and counter interiors—engineered for an 8–12 week turnkey build.',
    system: 'Clear-Span Steel + Glass',
    area: '1,150 Sq.Ft',
    handover: '8–12 Weeks',
    timelineStatus: 'Estimated turnkey schedule for larger builds',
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
      'Fire-resistant fibre-cement partition walls separating kitchen and guest areas',
      'Heavy-duty utility rough-ins for espresso machines, refrigeration, and drainage',
      'Custom counter woodwork, pendant lighting, and non-slip commercial flooring',
    ],
    result:
      'A striking, ready-to-open café destination built cleanly with zero wet-site delays.',
  },
  {
    slug: 'coastal-weekend-farmhouse-ecr',
    title: 'Coastal Weekend Farmhouse',
    status: 'Concept Design',
    sector: 'hospitality',
    sectorLabel: 'Coastal Farmhouses',
    location: 'East Coast Road (ECR)',
    summary:
      'An elevated coastal getaway concept with shaded veranda decks, using galvanized steel and weather-resistant fibre-cement boards.',
    system: 'Hybrid Steel + Insulated Panels',
    area: '1,400 Sq.Ft',
    handover: '8–12 Weeks',
    timelineStatus: 'Estimated turnkey schedule for larger builds',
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
      'GreenDot engineered a galvanized steel structure anchored to pier foundations. Weather- and termite-resistant fibre cement weatherboard cladding was combined with insulated roof panels to combat coastal humidity.',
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
    status: 'Concept Design',
    sector: 'commercial',
    sectorLabel: 'Studio Annexes',
    location: 'Chennai',
    summary:
      'A quiet, sound-insulated courtyard office extension concept assembled cleanly without disturbing ongoing office work.',
    system: 'Steel + Acoustic Interiors',
    area: '950 Sq.Ft',
    handover: '8–12 Weeks',
    timelineStatus: 'Estimated turnkey schedule for larger builds',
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
      'Quiet off-site panel assembly with minimal dust or masonry noise on site',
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
      'Up to 65% lighter structural dead weight than conventional RCC and brick masonry',
      'Insulated LGSF cavity walls deliver 2–3× the thermal resistance of 230mm brick (~20–30% lower AC load)',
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
      '50mm (~0.41 W/m²K) to 100mm (~0.21 W/m²K) U-values—cutting cooling/HVAC energy by 25–40% vs. uninsulated brick',
      'Insulated PUF roof panels block overhead solar heat gain far better than uninsulated metal sheets',
      'Continuous interlocking joints help prevent monsoon water ingress and thermal bridging',
      'Dry bolted assembly eliminates wet plastering and site curing delays',
    ],
    specs: [
      { label: 'Core Density', value: '40 ± 2 kg/m³ Rigid PUF' },
      { label: 'U-Value (50–100mm)', value: '0.41 – 0.21 W/m²K' },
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
      'Engineered around your exact spatial brief, site access, and project scope',
    ],
    specs: [
      { label: 'Assembly Model', value: 'Dry Bolted Turnkey' },
      { label: 'Thermal Core', value: 'PUF + Rockwool Cavity' },
      { label: 'Glazing Spec', value: 'Double-Glazed Low-E' },
      { label: 'Total Handover', value: '4–8 Wks (≤600 sq.ft) · 8–12 Wks (Larger)' },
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
      'Regular construction often means chasing multiple contractors, long cement-curing delays, and surprise escalations mid-way. GreenDot gives you one accountable team, transparent estimates, and a fast, clean build.',
  },
  {
    question: 'Is a prefabricated room hot or noisy inside?',
    answer:
      'No. Unlike uninsulated metal sheds, we use 50–100mm PUF roof and wall panels (U-value ~0.21–0.41 W/m²K vs. ~0.45+ W/m²K for 9-inch brick) and insulated LGSF cavity walls—delivering 2–3× the thermal resistance of brick and cutting AC cooling energy by 25–40% in Chennai summers.',
  },
  {
    question: 'Will building on my terrace cause cracks downstairs?',
    answer:
      'Our PUF panels weigh roughly 10–15 kg/m² (vs. 200–300 kg/m² for brick) and LGSF structures are up to 65% lighter than traditional brick-and-RCC construction, resting safely over your existing structural pillars. Lighter loads also reduce foundation costs by 20–40% on new plots and improve seismic and wind performance.',
  },
  {
    question: 'Do I need permission or approvals for a terrace room?',
    answer:
      'No heavy conventional RCC approvals are needed for most lightweight terrace additions—our structures are proven to stand strong for well over a decade while staying free from the usual approval bottlenecks of permanent brick-and-concrete builds.',
  },
  {
    question: 'How does it hold up in cyclones or strong winds?',
    answer:
      'LGSF structures are engineered for high wind loads and are widely used in cyclone- and earthquake-prone regions due to their bolted, ductile galvanized steel frame and low dead weight.',
  },
  {
    question: 'What warranty do you give?',
    answer:
      'We provide 10 years of structural integrity coverage, 3 years of weatherproofing and leakage protection, and 3 years of defect liability (workmanship), plus manufacturer warranties on components and finishes—backed by a written handover and warranty certificate. We also offer professional AMC support for our structures.',
  },
  {
    question: 'Can the room be moved or extended later?',
    answer:
      'Yes. We design our structures to be future-ready, so in most cases they can be relocated or extended as your requirements evolve. Let us know your future plans and we will engineer the frame accordingly.',
  },
  {
    question: 'How long does a typical project take?',
    answer:
      'Builds up to 600 sq.ft typically take 4 to 8 weeks, while larger builds take 8 to 12 weeks depending on size, site access, and interior finishes—with frame parts prepared off-site in parallel.',
  },
  {
    question: 'Do you handle both the building and the interiors?',
    answer:
      'Yes. We handle both the outer structure and the complete interiors—including hidden wiring, plumbing, flooring, false ceilings, lighting, and custom woodwork—under one contract.',
  },
];
