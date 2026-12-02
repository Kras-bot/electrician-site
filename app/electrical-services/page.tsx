import type { Metadata } from "next";
import Link from "next/link";
import ServiceCardGrid from "@/components/ServiceCardGrid";
import StructuredData from "@/components/StructuredData";
import { services } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema, buildServiceListSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "Electrical Services in Luton",
  description: "Browse electrical services in Luton including EICRs, consumer units, rewires, PAT testing, fault finding, installations, outdoor power and CCTV.",
  path: "/electrical-services",
  keywords: ["electrical services Luton", "electrician services Luton", "fault finding Luton", "consumer unit upgrades Luton", "EICR Luton", "rewires Luton"],
});

export default function ElectricalServicesPage() {
  return <main id="main">
    <StructuredData data={[buildBreadcrumbSchema([{name:"Home",path:"/"},{name:"Electrical Services",path:"/electrical-services"}]),buildServiceListSchema(services)]}/>
    <section className="page-hero"><div className="wrap"><p className="crumbs"><Link href="/">Home</Link> / Services</p><p className="kicker">What we do</p><h1>Electrical services in Luton</h1><p className="pitch">Nine services for homes, landlords and small businesses. Every job is assessed carefully and completed with the right testing and certification where required.</p></div></section>
    <section className="section"><div className="wrap"><ServiceCardGrid services={services}/></div></section>
  </main>;
}
