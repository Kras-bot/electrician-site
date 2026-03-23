import type { Metadata } from "next";
import Link from "next/link";
import StructuredData from "@/components/StructuredData";
import { ArrowRight, MapPin, MessageSquare, Phone } from "lucide-react";
import { phoneHref, phoneNumber, whatsappHref } from "@/data/contact";
import { serviceAreas } from "@/data/serviceAreas";
import { services } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact PowerPro Contractors",
  description:
    "Contact PowerPro Contractors for electrical quotes, repairs, installations, inspections, and domestic electrical work in Luton and surrounding areas.",
  path: "/contact-us",
  keywords: [
    "contact electrician Luton",
    "electrician phone number Luton",
    "electrical quote Luton",
    "WhatsApp electrician Luton",
  ],
});

export default function ContactUsPage() {
  return (
    <main className="mx-auto w-[92%] max-w-6xl py-20">
      <StructuredData
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact-us" },
        ])}
      />
      <section className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
        <div>
          <p className="font-russo text-sm uppercase tracking-[0.3em] text-primary">
            Contact Us
          </p>
          <h1 className="mt-4 font-russo text-4xl text-foreground sm:text-5xl">
            Book Electrical Work Or Ask For a Quote
          </h1>
          <p className="mt-6 max-w-[62ch] font-roboto text-base leading-8 text-foreground/78">
            If you need fault finding, testing, rewires, consumer unit work, or
            general electrical installations, get in touch and explain the job.
            You can call directly for the fastest response or message on
            WhatsApp with photos if that is easier.
          </p>

          <div className="mt-8 grid gap-4 sm:max-w-[32rem]">
            <a
              href={phoneHref}
              className="flex items-center justify-between rounded-sm border border-foreground/10 bg-background px-5 py-4 shadow-[0_10px_30px_rgba(43,49,69,0.06)] transition hover:border-primary/40"
            >
              <span className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary" strokeWidth={2.1} />
                <span>
                  <span className="block font-roboto text-xs uppercase tracking-[0.18em] text-foreground/50">
                    Call
                  </span>
                  <span className="block font-russo text-2xl text-card">
                    {phoneNumber}
                  </span>
                </span>
              </span>
              <ArrowRight className="h-5 w-5 text-primary" strokeWidth={2.1} />
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-sm border border-foreground/10 bg-background px-5 py-4 shadow-[0_10px_30px_rgba(43,49,69,0.06)] transition hover:border-primary/40"
            >
              <span className="flex items-center gap-3">
                <MessageSquare className="h-5 w-5 text-primary" strokeWidth={2.1} />
                <span>
                  <span className="block font-roboto text-xs uppercase tracking-[0.18em] text-foreground/50">
                    WhatsApp
                  </span>
                  <span className="block font-russo text-2xl text-card">
                    Send a Message
                  </span>
                </span>
              </span>
              <ArrowRight className="h-5 w-5 text-primary" strokeWidth={2.1} />
            </a>
          </div>
        </div>

        <div className="grid gap-4">
          <article className="rounded-sm border border-foreground/10 bg-background p-6 shadow-[0_10px_30px_rgba(43,49,69,0.06)]">
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-primary" strokeWidth={2.1} />
              <h2 className="font-russo text-2xl text-card">Areas We Cover</h2>
            </div>
            <p className="mt-4 font-roboto text-base leading-7 text-foreground/75">
              {serviceAreas.join(", ")}.
            </p>
          </article>

          <article className="rounded-sm border border-foreground/10 bg-background p-6 shadow-[0_10px_30px_rgba(43,49,69,0.06)]">
            <h2 className="font-russo text-2xl text-card">Popular Jobs</h2>
            <div className="mt-4 grid gap-3">
              {services.slice(0, 6).map((service) => (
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
            <h2 className="font-russo text-2xl text-card">Need More Detail?</h2>
            <p className="mt-4 font-roboto text-base leading-7 text-foreground/75">
              Browse the service pages first if you want to see the type of work
              covered before getting in touch.
            </p>
            <Link
              href="/electrical-services"
              className="mt-5 inline-flex items-center gap-2 font-roboto text-base font-medium text-primary transition hover:text-card"
            >
              <span>See All Services</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2.1} />
            </Link>
          </article>
        </div>
      </section>
    </main>
  );
}
