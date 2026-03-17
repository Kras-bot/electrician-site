import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { services } from "@/data/services";

type ServicePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <main className="mx-auto w-[92%] max-w-6xl py-20">
      <Link
        href="/electrical-services"
        className="font-roboto text-sm uppercase tracking-[0.2em] text-primary"
      >
        Back to Services
      </Link>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <p className="font-cinzel text-sm uppercase tracking-[0.3em] text-primary">
            Service
          </p>
          <h1 className="mt-4 font-russo text-4xl text-foreground sm:text-5xl">
            {service.title}
          </h1>
          <p className="mt-6 max-w-[60ch] font-roboto text-base leading-8 text-foreground/80">
            {service.description}
          </p>
        </div>

        <div className="relative h-[420px] overflow-hidden rounded-sm bg-card">
          <Image
            src={service.imageSrc}
            alt={service.title}
            fill
            className="object-cover"
          />
        </div>
      </div>
    </main>
  );
}
