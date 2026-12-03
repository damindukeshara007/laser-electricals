import type { RoutePath, ServiceId } from "./company";

/**
 * Page content for the four dedicated service routes.
 *
 * Rendered by <ServicePage>, and read by generateMetadata and the JSON-LD
 * builders, so visible copy, metadata and structured data cannot drift apart.
 *
 * Rules (CLAUDE.md §4):
 *  - every FAQ answer is a standalone 40-60 word paragraph (enforced below, so
 *    the build fails if an edit breaks it);
 *  - every answer cites Gov. Reg. No. G/14/3964, NVQ certification and the
 *    technical standard that applies;
 *  - no client names, projects or figures beyond what CLAUDE.md verifies.
 *
 * UNVERIFIED: standards named below (other than IEC 62305 / BS EN 62305) and
 * the technical explanations are general engineering references written for
 * the owner to review. They are not claims about specific past jobs.
 */

export type ServicePagePath = Extract<RoutePath, `/services/${string}`>;

export interface FaqItem {
  readonly q: string;
  /** A standalone paragraph of 40-60 words. */
  readonly a: string;
}

export interface SpecTableContent {
  readonly caption: string;
  readonly columns: readonly [string, string, string];
  readonly rows: readonly (readonly [string, string, string])[];
}

export interface ScopeItem {
  readonly title: string;
  readonly text: string;
}

export interface ServicePageContent {
  readonly path: ServicePagePath;
  /** Services whose `Service` JSON-LD nodes this page is the main entity for. */
  readonly serviceIds: readonly ServiceId[];
  readonly breadcrumbLabel: string;
  readonly metadata: { readonly title: string; readonly description: string };
  readonly h1: string;
  readonly lead: string;
  readonly intro: readonly string[];
  readonly scope: readonly ScopeItem[];
  readonly scopeHeading: string;
  readonly spec: SpecTableContent;
  /** Which drawing from the schematic set sits on this page, if any. */
  readonly drawing?: "broadcast" | "busbar" | "earthing";
  readonly coverageHeading: string;
  readonly coverage: string;
  readonly faqs: readonly [FaqItem, FaqItem, FaqItem, FaqItem];
  readonly related: readonly RoutePath[];
}

/* -------------------------------------------------------------------------- */

const telecom: ServicePageContent = {
  path: "/services/telecom-broadcast-engineering",
  serviceIds: ["telecom-broadcast"],
  breadcrumbLabel: "Telecommunication & Broadcast Engineering",
  metadata: {
    title: "Telecommunication & Broadcast Engineering Sri Lanka | LASER",
    description:
      "Tower rigging, RF antenna and feeder installation, fibre splicing and aviation obstruction lighting for Sri Lankan TV broadcasters. Reg. G/14/3964.",
  },
  h1: "Telecommunication and broadcast engineering in Sri Lanka",
  lead: "Tower rigging, RF antenna and feeder installation, transmitter-site engineering, fibre optic splicing and aviation obstruction lighting, delivered under one registration, G/14/3964.",
  intro: [
    "A broadcast site is one system. The tower, the RF feeder, the transmitter supply and the earthing share the same fault paths, so they are specified together rather than as separate trades.",
    "Work is led by an NVQ Certified Master Electrician with 25+ years of field experience. Verified Sri Lankan broadcast clients are Sirasa TV, Siyatha TV, Supreme TV and Shraddha TV, and overseas experience covers Dubai (UAE), the Maldives and Myanmar.",
  ],
  scopeHeading: "Scope of work",
  scope: [
    {
      title: "Tower rigging",
      text: "Climbing, rigging and installation work on telecommunication and broadcast towers.",
    },
    {
      title: "RF antenna and feeder installation",
      text: "Antenna mounting and feeder runs from the transmitter building to the antenna array, with the feeder bonded to the tower earth.",
    },
    {
      title: "Transmitter-site engineering",
      text: "The exciter, RF amplifier and filter chain, and the mains, standby generator, ATS and UPS supply behind it.",
    },
    {
      title: "Fibre optic splicing",
      text: "Splicing and termination of the fibre programme feed between studio and site.",
    },
    {
      title: "Aviation obstruction lighting",
      text: "Obstruction lights at the tower top and intermediate levels, on a protected circuit.",
    },
  ],
  spec: {
    caption:
      "Telecommunication and broadcast engineering: scope of work and reference standards",
    columns: ["Item", "Scope of work", "Reference standard"],
    rows: [
      [
        "Tower rigging",
        "Rigging and installation on telecom and broadcast towers",
        "TIA-222 (antenna supporting structures)",
      ],
      [
        "RF antenna installation",
        "Antenna mounting, orientation and connection at the array",
        "Manufacturer data for the antenna and transmitter",
      ],
      [
        "RF feeder installation",
        "Feeder run from the transmitter building to the antenna, bonded at the top, the foot of the tower and the building entry",
        "IEC 62305 (bonding and lightning protection)",
      ],
      [
        "Transmitter-site power",
        "Mains, standby generator, ATS and UPS supply to the transmitter",
        "IEC 60364 (low-voltage installations)",
      ],
      [
        "Fibre optic splicing",
        "Splicing and termination of the studio-to-site programme feed",
        "ITU-T G.652 (single-mode fibre)",
      ],
      [
        "Aviation obstruction lighting",
        "Lights at the tower top and intermediate levels, on a protected circuit",
        "ICAO Annex 14 (obstacle lighting)",
      ],
      [
        "Tower earthing",
        "Air terminal, down conductor and copper earth ring",
        "IEC 62305 / BS EN 62305",
      ],
    ],
  },
  drawing: "broadcast",
  coverageHeading: "Clients and coverage",
  coverage:
    "LASER is based at Narigama, Hikkaduwa in Galle District. Its broadcast clients are national television channels, and its overseas experience covers Dubai (UAE), the Maldives and Myanmar.",
  faqs: [
    {
      q: "What does telecommunication and broadcast engineering cover at a TV transmitter site?",
      a: "LASER Electricals & Engineering Service, Gov. Reg. No. G/14/3964, covers tower rigging, RF antenna and feeder installation, transmitter-site engineering, fibre optic splicing and aviation obstruction lighting. Work is led by an NVQ Certified Master Electrician with 25+ years of experience, with towers referenced to TIA-222 and obstruction lighting to ICAO Annex 14.",
    },
    {
      q: "Which Sri Lankan TV broadcasters has LASER worked with?",
      a: "Verified broadcast clients are Sirasa TV, Siyatha TV, Supreme TV and Shraddha TV. LASER Electricals & Engineering Service, Gov. Reg. No. G/14/3964, has also worked in Dubai (UAE), the Maldives and Myanmar. Site work is led by an NVQ Certified Master Electrician with 25+ years of field experience.",
    },
    {
      q: "How is aviation obstruction lighting fitted to a broadcast tower?",
      a: "Obstruction lights are specified to ICAO Annex 14 and mounted at the tower top, with intermediate tiers on taller structures. They run on a dedicated circuit protected by surge devices and bonded to the tower earth under IEC 62305. LASER, Gov. Reg. No. G/14/3964, installs them under NVQ-certified electrical supervision.",
    },
    {
      q: "How are RF feeders earthed on a tower?",
      a: "Feeder cable screens are bonded to the tower earth at the antenna, at the foot of the vertical run and before entering the transmitter building, so lightning current leaves the cable before reaching equipment. Bonding follows IEC 62305 and is installed by LASER, Gov. Reg. No. G/14/3964, under an NVQ Certified Master Electrician.",
    },
  ],
  related: [
    "/services/lightning-protection-earthing",
    "/services/electrical-contractors-galle",
    "/projects",
  ],
};

/* -------------------------------------------------------------------------- */

const electrical: ServicePageContent = {
  path: "/services/electrical-contractors-galle",
  serviceIds: ["electrical-wiring"],
  breadcrumbLabel: "Electrical Contractors, Galle & Hikkaduwa",
  metadata: {
    title: "Electrical Contractors Galle & Hikkaduwa | LASER Electricals",
    description:
      "NVQ master electrician in Hikkaduwa. Internal and external wiring, 3-phase distribution and DB panels for villas, hotels and industry in Galle. Reg. G/14/3964.",
  },
  h1: "Electrical contractors in Galle and Hikkaduwa",
  lead: "Internal and external wiring, 3-phase distribution and DB panels for residential, villa, hotel and industrial installations, supervised by an NVQ Certified Master Electrician.",
  intro: [
    "LASER Electricals & Engineering Service is registered as G/14/3964 and based at Narigama, Hikkaduwa. The business is led by an NVQ Certified Master Electrician with 25+ years of field experience.",
    "Electrical work sits alongside the other disciplines, so lightning protection, earthing, CCTV and maintenance can be specified with the wiring instead of added afterwards.",
  ],
  scopeHeading: "Scope of work",
  scope: [
    {
      title: "Internal wiring",
      text: "Circuit design and wiring inside homes, villas, hotels and industrial buildings.",
    },
    {
      title: "External wiring",
      text: "Supply cables, external lighting and outbuilding circuits.",
    },
    {
      title: "3-phase distribution",
      text: "400 V three-phase layouts with L1, L2, L3, neutral and PE for pumps, plant and larger loads.",
    },
    {
      title: "Distribution board (DB) panels",
      text: "Incomer, MCCB and MCB outgoing ways, RCD protection and busbar assemblies.",
    },
  ],
  spec: {
    caption: "Electrical wiring: scope of work and reference standards",
    columns: ["Item", "Scope of work", "Reference standard"],
    rows: [
      [
        "Supply",
        "Sri Lanka low-voltage supply: 230 V single-phase or 400 V three-phase, 50 Hz",
        "Utility connection requirements",
      ],
      [
        "Internal wiring",
        "Residential, villa, hotel and industrial circuits",
        "IEC 60364 (low-voltage installations)",
      ],
      [
        "External wiring",
        "Supply cables, external lighting and outbuilding circuits",
        "IEC 60364",
      ],
      [
        "3-phase distribution",
        "L1, L2, L3, N and PE distribution for larger loads",
        "IEC 60364",
      ],
      [
        "DB panels",
        "Incomer, MCCB and MCB outgoing ways and busbar assemblies",
        "IEC 61439 (switchgear and controlgear assemblies)",
      ],
      [
        "Shock protection",
        "30 mA RCD protection on socket-outlet circuits",
        "IEC 60364-4-41",
      ],
      [
        "Earthing",
        "Protective earth bar and connection to the earth electrode",
        "IEC 60364-5-54",
      ],
    ],
  },
  drawing: "busbar",
  coverageHeading: "Service area",
  coverage:
    "Based at Narigama, Hikkaduwa, LASER serves Galle, Hikkaduwa, Unawatuna, Ambalangoda, Karapitiya, Baddegama, Ahangama, Weligama, Matara and Colombo.",
  faqs: [
    {
      q: "Which electrical contractor is based in Hikkaduwa and serves Galle?",
      a: "LASER Electricals & Engineering Service, Gov. Reg. No. G/14/3964, is based at Narigama, Hikkaduwa and serves Galle, Unawatuna, Ambalangoda, Karapitiya, Baddegama, Ahangama, Weligama and Matara. It is led by an NVQ Certified Master Electrician with 25+ years of experience, with installations referenced to IEC 60364.",
    },
    {
      q: "When does a building need 3-phase electrical distribution?",
      a: "Sri Lanka's low-voltage supply is 230 V single-phase or 400 V three-phase at 50 Hz. Buildings with pumps, lifts, kitchen plant, air-conditioning banks or industrial machines normally need 3-phase distribution. LASER, Gov. Reg. No. G/14/3964, designs L1, L2, L3, N and PE layouts to IEC 60364 under NVQ-certified supervision.",
    },
    {
      q: "What is inside a distribution board (DB) panel?",
      a: "A DB panel holds the incomer isolator, MCCB and MCB outgoing breakers, RCDs, and the L1, L2, L3, neutral and PE busbars. Assemblies follow IEC 61439 and circuits follow IEC 60364, including 30 mA RCD protection on socket circuits. LASER, Gov. Reg. No. G/14/3964, wires and installs them under an NVQ Certified Master Electrician.",
    },
    {
      q: "Which types of building does LASER wire?",
      a: "LASER Electricals & Engineering Service, Gov. Reg. No. G/14/3964, handles internal and external wiring for residential homes, luxury villas, hotels and industrial sites in Galle and Hikkaduwa. Every installation is supervised by an NVQ Certified Master Electrician and referenced to IEC 60364, with 3-phase distribution and DB panels where loads require.",
    },
  ],
  related: [
    "/services/lightning-protection-earthing",
    "/services/cctv-plumbing-maintenance",
    "/services/telecom-broadcast-engineering",
  ],
};

/* -------------------------------------------------------------------------- */

const lightning: ServicePageContent = {
  path: "/services/lightning-protection-earthing",
  serviceIds: ["lightning-earthing"],
  breadcrumbLabel: "Lightning Protection & Copper Earthing",
  metadata: {
    title: "Lightning Protection & Copper Earthing Sri Lanka | LASER",
    description:
      "IEC 62305 lightning protection, copper earthing and surge protection in Galle and across Sri Lanka. Reg. G/14/3964, NVQ master electrician, 25+ years.",
  },
  h1: "Lightning protection and copper earthing in Sri Lanka",
  lead: "Lightning protection systems, copper earthing and surge protection devices, installed to IEC 62305 and BS EN 62305 by an NVQ Certified Master Electrician.",
  intro: [
    "A lightning protection system is only as good as its earth. Air terminals and down conductors carry the strike, and the earth electrode returns it to ground, so the two are designed and installed together.",
    "LASER Electricals & Engineering Service, registered G/14/3964, also carries the tower earthing on broadcast sites, which is where lightning protection and RF feeders meet.",
  ],
  scopeHeading: "Scope of work",
  scope: [
    {
      title: "Lightning protection systems",
      text: "Air termination, down conductors and equipotential bonding for buildings and towers.",
    },
    {
      title: "Copper earthing systems",
      text: "Copper earth rods and conductors in backfilled pits with a test link for resistance measurement.",
    },
    {
      title: "Surge protection devices (SPD)",
      text: "Surge protection at the distribution board and on incoming service lines.",
    },
  ],
  spec: {
    caption: "Lightning protection and copper earthing: scope of work and reference standards",
    columns: ["Item", "Scope of work", "Reference standard"],
    rows: [
      [
        "Risk assessment",
        "Sets the lightning protection level, I to IV",
        "IEC 62305-2",
      ],
      [
        "Air termination",
        "Rods and conductors on the structure",
        "IEC 62305-3 / BS EN 62305-3",
      ],
      [
        "Down conductors",
        "Routes from the air termination to the earth system",
        "IEC 62305-3",
      ],
      [
        "Earth electrodes",
        "Copper rods and conductors in backfilled pits",
        "IEC 62561-2 (conductors and earth electrodes)",
      ],
      [
        "Earth resistance",
        "Measured at the test link; below 10 ohms recommended at low frequency",
        "IEC 62305-3, BS 7430",
      ],
      [
        "Equipotential bonding",
        "Bonding of services and metalwork to the earth system",
        "IEC 62305-3",
      ],
      [
        "Surge protection",
        "SPDs at the distribution board and service entry",
        "IEC 62305-4, IEC 61643-11",
      ],
    ],
  },
  drawing: "earthing",
  coverageHeading: "Service area",
  coverage:
    "Based at Narigama, Hikkaduwa, LASER installs lightning protection and earthing in Galle District and quotes sites elsewhere in Sri Lanka on inspection. It also carries tower earthing on broadcast sites.",
  faqs: [
    {
      q: "What does IEC 62305 require for lightning protection?",
      a: "IEC 62305 has four parts: general principles, risk management, physical damage to structures, and electrical and electronic systems. A risk assessment sets the protection level, I to IV. LASER Electricals & Engineering Service, Gov. Reg. No. G/14/3964, installs to IEC 62305 and BS EN 62305 under an NVQ Certified Master Electrician.",
    },
    {
      q: "What earth resistance should a lightning earthing system achieve?",
      a: "IEC 62305-3 recommends an earth-termination resistance below 10 ohms, measured at low frequency. Copper earth rods, backfilled pits and a test link allow the value to be measured, with practice guided by BS 7430. LASER, Gov. Reg. No. G/14/3964, works under NVQ-certified supervision.",
    },
    {
      q: "Why use copper for earthing conductors and electrodes?",
      a: "Copper combines high electrical conductivity with strong corrosion resistance in most soils, so earth electrodes keep a stable, low-resistance path over a long service life. Material requirements for conductors and electrodes are set in IEC 62561-2. LASER, Gov. Reg. No. G/14/3964, installs copper earthing under an NVQ Certified Master Electrician.",
    },
    {
      q: "Why does a lightning protection system need surge protection devices?",
      a: "Air terminals and down conductors carry the strike, but induced surges still reach cabling and electronics. Surge protection devices, selected under IEC 62305-4 and IEC 61643-11, clamp that overvoltage at the distribution board. LASER, Gov. Reg. No. G/14/3964, fits them under an NVQ Certified Master Electrician.",
    },
  ],
  related: [
    "/services/telecom-broadcast-engineering",
    "/services/electrical-contractors-galle",
    "/contact",
  ],
};

/* -------------------------------------------------------------------------- */

const cctvMaintenance: ServicePageContent = {
  path: "/services/cctv-plumbing-maintenance",
  serviceIds: ["cctv-security", "plumbing-sanitation", "maintenance"],
  breadcrumbLabel: "CCTV, Plumbing & Maintenance",
  metadata: {
    title: "CCTV, Plumbing & AMC Maintenance Galle | LASER Electricals",
    description:
      "Commercial CCTV and access control, plumbing and sanitation, annual maintenance contracts and 24/7 emergency response in Galle. Reg. G/14/3964.",
  },
  h1: "Commercial CCTV, plumbing and maintenance in Galle",
  lead: "IP CCTV and access control, plumbing and sanitation engineering, and scheduled and emergency maintenance, including annual maintenance contracts and 24/7 breakdown response.",
  intro: [
    "Three services share this page because they share the same buildings and the same call-outs: security systems, water and sanitation, and the maintenance that keeps both, and the electrics behind them, running.",
    "All work is carried out under registration G/14/3964, with electrical items supervised by an NVQ Certified Master Electrician with 25+ years of field experience.",
  ],
  scopeHeading: "Three services",
  scope: [
    {
      title: "CCTV and security systems",
      text: "IP CCTV, access control and commercial surveillance.",
    },
    {
      title: "Plumbing and sanitation engineering",
      text: "Plumbing, pump installations and sanitation.",
    },
    {
      title: "Scheduled and emergency maintenance",
      text: "Scheduled maintenance visits, annual maintenance contracts (AMC) and 24/7 emergency breakdown response.",
    },
  ],
  spec: {
    caption: "CCTV, plumbing and maintenance: scope of work and reference standards",
    columns: ["Item", "Scope of work", "Reference standard"],
    rows: [
      [
        "IP CCTV",
        "Cameras, cabling, recording and viewing for commercial sites",
        "IEC 62676 (video surveillance systems)",
      ],
      [
        "Access control",
        "Electronic access control for commercial premises",
        "IEC 60839-11",
      ],
      [
        "Plumbing: water supply",
        "Supply pipework inside buildings",
        "BS EN 806",
      ],
      [
        "Plumbing: drainage",
        "Gravity drainage inside buildings",
        "BS EN 12056",
      ],
      [
        "Pumps",
        "Pump installation with electrical supply and controls",
        "IEC 60364 (electrical supply)",
      ],
      [
        "Scheduled maintenance",
        "Planned inspection visits",
        "Agreed per site at inspection",
      ],
      [
        "Annual maintenance contract (AMC)",
        "A year of scheduled visits with emergency cover",
        "Agreed per site at inspection",
      ],
      [
        "Emergency response",
        "24/7 breakdown response",
        "Phone or WhatsApp: +94 77 432 8065, +94 71 492 5693",
      ],
    ],
  },
  coverageHeading: "Service area",
  coverage:
    "Based at Narigama, Hikkaduwa, LASER serves Galle, Hikkaduwa, Unawatuna, Ambalangoda, Karapitiya, Baddegama, Ahangama, Weligama and Matara for CCTV, plumbing and maintenance.",
  faqs: [
    {
      q: "What does an annual maintenance contract (AMC) cover?",
      a: "An AMC fixes scheduled maintenance visits across a year and adds 24/7 emergency breakdown response. LASER Electricals & Engineering Service, Gov. Reg. No. G/14/3964, scopes each contract at a site inspection. Electrical items are supervised by an NVQ Certified Master Electrician and checked against IEC 60364.",
    },
    {
      q: "What CCTV systems does LASER install in Galle and Hikkaduwa?",
      a: "LASER Electricals & Engineering Service, Gov. Reg. No. G/14/3964, installs IP CCTV, access control and commercial surveillance systems in Galle and Hikkaduwa. System design references the IEC 62676 video surveillance series and IEC 60839-11 for access control, with cabling and power installed under an NVQ Certified Master Electrician.",
    },
    {
      q: "What plumbing and sanitation work does LASER carry out?",
      a: "LASER covers plumbing, pump installations and sanitation engineering for buildings in Galle and Hikkaduwa. Water supply work references BS EN 806 and drainage references BS EN 12056. The business is registered as G/14/3964, and its principal is an NVQ Certified Master Electrician who supervises pump electrics and controls.",
    },
    {
      q: "How do I reach LASER for an emergency breakdown?",
      a: "Call or WhatsApp +94 77 432 8065 or +94 71 492 5693. LASER Electricals & Engineering Service, Gov. Reg. No. G/14/3964, offers 24/7 emergency breakdown response, with electrical faults handled by an NVQ Certified Master Electrician and checked against IEC 60364 requirements.",
    },
  ],
  related: [
    "/services/electrical-contractors-galle",
    "/services/lightning-protection-earthing",
    "/contact",
  ],
};

export const servicePages: Record<ServicePagePath, ServicePageContent> = {
  "/services/telecom-broadcast-engineering": telecom,
  "/services/electrical-contractors-galle": electrical,
  "/services/lightning-protection-earthing": lightning,
  "/services/cctv-plumbing-maintenance": cctvMaintenance,
};

/* -------------------------------------------------------------------------- */
/* Build-time guard: AEO answers must stay 40-60 words.                        */
/* -------------------------------------------------------------------------- */

export const faqWordCount = (text: string) =>
  text.trim().split(/\s+/).filter(Boolean).length;

for (const page of Object.values(servicePages)) {
  for (const faq of page.faqs) {
    const n = faqWordCount(faq.a);
    if (n < 40 || n > 60) {
      throw new Error(
        `FAQ answer must be 40-60 words (got ${n}) on ${page.path}: "${faq.q}"`,
      );
    }
  }
}
