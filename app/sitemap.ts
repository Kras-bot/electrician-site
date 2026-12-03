import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";
import { services } from "@/data/services";
import { locationPages } from "@/data/locationPages";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl },
    { url: `${siteUrl}/about-us` },
    { url: `${siteUrl}/contact-us` },
    { url: `${siteUrl}/request-a-quote` },
    { url: `${siteUrl}/electrical-services` },
    { url: `${siteUrl}/areas` },
    ...services.map((service) => ({ url: `${siteUrl}/electrical-services/${service.slug}` })),
    ...locationPages.map((location) => ({ url: `${siteUrl}/${location.slug}` })),
  ];
}
