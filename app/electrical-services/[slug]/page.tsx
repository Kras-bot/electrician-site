import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import QuoteRequestForm from "@/components/QuoteRequestForm";
import StructuredData from "@/components/StructuredData";
import { projects } from "@/data/projects";
import { getServiceBySlug, services } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema, buildServiceSchema } from "@/lib/schema";

type ServicePageProps = { params: Promise<{ slug: string }> };

const serviceSeoTitles: Record<string, string> = {
  "eicr-landlord-inspection": "EICR in Luton",
  "consumer-unit-changes": "Consumer unit replacement in Luton",
  rewires: "House rewire in Luton",
  "ev-charger-installation": "EV charger installation in Luton",
  "pat-testing": "PAT testing in Luton",
  "fault-finding-and-repairs": "Electrical fault finding in Luton",
  "electrical-installation": "Electrical installation in Luton",
  "garden-and-external-power": "Outdoor electrics in Luton",
  cctv: "CCTV installation in Luton",
  "emergency-lighting-and-smoke-alarm-hmo-compliance":
    "HMO fire alarm and emergency lighting in Luton",
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return buildPageMetadata({
    title: serviceSeoTitles[service.slug] ?? `${service.title} in Luton`,
    description: service.metaDescription,
    path: `/electrical-services/${service.slug}`,
    image: service.imageSrc,
    keywords: [`${service.title} Luton`, `${service.title} in Luton`, `electrician ${service.title.toLowerCase()} Luton`, "domestic electrician Luton"],
  });
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();
  const relatedServices = services.filter((item) => service.relatedSlugs.includes(item.slug));
  const serviceProjects = projects
    .filter((project) => project.serviceSlugs.includes(service.slug))
    .slice(0, 3);

  return <main id="main">
    <StructuredData data={[buildBreadcrumbSchema([{name:"Home",path:"/"},{name:"Electrical Services",path:"/electrical-services"},{name:service.title,path:`/electrical-services/${service.slug}`}]),buildServiceSchema(service)]}/>
    <section className="page-hero"><div className="wrap">
      <p className="crumbs"><Link href="/">Home</Link> / <Link href="/electrical-services">Electrical services</Link> / {service.title}</p>
      <p className="kicker">PowerPro Contractors · Electrical services</p>
      <h1>{service.title} in Luton</h1>
      <div className="underline"/>
      <p className="pitch">{service.description}</p>
      {service.startingPrice && (
        <p className="service-starting-price">
          <span>{service.startingPriceLabel}</span>
          <strong>From {service.startingPrice}</strong>
        </p>
      )}
      <div className="page-hero-actions"><Link className="btn btn-red" href="/request-a-quote">Get a free quote <ArrowUpRight/></Link><span className="textlink">Luton and surrounding areas</span></div>
    </div></section>
    <section className="section"><div className="wrap content-grid">
      <article className="prose">
        <h2>{service.title} in Luton</h2><p>{service.intro}</p>
        <ul className="service-bullet-links">{service.highlights.map((highlight) => <li key={highlight}><span className="highlight-check"><CheckCircle2 size={18}/></span>{highlight}</li>)}</ul>
        {service.sections.map((section) => <section key={section.title}><h2>{section.title}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section>)}
        {serviceProjects.length > 0 && (
          <section aria-labelledby="recent-jobs-heading">
            <h2 id="recent-jobs-heading">Recent jobs</h2>
            <div className="photos service-project-grid">
              {serviceProjects.map((project) => (
                <figure className="photo-slot recent-job-photo" key={project.id}>
                  <Image
                    src={project.imageSrc}
                    alt={project.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 70vw, 33vw"
                  />
                </figure>
              ))}
            </div>
          </section>
        )}
        <h2>Areas we cover</h2><p>PowerPro Contractors is based in Luton and covers nearby towns including <Link href="/areas">the areas listed here</Link>. Contact us with your postcode to confirm availability.</p>
      </article>
      <aside className="aside"><QuoteRequestForm town="Luton"/><div className="panel"><h3>Other electrical services</h3><ul>{relatedServices.map((item)=><li key={item.slug}><Link href={`/electrical-services/${item.slug}`}>{item.title}<ArrowUpRight size={13}/></Link></li>)}</ul></div></aside>
    </div></section>
  </main>;
}
