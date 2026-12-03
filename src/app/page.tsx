import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { Hero } from "@/components/home/hero";
import { TrustStrip } from "@/components/home/trust-strip";
import { Flagship } from "@/components/home/flagship";
import { Disciplines } from "@/components/home/disciplines";
import { SpecTable } from "@/components/home/spec-table";
import { International } from "@/components/home/international";
import { company } from "@/data/company";
import { routeGraph } from "@/lib/jsonld";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: { absolute: "Telecommunication Engineering Sri Lanka | LASER Electricals" },
  description:
    "Broadcast engineering for Sirasa, Siyatha, Supreme and Shraddha TV. NVQ master electrician, 25+ years. Electrical, earthing and CCTV in Galle.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: company.site.locale,
    siteName: company.legalName,
    title: "Telecommunication Engineering Sri Lanka | LASER Electricals",
    url: "/",
  },
};

export default function Home() {
  return (
    <main>
      <Hero />
      <TrustStrip />
      <Flagship />
      <Disciplines />
      <SpecTable />
      <International />
      <JsonLd data={routeGraph([{ name: "Home", path: "/" }])} />
    </main>
  );
}
