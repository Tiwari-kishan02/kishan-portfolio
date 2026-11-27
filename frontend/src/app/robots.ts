import { MetadataRoute } from "next";
import { PROFILE } from "@/data/profile";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || `https://${PROFILE.domain}`;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
