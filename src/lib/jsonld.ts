import {
  absoluteUrl,
  company,
  services,
  type RoutePath,
  type ServiceId,
} from "@/data/company";
import type { FaqItem } from "@/data/service-pages";

/**
 * schema.org builders. Everything is derived from src/data/company.ts so the
 * structured data can never drift from the visible page copy.
 */

type Json = Record<string, unknown>;

const ORIGIN = company.site.url;
export const ORG_ID = `${ORIGIN}/#organization`;
export const FOUNDER_ID = `${ORIGIN}/#founder`;

const serviceId = (s: (typeof services)[number]) =>
  `${absoluteUrl(s.pagePath)}#${s.id}`;

export function organizationNode(): Json {
  const { address, geo, contact } = company;
  return {
    "@type": ["ElectricalContractor", "ProfessionalService"],
    "@id": ORG_ID,
    name: company.legalName,
    legalName: company.legalName,
    alternateName: company.shortName,
    url: ORIGIN,
    description:
      "NVQ-certified master electrician with 25+ years of field experience. Telecommunication and broadcast engineering, electrical wiring, lightning protection and copper earthing, CCTV, plumbing and maintenance from Hikkaduwa, Galle District, Sri Lanka.",
    telephone: contact.phones[0].e164,
    email: contact.email,
    contactPoint: contact.phones.map((p) => ({
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: p.e164,
    })),
    address: {
      "@type": "PostalAddress",
      streetAddress: `${address.streetAddress}, ${address.neighbourhood}`,
      addressLocality: address.city,
      addressRegion: address.region,
      postalCode: address.postalCode,
      addressCountry: address.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: geo.latitude,
      longitude: geo.longitude,
    },
    hasMap: `https://www.google.com/maps?q=${geo.latitude},${geo.longitude}`,
    identifier: {
      "@type": "PropertyValue",
      name: "Government Registration No.",
      value: company.governmentRegistrationNo,
    },
    areaServed: company.serviceAreas.map((name) => ({ "@type": "City", name })),
    knowsAbout: services.flatMap((s) => s.scope),
    founder: { "@id": FOUNDER_ID },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Engineering services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@id": serviceId(s) },
      })),
    },
  };
}

export function founderNode(): Json {
  const { leadership } = company;
  return {
    "@type": "Person",
    "@id": FOUNDER_ID,
    // `name` is only emitted once the founder's name is set in company.ts.
    ...(leadership.name ? { name: leadership.name } : {}),
    jobTitle: leadership.title,
    description: `${leadership.title} with ${leadership.experienceLabel}.`,
    worksFor: { "@id": ORG_ID },
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "certificate",
      name: leadership.certification,
    },
  };
}

export function serviceNodes(): Json[] {
  return services.map((s) => ({
    "@type": "Service",
    "@id": serviceId(s),
    name: s.name,
    serviceType: s.name,
    description: s.summary,
    url: absoluteUrl(s.pagePath),
    provider: { "@id": ORG_ID },
    areaServed: s.flagship
      ? { "@type": "Country", name: company.address.country }
      : company.serviceAreas.map((name) => ({ "@type": "City", name })),
  }));
}

type Trail = readonly { name: string; path: RoutePath | (string & {}) }[];

export function breadcrumbNode(trail: Trail, id?: string): Json {
  return {
    "@type": "BreadcrumbList",
    ...(id ? { "@id": id } : {}),
    itemListElement: trail.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqNode(path: RoutePath, faqs: readonly FaqItem[]): Json {
  return {
    "@type": "FAQPage",
    "@id": `${absoluteUrl(path)}#faq`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

type PageGraphOptions = {
  path: RoutePath;
  name: string;
  description: string;
  trail: Trail;
  pageType?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  /** Services this page is about. Defaults to every service. */
  serviceIds?: readonly ServiceId[];
  faqs?: readonly FaqItem[];
  /** Extra nodes, for example an ItemList on /projects. */
  extra?: Json[];
};

/**
 * JSON-LD graph for any route: organisation, founder, the page's Service
 * nodes, the WebPage itself, an optional FAQPage and the BreadcrumbList.
 * Built from src/data/*, so it always matches the visible copy.
 */
export function pageGraph({
  path,
  name,
  description,
  trail,
  pageType = "WebPage",
  serviceIds,
  faqs,
  extra = [],
}: PageGraphOptions): Json {
  const url = absoluteUrl(path);
  const pageServices = serviceNodes().filter((_, i) =>
    serviceIds ? serviceIds.includes(services[i].id) : true,
  );
  const mainService =
    serviceIds && pageServices.length > 0 ? pageServices[0] : undefined;

  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      founderNode(),
      ...pageServices,
      {
        "@type": pageType,
        "@id": `${url}#webpage`,
        url,
        name,
        description,
        inLanguage: "en",
        isPartOf: { "@id": `${ORIGIN}/#website` },
        about: { "@id": ORG_ID },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        ...(mainService ? { mainEntity: { "@id": mainService["@id"] } } : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${ORIGIN}/#website`,
        url: ORIGIN,
        name: company.legalName,
        publisher: { "@id": ORG_ID },
      },
      ...(faqs ? [faqNode(path, faqs)] : []),
      ...extra,
      breadcrumbNode(trail, `${url}#breadcrumb`),
    ],
  };
}

/** Home page graph: every service. */
export function routeGraph(trail: Trail): Json {
  return pageGraph({
    path: "/",
    name: company.legalName,
    description:
      "Telecommunication and broadcast engineering, electrical wiring, lightning protection, CCTV, plumbing and maintenance from Hikkaduwa, Sri Lanka.",
    trail,
  });
}
