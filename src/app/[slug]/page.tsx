import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceCityLandingPage } from "@/components/seo/ServiceCityLandingPage";
import {
  getServiceCityPage,
  getServiceCitySlug,
  serviceCityPages
} from "@/config/service-city-pages";
import { siteConfig } from "@/config/site";

export function generateStaticParams() {
  return serviceCityPages.map((page) => ({ slug: getServiceCitySlug(page) }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getServiceCityPage(slug);
  if (!page) return {};

  const canonicalUrl = `${siteConfig.url}/${slug}`;

  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type: "website",
      title: `${page.title} | ZORVANI Digital`,
      description: page.description,
      url: canonicalUrl
    },
    twitter: {
      card: "summary_large_image",
      title: `${page.title} | ZORVANI Digital`,
      description: page.description
    }
  };
}

export default async function ServiceCityPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getServiceCityPage(slug);
  if (!page) notFound();

  return <ServiceCityLandingPage page={page} />;
}
