import type { Metadata } from "next";

export const siteName = "PowerPro Contractors";
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://www.powerprocontractors.co.uk";
export const defaultOgImage = "/Icons/Share-Image.png";
export const defaultSiteTitle = "Electricians in Luton | Open 24/7";
export const defaultSiteDescription =
  "PowerPro Contractors provides electrical repairs, rewires, inspections, installations, EV charger installation, consumer unit upgrades, and same-day electrician callouts in Luton and nearby areas.";

type BuildPageMetadataOptions = {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
};

export function buildPageMetadata({
  title,
  description,
  path,
  image = defaultOgImage,
  keywords,
}: BuildPageMetadataOptions): Metadata {
  const pageTitle = title.includes(siteName) ? title : `${title} | ${siteName}`;

  return {
    title: {
      absolute: pageTitle,
    },
    description,
    keywords,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: "en_GB",
      url: path,
      siteName,
      title: pageTitle,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${siteName} - ${title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: [image],
    },
  };
}
