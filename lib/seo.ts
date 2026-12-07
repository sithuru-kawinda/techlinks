import type { Metadata } from "next";

// Canonical production origin. NEXT_PUBLIC_SITE_URL may override it (e.g. previews).
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.techlinks.lk").replace(/\/+$/, "");
export const siteName = "TechLinks";

export const ogImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "TechLinks: Connect, Hire, Get It Done",
};

// Shared per-page metadata: canonical URL plus matching Open Graph and Twitter cards.
export function pageMetadata(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName,
      title,
      description,
      locale: "en_LK",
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
