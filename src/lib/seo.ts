import type { Metadata } from "next";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.zilolex.gr"
).replace(/\/+$/, "");

export const SITE_NAME = "ZILOLEX";

export const DEFAULT_OG_IMAGE = {
  url: "/brand/og-image.png",
  width: 1200,
  height: 630,
  alt: "ZILOLEX - Συνδέουμε Ανθρώπους, Ευκαιρίες & Τόπους",
};

export interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  keywords?: string[];
}

export function buildPageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  keywords,
}: PageMetadataInput): Metadata {
  const resolvedTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: "el_GR",
      alternateLocale: ["en_US"],
      siteName: SITE_NAME,
      url: path,
      title: resolvedTitle,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
      images: ["/brand/og-image.png"],
    },
  };
}
