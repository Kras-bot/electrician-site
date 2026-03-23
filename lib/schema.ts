import type { FaqItem } from "@/data/faqs";
import type { Service } from "@/data/services";
import { googleReviewsUrl, phoneE164 } from "@/data/contact";
import { serviceAreas } from "@/data/serviceAreas";
import { defaultOgImage, siteName, siteUrl } from "@/lib/seo";

type BreadcrumbItem = {
  name: string;
  path: string;
};

export function buildElectricianSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Electrician",
    "@id": `${siteUrl}/#electrician`,
    name: siteName,
    url: siteUrl,
    telephone: phoneE164,
    image: `${siteUrl}${defaultOgImage}`,
    description:
      "PowerPro Contractors provides electrical repairs, installations, inspections, rewires, consumer unit upgrades, and same-day electrician callouts in Luton and nearby areas.",
    areaServed: serviceAreas.map((area) => ({
      "@type": "City",
      name: area,
    })),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Luton",
      addressCountry: "GB",
    },
    sameAs: [googleReviewsUrl],
  };
}

export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: siteName,
    inLanguage: "en-GB",
  };
}

export function buildFaqSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

export function buildServiceSchema(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.metaDescription,
    url: `${siteUrl}/electrical-services/${service.slug}`,
    areaServed: serviceAreas.map((area) => ({
      "@type": "City",
      name: area,
    })),
    provider: {
      "@id": `${siteUrl}/#electrician`,
    },
  };
}

export function buildServiceListSchema(services: Service[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${siteUrl}/electrical-services/${service.slug}`,
      name: service.title,
    })),
  };
}
