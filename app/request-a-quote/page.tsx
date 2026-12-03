import type { Metadata } from "next";
import Link from "next/link";
import QuoteRequestForm from "@/components/QuoteRequestForm";
import StructuredData from "@/components/StructuredData";
import { phoneHref, phoneNumber, whatsappHref } from "@/data/contact";
import { buildPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "Request an Electrical Quote in Luton",
  description: "Request a free electrical quote from PowerPro Contractors in Luton and nearby areas. Call 07932 498216 for repairs, EICRs, rewires and installations.",
  path: "/request-a-quote",
  keywords: ["electrical quote Luton", "request electrician quote Luton", "electrician estimate Luton"],
});

export default function RequestQuotePage() {
  return <main id="main">
    <StructuredData data={buildBreadcrumbSchema([{name:"Home",path:"/"},{name:"Request a Quote",path:"/request-a-quote"}])}/>
    <section className="page-hero"><div className="wrap"><p className="crumbs"><Link href="/">Home</Link> / Request a quote</p><p className="kicker">Request a quote</p><h1>Tell us about your electrical job</h1><p className="pitch">Send a few details and PowerPro Contractors will get back to you to discuss the work and provide a quote.</p></div></section>
    <section className="section"><div className="wrap content-grid">
      <div className="prose"><h2>How it works</h2><p>Leave your name, phone number, service and a short description of what you need. Adding your postcode helps us confirm whether we cover your area.</p><h2>Prefer to speak to us?</h2><p>Call <a href={phoneHref}>{phoneNumber}</a> or <a href={whatsappHref} target="_blank" rel="noreferrer">message us on WhatsApp</a>.</p><p>We work with homeowners, landlords and letting agents across Luton and the surrounding areas.</p></div>
      <div className="aside"><QuoteRequestForm town="Luton"/></div>
    </div></section>
  </main>;
}
