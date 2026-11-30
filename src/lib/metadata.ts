import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

interface BuildMetadataOptions {
  title: string;
  description: string;
  /** Path starting with "/", e.g. "/leistungen/bueroreinigung-berlin" */
  path: string;
  noIndex?: boolean;
}

export const TITLE_BRAND = "Glanzwerk";
export const TITLE_BENEFIT = "Fester Ansprechpartner, 3 Monate testen";

export const SERVICE_TITLE_KEYWORDS: Record<string, string> = {
  "glas-und-fensterreinigung-berlin": "Fensterreinigung Berlin",
};

export const SERVICE_TITLE_BENEFITS: Record<string, string> = {
  "glas-und-fensterreinigung-berlin": "Glasreinigung für Büros und Schaufenster",
  "bueroreinigung-berlin": "Nach Feierabend, fester Ansprechpartner",
  "unterhaltsreinigung-berlin": "Feste Intervalle, 3 Monate testen",
  "praxisreinigung-berlin": "Außerhalb der Sprechzeiten, Farbcode-System",
  "kanzleireinigung-berlin": "Diskret nach Feierabend, fester Ansprechpartner",
  "treppenhausreinigung-berlin": "Feste Intervalle für Hausverwaltungen",
  "grundreinigung-berlin": "Einmalig oder ergänzend, nach Feierabend",
};

export function seoTitle(keyword: string, benefit: string = TITLE_BENEFIT): string {
  return `${keyword} | ${benefit} | ${TITLE_BRAND}`;
}

const ogImage = {
  url: `${siteConfig.url}/opengraph-image`,
  width: 1200,
  height: 630,
  alt: siteConfig.name,
};

export function buildMetadata({ title, description, path, noIndex }: BuildMetadataOptions): Metadata {
  const url = `${siteConfig.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale: "de_DE",
      type: "website",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage.url],
    },
  };
}
