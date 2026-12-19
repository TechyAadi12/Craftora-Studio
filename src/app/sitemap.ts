import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { cityPages } from "@/config/cities";
import { servicesData } from "@/config/services";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1
    },
    {
      url: `${siteConfig.url}/services`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6
    },
    ...servicesData.map((service) => ({
      url: `${siteConfig.url}/services/${service.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.9
    })),
    ...cityPages.map((city) => ({
      url: `${siteConfig.url}/${city.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.85
    })),
    ...["privacy-policy", "terms"].map((path) => ({
      url: `${siteConfig.url}/${path}`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.3
    }))
  ];
}
