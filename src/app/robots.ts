import type { MetadataRoute } from "next";
import { schoolInfo } from "@/data/school";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${schoolInfo.websiteUrl}/sitemap.xml`,
  };
}
