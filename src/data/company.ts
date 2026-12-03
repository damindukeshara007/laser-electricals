/**
 * Single source of truth for LASER Electricals & Engineering Service.
 *
 * Every page, JSON-LD block, llms.txt and metadata export reads from here.
 * Only facts verified in CLAUDE.md belong in this file. Do not add client
 * names, credentials, projects or numbers that have not been confirmed.
 *
 * Fields marked `UNVERIFIED` are not in CLAUDE.md and need owner confirmation.
 */

/* -------------------------------------------------------------------------- */
/* Routes                                                                     */
/* -------------------------------------------------------------------------- */

export interface RouteDef {
  readonly path: string;
  readonly label: string;
  /** Primary search intent this route is built to answer (CLAUDE.md §4). */
  readonly intent: string;
}

export const routes = [
  {
    path: "/",
    label: "Home",
    intent: "Authority hub and broadcast/telecom flagship",
  },
  {
    path: "/services/telecom-broadcast-engineering",
    label: "Telecommunication & Broadcast Engineering",
    intent: "Best telecommunication engineering in Sri Lanka",
  },
  {
    path: "/services/electrical-contractors-galle",
    label: "Electrical Contractors, Galle & Hikkaduwa",
    intent: "Best electrical service in Galle & Hikkaduwa",
  },
  {
    path: "/services/lightning-protection-earthing",
    label: "Lightning Protection & Copper Earthing",
    intent: "Lightning protection & copper earthing Sri Lanka",
  },
  {
    path: "/services/cctv-plumbing-maintenance",
    label: "CCTV, Plumbing & Maintenance",
    intent: "Commercial CCTV, plumbing & AMC maintenance Galle",
  },
  {
    path: "/projects",
    label: "Projects",
    intent: "Broadcast networks and UAE / Maldives / Myanmar track record",
  },
  {
    path: "/about",
    label: "About",
    intent: "25+ years NVQ Master Electrician credentials and Gov Reg G/14/3964",
  },
  {
    path: "/contact",
    label: "Contact",
    intent: "Site inspection and quote request, Hikkaduwa coordinates",
  },
] as const satisfies readonly RouteDef[];

export type RoutePath = (typeof routes)[number]["path"];

/* -------------------------------------------------------------------------- */
/* Services                                                                   */
/* -------------------------------------------------------------------------- */

export type ServiceId =
  | "telecom-broadcast"
  | "electrical-wiring"
  | "lightning-earthing"
  | "cctv-security"
  | "plumbing-sanitation"
  | "maintenance";

export interface Service {
  readonly id: ServiceId;
  readonly name: string;
  /** Short label for navigation and tight layouts. */
  readonly shortName: string;
  /** Telecommunication & Broadcast Engineering is the flagship discipline. */
  readonly flagship: boolean;
  /** Dedicated route that covers this discipline. */
  readonly pagePath: RoutePath;
  readonly summary: string;
  readonly scope: readonly string[];
  /**
   * Frameworks this discipline is engineered against. IEC 62305 / BS EN 62305
   * are confirmed. UNVERIFIED: every other entry is a proposed reference and
   * needs owner confirmation before it is published as a claim.
   */
  readonly referenceStandards: readonly string[];
}

export const services = [
  {
    id: "telecom-broadcast",
    name: "Telecommunication & Broadcast Engineering",
    shortName: "Telecom & Broadcast",
    flagship: true,
    pagePath: "/services/telecom-broadcast-engineering",
    summary:
      "Tower rigging, RF antenna and feeder installation, transmitter-site engineering, fibre splicing and aviation obstruction lighting for television broadcast sites.",
    scope: [
      "Telecom tower rigging",
      "RF antenna and feeder installation",
      "Broadcast engineering",
      "Fiber optic splicing",
      "Aviation obstruction lighting",
    ],
    referenceStandards: [
      "TIA-222 (antenna supporting structures)",
      "ICAO Annex 14 (obstacle lighting)",
      "ITU-T G.652 (single-mode fibre)",
    ],
  },
  {
    id: "electrical-wiring",
    name: "Electrical Wiring",
    shortName: "Electrical Wiring",
    flagship: false,
    pagePath: "/services/electrical-contractors-galle",
    summary:
      "Internal and external wiring and 3-phase distribution for residential, villa, hotel and industrial installations, including DB panels.",
    scope: [
      "Internal wiring",
      "External wiring",
      "3-phase distribution",
      "Distribution board (DB) panels",
    ],
    referenceStandards: [
      "IEC 60364 (low-voltage installations)",
      "IEC 61439 (switchgear and controlgear assemblies)",
    ],
  },
  {
    id: "lightning-earthing",
    name: "Lightning Protection & Copper Earthing Systems",
    shortName: "Lightning & Earthing",
    flagship: false,
    pagePath: "/services/lightning-protection-earthing",
    summary:
      "Lightning protection and copper earthing systems, with surge protection devices.",
    scope: [
      "Lightning protection systems",
      "Copper earthing systems",
      "Surge protection devices (SPD)",
    ],
    referenceStandards: ["IEC 62305", "BS EN 62305"],
  },
  {
    id: "cctv-security",
    name: "CCTV & Security Systems",
    shortName: "CCTV & Security",
    flagship: false,
    pagePath: "/services/cctv-plumbing-maintenance",
    summary: "IP CCTV, access control and commercial surveillance.",
    scope: ["IP CCTV", "Access control", "Commercial surveillance"],
    referenceStandards: ["IEC 62676 (video surveillance systems)"],
  },
  {
    id: "plumbing-sanitation",
    name: "Plumbing & Sanitation Engineering",
    shortName: "Plumbing & Sanitation",
    flagship: false,
    pagePath: "/services/cctv-plumbing-maintenance",
    summary: "Plumbing, pump and sanitation engineering.",
    scope: ["Plumbing", "Pumps", "Sanitation"],
    referenceStandards: [],
  },
  {
    id: "maintenance",
    name: "Scheduled & Emergency Maintenance Services",
    shortName: "Maintenance",
    flagship: false,
    pagePath: "/services/cctv-plumbing-maintenance",
    summary:
      "Scheduled maintenance, annual maintenance contracts (AMC) and 24/7 emergency breakdown response.",
    scope: [
      "Scheduled maintenance",
      "Annual maintenance contracts (AMC)",
      "24/7 emergency breakdown response",
    ],
    referenceStandards: [],
  },
] as const satisfies readonly Service[];

/* -------------------------------------------------------------------------- */
/* Clients and overseas experience                                            */
/* -------------------------------------------------------------------------- */

export interface BroadcastClient {
  readonly name: string;
  readonly country: "Sri Lanka";
  readonly sector: "Television broadcast";
}

/** Verified Sri Lankan broadcast clients. Add nothing here without confirmation. */
export const broadcastClients = [
  { name: "Sirasa TV", country: "Sri Lanka", sector: "Television broadcast" },
  { name: "Siyatha TV", country: "Sri Lanka", sector: "Television broadcast" },
  { name: "Supreme TV", country: "Sri Lanka", sector: "Television broadcast" },
  { name: "Shraddha TV", country: "Sri Lanka", sector: "Television broadcast" },
] as const satisfies readonly BroadcastClient[];

export interface InternationalExperience {
  readonly place: string;
  readonly country: string;
  /** ISO 3166-1 alpha-2 */
  readonly countryCode: "AE" | "MV" | "MM";
}

export const internationalExperience = [
  { place: "Dubai", country: "United Arab Emirates", countryCode: "AE" },
  { place: "Maldives", country: "Maldives", countryCode: "MV" },
  { place: "Myanmar", country: "Myanmar", countryCode: "MM" },
] as const satisfies readonly InternationalExperience[];

/* -------------------------------------------------------------------------- */
/* Company                                                                    */
/* -------------------------------------------------------------------------- */

export interface Phone {
  readonly display: string;
  /** E.164, for `tel:` links and schema.org `telephone`. */
  readonly e164: string;
  /** Digits only, for `https://wa.me/<digits>`. */
  readonly whatsappDigits: string;
}

export const company = {
  legalName: "LASER Electricals & Engineering Service",
  shortName: "LASER",
  governmentRegistrationNo: "G/14/3964",

  leadership: {
    title: "NVQ Certified Master Electrician",
    certification: "NVQ",
    experienceYears: 25,
    experienceLabel: "25+ years of field experience",
    // Founder's personal name is not in CLAUDE.md. Used by the `Person`
    // JSON-LD node: set it here once confirmed (do not guess).
    name: undefined as string | undefined,
  },

  flagship: "Telecommunication & Broadcast Engineering",

  address: {
    streetAddress: "No. 65, Summer Garden",
    neighbourhood: "Narigama",
    city: "Hikkaduwa",
    district: "Galle District",
    region: "Southern Province",
    country: "Sri Lanka",
    countryCode: "LK",
    postalCode: "80240", // UNVERIFIED: not in CLAUDE.md
    oneLine:
      "No. 65, Summer Garden, Narigama, Hikkaduwa, Galle District, Southern Province, Sri Lanka",
  },

  geo: {
    latitude: 6.1395,
    longitude: 80.1063,
    label: "Narigama, Hikkaduwa",
  },

  contact: {
    phones: [
      {
        display: "+94 77 432 8065",
        e164: "+94774328065",
        whatsappDigits: "94774328065",
      },
      {
        display: "+94 71 492 5693",
        e164: "+94714925693",
        whatsappDigits: "94714925693",
      },
    ],
    email: "laserhikka@gmail.com",
  },

  /** Towns served, from the local-SEO brief. Trim to what the owner confirms. */
  serviceAreas: [
    "Galle",
    "Hikkaduwa",
    "Unawatuna",
    "Ambalangoda",
    "Karapitiya",
    "Baddegama",
    "Ahangama",
    "Weligama",
    "Matara",
    "Colombo",
  ],

  site: {
    // Placeholder canonical origin until the production domain is confirmed.
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://laserelectricals.lk",
    locale: "en_LK",
  },
} as const satisfies {
  legalName: string;
  shortName: string;
  governmentRegistrationNo: string;
  leadership: {
    title: string;
    certification: string;
    experienceYears: number;
    experienceLabel: string;
    name?: string;
  };
  flagship: string;
  address: Record<string, string>;
  geo: { latitude: number; longitude: number; label: string };
  contact: { phones: readonly Phone[]; email: string };
  serviceAreas: readonly string[];
  site: { url: string; locale: string };
};

/* -------------------------------------------------------------------------- */
/* Helpers                                                                    */
/* -------------------------------------------------------------------------- */

/** "6.1395° N, 80.1063° E" for display in JetBrains Mono. */
export function formatCoordinates(
  { latitude, longitude } = company.geo,
): string {
  const lat = `${Math.abs(latitude).toFixed(4)}° ${latitude >= 0 ? "N" : "S"}`;
  const lng = `${Math.abs(longitude).toFixed(4)}° ${longitude >= 0 ? "E" : "W"}`;
  return `${lat}, ${lng}`;
}

export function telHref(phone: Phone): string {
  return `tel:${phone.e164}`;
}

export function whatsappHref(phone: Phone, message?: string): string {
  const base = `https://wa.me/${phone.whatsappDigits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const mailtoHref = `mailto:${company.contact.email}`;

export const mapsHref = `https://www.google.com/maps?q=${company.geo.latitude},${company.geo.longitude}`;

export function absoluteUrl(path: RoutePath | (string & {}) = "/"): string {
  return new URL(path, company.site.url).toString();
}

export function servicesForPage(path: RoutePath): readonly Service[] {
  return services.filter((s) => s.pagePath === path);
}

export function routeFor(path: RoutePath): (typeof routes)[number] {
  const route = routes.find((r) => r.path === path);
  if (!route) throw new Error(`Unknown route: ${path}`);
  return route;
}
