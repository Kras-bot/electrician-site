import type { Metadata } from "next";
import Link from "next/link";
import StructuredData from "@/components/StructuredData";
import { MapPin, Phone, ShieldCheck, Wrench } from "lucide-react";
import { phoneHref, phoneNumber } from "@/data/contact";
import { serviceAreas } from "@/data/serviceAreas";
import { services } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "About PowerPro Contractors",
  description:
    "Learn about PowerPro Contractors, a local electrician serving Luton and surrounding areas with reliable domestic electrical work, clear quotes, and tidy service.",
  path: "/about-us",
  keywords: [
    "about PowerPro Contractors",
    "local electrician Luton",
    "electrician company Luton",
    "domestic electrician Luton",
  ],
});

export default function AboutUsPage() {
  return (
    <main className="mx-auto w-[92%] max-w-6xl py-20">
      <StructuredData
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about-us" },
        ])}
      />
      <section className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
        <div>
          <p className="font-russo text-sm uppercase tracking-[0.3em] text-primary">
            About PowerPro
          </p>
          <h1 className="mt-4 font-russo text-4xl text-foreground sm:text-5xl">
            Local Electrical Work With Straightforward Service
          </h1>
          <p className="mt-6 max-w-[62ch] font-roboto text-base leading-8 text-foreground/78">
            PowerPro Contractors provides reliable electrical work for homes,
            landlords, and small commercial jobs across Luton and nearby areas.
            The focus is simple: clear communication, tidy workmanship, and
            safe results that hold up properly after the job is done.
          </p>
          <p className="mt-5 max-w-[62ch] font-roboto text-base leading-8 text-foreground/78">
            Whether you need fault finding, inspections, consumer unit work,
            rewires, or general installations, you should be able to get a fast
            answer, a clear quote, and straightforward advice on the right work
            for the job.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-russo text-base text-background transition hover:bg-primary/90"
            >
              <Phone className="h-4 w-4" strokeWidth={2.2} />
              <span>{phoneNumber}</span>
            </a>
            <Link
              href="/request-a-quote"
              className="inline-flex items-center gap-2 rounded-full border border-foreground/15 px-6 py-3 font-roboto text-base text-foreground transition hover:border-primary hover:text-primary"
            >
              <span>Get a Free Quote</span>
            </Link>
          </div>
        </div>

        <div className="grid gap-4">
          <article className="rounded-sm border border-foreground/10 bg-background p-6 shadow-[0_10px_30px_rgba(43,49,69,0.06)]">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-6 w-6 text-primary" strokeWidth={2.1} />
              <h2 className="font-russo text-2xl text-card">How We Work</h2>
            </div>
            <p className="mt-4 font-roboto text-base leading-7 text-foreground/75">
              Clear recommendations, practical scheduling, and tidy work on site
              without overcomplicating the job.
            </p>
          </article>

          <article className="rounded-sm border border-foreground/10 bg-background p-6 shadow-[0_10px_30px_rgba(43,49,69,0.06)]">
            <div className="flex items-center gap-3">
              <Wrench className="h-6 w-6 text-primary" strokeWidth={2.1} />
              <h2 className="font-russo text-2xl text-card">Core Services</h2>
            </div>
            <div className="mt-4 grid gap-3">
              {services.slice(0, 5).map((service) => (
                <Link
                  key={service.slug}
                  href={`/electrical-services/${service.slug}`}
                  className="font-roboto text-base text-foreground/78 transition hover:text-primary"
                >
                  {service.title}
                </Link>
              ))}
            </div>
          </article>

          <article className="rounded-sm border border-foreground/10 bg-background p-6 shadow-[0_10px_30px_rgba(43,49,69,0.06)]">
            <div className="flex items-center gap-3">
              <MapPin className="h-6 w-6 text-primary" strokeWidth={2.1} />
              <h2 className="font-russo text-2xl text-card">Areas Covered</h2>
            </div>
            <p className="mt-4 font-roboto text-base leading-7 text-foreground/75">
              {serviceAreas.join(", ")}.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
