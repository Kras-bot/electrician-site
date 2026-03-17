import Link from "next/link";
import Image from "next/image";
import { services } from "@/data/services";

export default function ElectricalServicesPage() {
  return (
    <main className="mx-auto w-[92%] max-w-6xl py-20">
      <div className="mb-12 text-center">
        <p className="font-cinzel text-sm uppercase tracking-[0.3em] text-primary">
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
