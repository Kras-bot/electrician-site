export type Service = {
  slug: string;
  title: string;
  imageSrc: string;
  description: string;
};

export const services: Service[] = [
  {
    slug: "eicr-landlord-inspection",
    title: "EICR Landlord Inspection",
    imageSrc: "/Images/services/electrical-inspection.jpg",
    description:
      "Landlord EICR inspections carried out clearly and professionally to help keep rental properties safe and compliant.",
  },
  // {
  //   title: "EIC Certification",
  //   description:
  //     "Electrical Installation Certificates issued for qualifying installation work with accurate testing and documentation.",
  // },
  {
    slug: "consumer-unit-changes",
    title: "Consumer Unit Changes",
    imageSrc: "/Images/services/consumer-unit.jpg",
    description:
      "Consumer unit replacements and upgrades completed to improve protection, reliability, and overall safety.",
  },
  {
    slug: "rewires",
    title: "Rewires",
    imageSrc: "/Images/services/electrical-rewire.jpg",
    description:
      "Partial and full rewires for older properties, renovations, and installations that no longer meet modern standards.",
  },
  {
    slug: "pat-testing",
    title: "PAT Testing",
    imageSrc: "/Images/services/PAT-testing.jpg",
    description:
      "Portable appliance testing for workplaces, landlords, and commercial settings with organised reporting.",
  },
  {
    slug: "fault-finding-and-repairs",
    title: "Fault Finding and Repairs",
    imageSrc: "/Images/services/fault-finding.jpg",
    description:
      "Fault finding and electrical repairs for tripping circuits, loss of power, damaged fittings, and recurring issues.",
  },
  {
    slug: "electrical-installation",
    title: "Electrical Installation",
    imageSrc: "/Images/services/electrical-inspection.jpg",
    description:
      "General electrical installation work completed safely and neatly for homes, rental properties, and businesses.",
  },
  {
    slug: "garden-and-external-power",
    title: "Garden and External Power",
    imageSrc: "/Images/services/garden-lighting.jpg",
    description:
      "Outdoor sockets, garden power, and external electrical supplies installed for convenience, lighting, and equipment use.",
  },
  {
    slug: "cctv",
    title: "CCTV",
    imageSrc: "/Images/services/home-cctv.jpg",
    description:
      "CCTV installation to improve property security with practical positioning, tidy cabling, and dependable setup.",
  },
  {
    slug: "emergency-lighting-and-smoke-alarm-hmo-compliance",
    title: "Emergency Lighting and Smoke Alarm HMO Compliance",
    imageSrc: "/Images/services/smoke-alarm.jpg",
    description:
      "Emergency lighting and smoke alarm installations designed to support HMO safety requirements and compliance needs.",
  },
];
