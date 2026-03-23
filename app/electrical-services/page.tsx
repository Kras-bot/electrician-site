import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import StructuredData from "@/components/StructuredData";
import { services } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema, buildServiceListSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "Electrical Services in Luton",
  description:
    "Browse electrical services in Luton including fault finding, inspections, rewires, consumer unit upgrades, lighting, and general electrical installations.",
  path: "/electrical-services",
  keywords: [
    "electrical services Luton",
    "electrician services Luton",
    "fault finding Luton",
    "consumer unit upgrades Luton",
    "EICR Luton",
    "rewires Luton",
  ],
});

export default function ElectricalServicesPage() {
  return (
    <main className="mx-auto w-[92%] max-w-6xl py-20">
      <StructuredData
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Electrical Services", path: "/electrical-services" },
          ]),
          buildServiceListSchema(services),
        ]}
      />
      <div className="mb-12 text-center">
        <p className="font-russo text-sm uppercase tracking-[0.3em] text-primary">
          What We Do
        </p>
        <h1 className="mt-4 font-russo text-4xl text-foreground sm:text-5xl">
          All Electrical Services
        </h1>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {services.map((service) => (
          <Link
            key={service.slug}
            href={`/electrical-services/${service.slug}`}
            className="group relative block h-[360px] overflow-hidden rounded-sm bg-card"
          >
            <Image
              src={service.imageSrc}
              alt={service.title}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/50" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white">
              <h2 className="font-russo text-2xl leading-tight">
                {service.title}
              </h2>
              <p className="mt-3 font-roboto text-sm leading-6 text-white/85">
                {service.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
