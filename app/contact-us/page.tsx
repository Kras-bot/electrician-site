import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import QuoteRequestForm from "@/components/QuoteRequestForm";
import StructuredData from "@/components/StructuredData";
import {
  companyNumber,
  phoneHref,
  phoneNumber,
  registeredOfficeAddress,
  whatsappHref,
} from "@/data/contact";
import { buildPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact PowerPro Contractors | Electrician in Luton | 07932 498216",
  description: "Contact PowerPro Contractors for electrical quotes, repairs, installations and inspections in Luton and nearby areas. Open 24/7. Call 07932 498216.",
  path: "/contact-us",
  keywords: ["contact electrician Luton", "electrician phone number Luton", "electrical quote Luton"],
});

export default function ContactUsPage() {
  return <main id="main">
    <StructuredData data={buildBreadcrumbSchema([{name:"Home",path:"/"},{name:"Contact",path:"/contact-us"}])}/>
    <section className="page-hero contact-page-hero"><div className="wrap"><p className="crumbs"><Link href="/">Home</Link> / Contact</p><h1>Contact us</h1><div className="underline"/><p className="pitch">Open 24 hours, 7 days a week. Call for same-day callouts, or send a quote request.</p></div></section>
    <section className="section"><div className="wrap contact-layout">
      <div className="contact-info">
        <div className="contact-cards">
          <a href={phoneHref}><span>Phone, 24/7</span><strong>{phoneNumber}</strong></a>
          <a href={whatsappHref} target="_blank" rel="noreferrer"><span>WhatsApp</span><strong>Message us</strong></a>
          <a href="mailto:powerprocontractors@gmail.com"><span>Email</span><strong>powerprocontractors@gmail.com</strong></a>
          <div><span>Opening hours</span><strong>Open 24/7</strong></div>
        </div>
        <address className="contact-address"><strong>PowerPro Contractors Ltd</strong><br/>Company number: {companyNumber}<br/>Registered office: {registeredOfficeAddress}<br/><a href={phoneHref}>{phoneNumber}</a></address>
        <iframe className="map" src="https://www.google.com/maps?q=Luton%2C%20Bedfordshire&output=embed" title="Map showing Luton, Bedfordshire" loading="lazy"/>
      </div>
      <div className="contact-form-column">
        <QuoteRequestForm town="Luton" title="Request a free quote" subtitle="We'll call you back, usually within the hour." submitLabel="Request my free quote"/>
        <div className="panel contact-next"><h3>What happens next?</h3><ul><li>We review the details you send.</li><li>We contact you to clarify the work.</li><li>We discuss the next step and a quote.</li></ul><Link href="/electrical-services">Browse electrical services <ArrowUpRight size={13}/></Link></div>
      </div>
    </div></section>
  </main>;
}
