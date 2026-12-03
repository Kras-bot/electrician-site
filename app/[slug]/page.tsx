import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, MapPin, Phone, ShieldCheck } from "lucide-react";
import QuoteRequestForm from "@/components/QuoteRequestForm";
import LocationLinks from "@/components/LocationLinks";
import StructuredData from "@/components/StructuredData";
import { locationPages, getLocationBySlug, locationHref } from "@/data/locationPages";
import { services } from "@/data/services";
import { phoneHref, phoneNumber } from "@/data/contact";
import { buildPageMetadata, siteUrl } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

const featuredServiceSlugs: Record<string, string> = {
  "EICR landlord inspections": "eicr-landlord-inspection",
  "Consumer unit changes": "consumer-unit-changes",
  "Fault finding and repairs": "fault-finding-and-repairs",
  Rewires: "rewires",
  "PAT testing": "pat-testing",
  "Electrical installation": "electrical-installation",
  "Garden and external power": "garden-and-external-power",
  CCTV: "cctv",
  "Emergency lighting and smoke alarms": "emergency-lighting-and-smoke-alarm-hmo-compliance",
};

export function generateStaticParams() {
  return [...locationPages.map((location) => ({ slug: location.slug })), { slug: "areas" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) {
    if (slug !== "areas") return {};
    return buildPageMetadata({
      title: "Areas We Cover | Electrician in Luton and Nearby",
      description: "PowerPro Contractors covers Luton, North London, Milton Keynes, Bedford, Leighton Buzzard, Harpenden, St Albans, Hitchin, Letchworth, Stevenage, Hatfield and Welwyn Garden City.",
      path: "/areas",
    });
  }
  return buildPageMetadata({
    title: `Electrician in ${location.name} | Open 24/7`,
    description: `Local electrician covering ${location.name} (${location.postcodes.join(", ")}). Same-day callouts, EICRs, rewires and repairs. Free quotes. Call 07932 498216.`,
    path: `/${location.slug}`,
    keywords: [`electrician in ${location.name}`, `electrician ${location.name}`, `emergency electrician ${location.name}`, `EICR ${location.name}`, `electrical repairs ${location.name}`],
  });
}

export default async function ReferencePages({ params }: Props) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);

  if (location) {
    const featured = location.featured.map((name) => services.find((service) => service.slug === featuredServiceSlugs[name])).filter((service): service is (typeof services)[number] => Boolean(service));
    const otherAreas = locationPages.filter((item) => item.name !== location.name);
    return <main id="main">
      <StructuredData data={[buildBreadcrumbSchema([{name:"Home",path:"/"},{name:"Areas we cover",path:"/areas"},{name:location.name,path:locationHref(location)}]), {
        "@context":"https://schema.org", "@type":"Service", name:`Electrical services in ${location.name}`, serviceType:"Electrical services", areaServed:{"@type":"City",name:location.name}, provider:{"@id":`${siteUrl}/#electrician`}, url:`${siteUrl}/${location.slug}`
      }]}/>
      <section className="page-hero"><div className="wrap">
        <p className="crumbs"><Link href="/">Home</Link> / <Link href="/areas">Areas we cover</Link> / {location.name}</p>
        <p className="kicker">PowerPro Contractors · Service area</p>
        <h1>Electrician in {location.name}</h1>
        <div className="underline"/>
        <p className="pitch">Open 24/7 with same-day callouts. {location.distance === "Our home town" ? "Our home town." : location.distance + "."}</p>
        <div className="page-hero-actions"><a className="btn btn-red" href="#quote">Get a free quote <ArrowUpRight/></a><a className="textlink" href={phoneHref}><Phone/> {phoneNumber}</a></div>
      </div></section>
      <section className="section"><div className="wrap location-content-grid">
        <article className="prose">
          <p className="kicker">Local coverage</p><h2>Electrical work in {location.name}</h2>
          <p>{location.intro}</p>
          <div className="facts"><div><span>Availability</span><strong>Open 24/7</strong></div><div><span>Callouts</span><strong>Same-day where available</strong></div><div><span>Based in</span><strong>Luton</strong></div></div>
          <h2>Most-booked services in {location.name}</h2>
          <p>These are some of the services customers commonly ask us about in this area. Every job is assessed individually so we can recommend the right work for the property.</p>
          <ul className="service-bullet-links">{featured.map((service) => <li key={service.slug}><Link href={`/electrical-services/${service.slug}`}>{service.title} <ArrowUpRight size={15}/></Link><span>{service.description}</span></li>)}</ul>
          <h2>Postcodes we cover</h2>
          <p>We cover the following postcode areas in and around {location.name}. Contact us with your full postcode to confirm availability for your job.</p>
          <ul className="chips">{location.postcodes.map((postcode) => <li key={postcode}>{postcode}</li>)}</ul>
          <h2>How we work</h2>
          <p>Tell us what needs doing, where the property is and whether the work is urgent or planned. We&apos;ll discuss the job, explain the next step and provide a clear quote before planned work starts.</p>
          <ul><li>Repairs, installations and electrical upgrades for homes.</li><li>Electrical inspection and certification work for landlords.</li><li>Careful fault finding, with the cause explained before work proceeds.</li></ul>
          <h2>Questions about our {location.name} coverage</h2>
          <div className="faq">
            <details><summary>Do you cover all of {location.name}?</summary><div className="ans">We cover the postcode areas listed above and nearby locations where availability allows. Send us your full postcode and job details and we&apos;ll confirm.</div></details>
            <details><summary>How quickly can you get to {location.name}?</summary><div className="ans">We are open 24/7 and offer same-day callouts where availability allows. Call us on {phoneNumber} to discuss an urgent job and get an arrival estimate.</div></details>
            <details><summary>Can landlords book EICR inspections?</summary><div className="ans">Yes. We carry out EICR inspections and can discuss remedial electrical work where the report identifies issues.</div></details>
          </div>
        </article>
        <aside className="aside">
          <QuoteRequestForm town={location.name}/>
          <div className="panel"><h3>Areas near {location.name}</h3><ul>{otherAreas.slice(0,5).map((item)=><li key={item.slug}><Link href={locationHref(item)}>{item.name} <ArrowUpRight size={13}/></Link></li>)}</ul></div>
          <div className="panel"><h3>Why choose PowerPro?</h3><ul><li><ShieldCheck/> Licensed and insured</li><li><MapPin/> Based in Luton</li><li><Phone/> Open 24 hours a day</li></ul></div>
        </aside>
      </div></section>
      <section className="section silver"><div className="wrap areas-grid"><div><p className="kicker">More coverage</p><h2 className="h2">Other areas we cover</h2></div><LocationLinks current={location.name}/></div></section>
    </main>;
  }

  if (slug === "areas") {
    return <main id="main"><section className="page-hero area-index-hero"><div className="wrap"><p className="crumbs"><Link href="/">Home</Link> / Areas</p><h1>Areas we cover</h1><div className="underline"/><p className="pitch">Based in Luton, PowerPro Contractors covers the towns listed below. Choose your area to see local services and the postcodes we cover.</p></div></section><section className="section area-index-section"><div className="wrap"><LocationLinks appearance="index"/><div className="coverage-note"><MapPin/> Based in Luton · Open 24/7 · Same-day callouts where available</div></div></section></main>;
  }

  notFound();
}
