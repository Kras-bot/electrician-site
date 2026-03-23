import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";
import { services } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: siteUrl,
      lastModified,
    },
    {
      url: `${siteUrl}/about-us`,
      lastModified,
    },
    {
      url: `${siteUrl}/contact-us`,
      lastModified,
    },
    {
      url: `${siteUrl}/request-a-quote`,
      lastModified,
    },
    {
      url: `${siteUrl}/electrical-services`,
      lastModified,
    },
    ...services.map((service) => ({
      url: `${siteUrl}/electrical-services/${service.slug}`,
      lastModified,
    })),
  ];
}
