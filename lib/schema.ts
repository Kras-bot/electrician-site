import type { FaqItem } from "@/data/faqs";
import { phoneNumber } from "@/data/contact";
import { serviceAreas } from "@/data/serviceAreas";
import { siteName, siteUrl } from "@/lib/seo";

const googleReviewsUrl = "https://share.google/ogkXlZ5OJujnWrEdO";

type BreadcrumbItem = {
  name: string;
  path: string;
};

export function buildElectricianSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Electrician",
    name: siteName,
    url: siteUrl,
    telephone: phoneNumber,
    image: `${siteUrl}/Images/electrician-working-3.jpg`,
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
