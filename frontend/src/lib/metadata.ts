import { SITE_CONFIG } from "./config";
import type { Metadata } from "next";

/** Generate per-page metadata with consistent branding. */
export function generatePageMetadata(opts: {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
}): Metadata {
  const title = opts.title
    ? `${opts.title} | Kishan Tiwari`
    : SITE_CONFIG.title;
  const description = opts.description ?? SITE_CONFIG.description;
  const url = `${SITE_CONFIG.url}${opts.path ?? ""}`;
  const image = opts.image ?? `${SITE_CONFIG.url}/og-image.png`;

  return {
    title,
    description,
    metadataBase: new URL(SITE_CONFIG.url),
    openGraph: {
      title,
      description,
      url,
      siteName: "Kishan Tiwari Portfolio",
      images: [{ url: image, width: 1200, height: 630, alt: title }],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    authors: [{ name: "Kishan Tiwari", url: SITE_CONFIG.url }],
    keywords: [
      "Kishan Tiwari",
      "portfolio",
      "Aspiring Full-Stack Software Engineer",
      "Python",
      "Flask",
      "FastAPI",
      "AWS",
      "Full-Stack Developer",
      "Mumbai",
      "kishantech.me",
    ],
  };
}
