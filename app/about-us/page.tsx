import type { Metadata } from "next";
import Link from "next/link";
import StructuredData from "@/components/StructuredData";
import { buildPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "About PowerPro Contractors | Luton Electricians",
  description: "Learn about PowerPro Contractors, a Luton-based electrical contractor serving homeowners, landlords and letting agents across Luton and nearby towns.",
  path: "/about-us",
  keywords: ["about PowerPro Contractors", "local electrician Luton", "electrician company Luton"],
});

export default function AboutUsPage() {
  return <main id="main">
    <StructuredData data={buildBreadcrumbSchema([{name:"Home",path:"/"},{name:"About",path:"/about-us"}])}/>
    <section className="page-hero about-page-hero"><div className="wrap"><p className="crumbs"><Link href="/">Home</Link> / About</p><h1>About PowerPro Contractors</h1><div className="underline"/><p className="pitch">Your property, our priority.</p></div></section>
    <section className="section"><div className="wrap content-grid">
      <article className="prose"><h2>Who we are</h2><p>PowerPro Contractors Ltd is a domestic electrician based in Luton. We look after homeowners, landlords and letting agents across Luton and the surrounding towns, from urgent electrical repairs to planned rewires and landlord certificates.</p><h2>How we work</h2><ul className="about-work-list"><li>We answer the phone 24 hours a day, 7 days a week.</li><li>You get a clear written price before planned work starts.</li><li>Electrical work is tested and certified where required.</li><li>We aim to leave each property tidy when the job is complete.</li></ul></article>
      <aside className="aside about-aside"><div className="panel"><h3>Talk to us</h3><p>Call <a href="tel:+447932498216">07932 498216</a> or <Link href="/request-a-quote">send a quote request</Link>.</p></div></aside>
    </div></section>
  </main>;
}
