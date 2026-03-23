import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import ServiceContentSections from "@/components/ServiceContentSections";
import ServiceHeroSection from "@/components/ServiceHeroSection";
import ServiceProcessSection from "@/components/ServiceProcessSection";
import StructuredData from "@/components/StructuredData";
import { ArrowRight } from "lucide-react";
import { phoneHref, phoneNumber } from "@/data/contact";
import { getServiceBySlug, services } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema, buildServiceSchema } from "@/lib/schema";

type ServicePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

const processSteps = [
  {
    step: "01",
    title: "Consultation & Quote",
    description:
      "Tell us about the job and get a clear first quote based on what you need.",
  },
  {
    step: "02",
    title: "Scheduling & Planning",
    description:
      "We review the work needed, advise on the best route, and arrange a suitable time.",
  },
  {
    step: "03",
    title: "Service Execution",
    description:
      "The job is completed safely, neatly, and with the right testing where required.",
  },
  {
    step: "04",
    title: "Final Check",
    description:
      "We run through the result, confirm everything is in order, and explain any next steps.",
  },
];

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return buildPageMetadata({
      title: "Electrical Services in Luton",
      description:
        "Browse electrical services in Luton including repairs, inspections, rewires, and electrical installations.",
      path: "/electrical-services",
    });
  }

  return buildPageMetadata({
    title: `${service.title} in Luton`,
    description: service.metaDescription,
    path: `/electrical-services/${service.slug}`,
    image: service.imageSrc,
    keywords: [
      `${service.title} Luton`,
      `${service.title} in Luton`,
      `electrician ${service.title.toLowerCase()} Luton`,
      "domestic electrician Luton",
    ],
  });
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedServices = services.filter((item) =>
    service.relatedSlugs.includes(item.slug)
  );

  return (
    <main className="relative overflow-hidden py-20">
      <StructuredData
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Electrical Services", path: "/electrical-services" },
            {
              name: service.title,
              path: `/electrical-services/${service.slug}`,
            },
          ]),
          buildServiceSchema(service),
        ]}
      />
      <ServiceHeroSection
        title={service.title}
        description={service.description}
        intro={service.intro}
        imageSrc={service.imageSrc}
        phoneHref={phoneHref}
        phoneNumber={phoneNumber}
      />

      <div className="mx-auto mt-10 w-[92%] max-w-6xl">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {service.highlights.map((highlight) => (
            <article
              key={highlight}
              className="rounded-sm border border-foreground/10 bg-background px-5 py-5 transition duration-300 ease-out hover:-translate-y-2 hover:border-primary/25"
            >
              <div className="h-1.5 w-14 bg-primary" />
              <p className="mt-4 font-roboto text-sm leading-6 text-foreground/76 sm:text-base sm:leading-7">
                {highlight}
              </p>
            </article>
          ))}
        </div>

        <ServiceProcessSection steps={processSteps} />

        <ServiceContentSections sections={service.sections} />

        <section className="mt-16 overflow-hidden rounded-sm bg-card text-background">
          <div className="grid gap-8 px-6 py-8 sm:px-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="font-russo text-sm uppercase tracking-[0.3em] text-primary">
                Related Services
              </p>
              <h2 className="mt-3 font-russo text-3xl text-background sm:text-4xl">
                Explore Related Electrical Services
              </h2>
              <p className="mt-4 max-w-[60ch] font-roboto text-sm leading-7 text-background/76 sm:text-base sm:leading-8">
                If this service is part of a wider job, these pages will help
                you plan the rest of the work more clearly.
              </p>
            </div>

            <Link
              href="/request-a-quote"
              className="inline-flex items-center justify-center rounded-sm bg-primary px-6 py-4 font-russo text-base text-background transition hover:bg-primary/90"
            >
              Get a Free Quote
            </Link>
          </div>

          <div className="grid gap-px bg-white/8 md:grid-cols-3">
            {relatedServices.map((relatedService) => (
              <Link
                key={relatedService.slug}
                href={`/electrical-services/${relatedService.slug}`}
                className="group bg-card/96 px-6 py-6 transition hover:bg-card/82"
              >
                <p className="font-roboto text-sm uppercase tracking-[0.18em] text-primary">
                  Related Service
                </p>
                <div className="mt-3 flex items-center justify-between gap-4">
                  <p className="font-russo text-2xl leading-tight text-background">
                    {relatedService.title}
                  </p>
                  <ArrowRight
                    className="h-5 w-5 shrink-0 text-background/58 transition group-hover:text-primary"
                    strokeWidth={2.1}
                  />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
