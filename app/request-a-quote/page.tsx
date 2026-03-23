import type { Metadata } from "next";
import Link from "next/link";
import StructuredData from "@/components/StructuredData";
import { ArrowRight, MessageSquare, Phone } from "lucide-react";
import QuoteRequestForm from "@/components/QuoteRequestForm";
import { phoneHref, phoneNumber, whatsappHref } from "@/data/contact";
import { buildPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "Request an Electrical Quote",
  description:
    "Request an electrical quote in Luton for repairs, installations, inspections, rewires, consumer unit upgrades, and other domestic electrical work.",
  path: "/request-a-quote",
  keywords: [
    "electrical quote Luton",
    "request electrician quote Luton",
    "electrician estimate Luton",
    "same day electrician quote Luton",
  ],
});

export default function RequestQuotePage() {
  return (
    <main className="mx-auto w-[92%] max-w-6xl py-20">
      <StructuredData
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Request a Quote", path: "/request-a-quote" },
        ])}
      />
      <section className="grid gap-10 lg:grid-cols-[0.96fr_1.04fr] lg:items-start">
        <div className="lg:col-start-1">
          <p className="font-russo text-sm uppercase tracking-[0.3em] text-primary">
            Request A Quote
          </p>
          <h1 className="mt-4 font-russo text-4xl text-foreground sm:text-5xl">
            Request an Electrical Quote in Luton
          </h1>
        </div>

        <section className="overflow-hidden rounded-sm border border-card bg-card text-background shadow-[0_16px_40px_rgba(43,49,69,0.18)] lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div className="border-b border-background/10 px-6 py-5 sm:px-8">
            <h2 className="font-russo text-3xl leading-tight text-background sm:text-4xl">
              <span className="text-primary">Enquire now</span> by filling in
              this form
            </h2>
          </div>
          <div className="px-6 py-6 sm:px-8 sm:py-8">
            <QuoteRequestForm />
          </div>
        </section>

        <div className="grid gap-4 sm:max-w-[34rem] lg:col-start-1">
          <div>
            <p className="max-w-[62ch] font-roboto text-base leading-8 text-foreground/78">
              This form should be quick to fill in. Just leave your name,
              email, phone number, and an optional message if you want to add
              a few details about the job.
            </p>
            <p className="mt-5 max-w-[62ch] font-roboto text-base leading-8 text-foreground/78">
              Send over a few details about the job and we will get back to you
              to discuss the work, confirm anything important, and provide a
              quote.
            </p>
          </div>

          <a
            href={phoneHref}
            className="flex items-center justify-between rounded-sm border border-foreground/10 bg-background px-5 py-4 shadow-[0_10px_30px_rgba(43,49,69,0.06)] transition hover:border-primary/40"
          >
            <span className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-primary" strokeWidth={2.1} />
              <span>
                <span className="block font-roboto text-xs uppercase tracking-[0.18em] text-foreground/50">
                  Need a faster reply?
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
                  Send photos instead
                </span>
                <span className="block font-russo text-2xl text-card">
                  WhatsApp Us
                </span>
              </span>
            </span>
            <ArrowRight className="h-5 w-5 text-primary" strokeWidth={2.1} />
          </a>

          <div className="rounded-sm border border-foreground/10 bg-card p-6 text-background">
            <p className="font-russo text-2xl text-background">What Happens Next</p>
            <ul className="mt-4 grid gap-3 font-roboto text-base leading-7 text-background/78">
              <li>We review the details you send over.</li>
              <li>We look over the job requirements.</li>
              <li>We contact you back to quote, clarify, or arrange a visit.</li>
            </ul>
            <Link
              href="/contact-us"
              className="mt-5 inline-flex items-center gap-2 font-roboto text-base font-medium text-primary transition hover:text-background"
            >
              <span>General contact page</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2.1} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
