import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      lastModified: new Date("2026-12-16T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 1
    },
    {
      url: `${siteConfig.url}/services`,
      lastModified: new Date("2026-12-16T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 0.9
    },
    {
      url: `${siteConfig.url}/services/web-development`,
      lastModified: new Date("2026-12-16T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 0.8
    },
    {
      url: `${siteConfig.url}/services/seo-services`,
      lastModified: new Date("2026-12-16T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 0.8
    },
    {
      url: `${siteConfig.url}/services/social-media-management`,
      lastModified: new Date("2026-12-16T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 0.8
    },
    {
      url: `${siteConfig.url}/services/business-automation`,
      lastModified: new Date("2026-12-16T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 0.8
    },
    {
      url: `${siteConfig.url}/privacy-policy`,
      lastModified: new Date("2026-12-16T00:00:00.000Z"),
      changeFrequency: "yearly",
      priority: 0.3
    },
    {
      url: `${siteConfig.url}/terms`,
      lastModified: new Date("2026-12-16T00:00:00.000Z"),
      changeFrequency: "yearly",
      priority: 0.3
    }
  ];
}
