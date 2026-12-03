import type { Metadata } from "next";
import { company, type RoutePath } from "@/data/company";
import type { ServicePageContent } from "@/data/service-pages";

type PageMeta = {
  path: RoutePath;
  title: string;
  description: string;
};

/** Metadata with an absolute title (no template), canonical and social tags. */
export function pageMetadata({ path, title, description }: PageMeta): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: company.site.locale,
      siteName: company.legalName,
      title,
      description,
      url: path,
    },
    twitter: { card: "summary", title, description },
  };
}

export function serviceMetadata(content: ServicePageContent): Metadata {
  return pageMetadata({
    path: content.path,
    title: content.metadata.title,
    description: content.metadata.description,
  });
}
