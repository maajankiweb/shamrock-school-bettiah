import type { MetadataRoute } from "next";
import { schoolInfo } from "@/data/school";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = schoolInfo.websiteUrl;
  const routes = [
    "",
    "/about",
    "/mission-vision",
    "/courses",
    "/facilities",
    "/gallery",
    "/events",
    "/admission",
    "/uniform-fee",
    "/notices",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: "2026-12-01",
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
