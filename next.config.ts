import type { NextConfig } from "next";
import { locationPages } from "./data/locationPages";

const legacyServiceRoutes: [string, string][] = [
  ["eicr-landlord-inspection", "eicr-landlord-inspection"],
  ["consumer-unit-changes", "consumer-unit-changes"],
  ["rewires", "rewires"],
  ["pat-testing", "pat-testing"],
  ["fault-finding-repairs", "fault-finding-and-repairs"],
  ["electrical-installation", "electrical-installation"],
  ["garden-external-power", "garden-and-external-power"],
  ["cctv", "cctv"],
  [
    "emergency-lighting-smoke-alarms",
    "emergency-lighting-and-smoke-alarm-hmo-compliance",
  ],
];

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/services", destination: "/electrical-services", permanent: true },
      { source: "/services.html", destination: "/electrical-services", permanent: true },
      { source: "/about", destination: "/about-us", permanent: true },
      { source: "/about.html", destination: "/about-us", permanent: true },
      { source: "/contact", destination: "/contact-us", permanent: true },
      { source: "/contact.html", destination: "/contact-us", permanent: true },
      { source: "/areas.html", destination: "/areas", permanent: true },
      ...legacyServiceRoutes.flatMap(([legacySlug, currentSlug]) => [
        {
          source: `/${legacySlug}`,
          destination: `/electrical-services/${currentSlug}`,
          permanent: true,
        },
        {
          source: `/${legacySlug}.html`,
          destination: `/electrical-services/${currentSlug}`,
          permanent: true,
        },
      ]),
      ...locationPages.map(({ slug }) => ({
        source: `/${slug}.html`,
        destination: `/${slug}`,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
