import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { servicesData } from "@/config/services";
import {
  getServiceCitySlug,
  serviceCityPages
} from "@/config/service-city-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      changeFrequency: "monthly",
      priority: 1
    },
    {
      url: `${siteConfig.url}/services`,
      changeFrequency: "monthly",
      priority: 0.6
    },
    ...servicesData.map((service) => ({
      url: `${siteConfig.url}/services/${service.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.9
    })),
    ...serviceCityPages.map((page) => ({
      url: `${siteConfig.url}/${getServiceCitySlug(page)}`,
      changeFrequency: "monthly" as const,
      priority: 0.85
    })),
    ...["privacy-policy", "terms"].map((path) => ({
      url: `${siteConfig.url}/${path}`,
      changeFrequency: "yearly" as const,
      priority: 0.3
    }))
  ];
}
