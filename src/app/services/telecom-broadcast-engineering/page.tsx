import type { Metadata } from "next";
import { ServicePage } from "@/components/service/service-page";
import { servicePages } from "@/data/service-pages";
import { serviceMetadata } from "@/lib/seo";

export const dynamic = "force-static";

const content = servicePages["/services/telecom-broadcast-engineering"];

export async function generateMetadata(): Promise<Metadata> {
  return serviceMetadata(content);
}

export default function Page() {
  return <ServicePage content={content} />;
}
