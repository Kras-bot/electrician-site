import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, Clock3, ShieldCheck, Star, Wrench } from "lucide-react";
import QuoteRequestForm from "@/components/QuoteRequestForm";
import ServiceCardGrid from "@/components/ServiceCardGrid";
import RecentWorkCarousel from "@/components/RecentWorkCarousel";
import LocationLinks from "@/components/LocationLinks";
import StructuredData from "@/components/StructuredData";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { testimonials } from "@/data/testimonials";
import { certifications } from "@/data/certifications";
import { faqs } from "@/data/faqs";
import { phoneHref, phoneNumber, googleReviewsUrl } from "@/data/contact";
import { buildPageMetadata } from "@/lib/seo";
import { buildElectricianSchema, buildFaqSchema, buildWebsiteSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "Electricians in Luton | Open 24/7",
  description: "Local electricians in Luton, open 24/7 with same-day callouts. EICRs, consumer units, EV charger installations, rewires and repairs. Free quotes. Call 07932 498216.",
  path: "/",
  keywords: ["electricians in Luton", "electrician Luton", "emergency electrician Luton", "EICR Luton", "EV charger installation Luton", "electrical repairs Luton", "consumer unit changes Luton"],
});

const benefits = [
  { title: "Same-day callouts", text: "Open 24/7. Most callouts in Luton are reached the same day.", Icon: Clock3 },
  { title: "Safe and insured", text: "Work carried out to BS 7671 wiring regulations, with appropriate testing and certification.", Icon: ShieldCheck },
  { title: "Clear quotes", text: "A clear written price before planned work starts, with no hidden extras.", Icon: CheckCircle2 },
  { title: "Testing and certificates", text: "EICRs, installation certificates and the right paperwork for completed work.", Icon: Star },
  { title: "Homes and landlords", text: "Support for homeowners, landlords, letting agents and HMOs.", Icon: Wrench },
  { title: "Tidy, careful work", text: "Respectful workmanship, clear communication and a tidy finish.", Icon: CheckCircle2 },
];

export default function Home() {
  return <>
    <StructuredData data={[buildWebsiteSchema(), buildElectricianSchema(), buildFaqSchema(faqs)]}/>
    <main id="main">
      <section className="hero">
        <svg className="hero-bolt" viewBox="0 0 62 100" aria-hidden="true"><path d="M57.6 2 4 55 53.6 41 31 40.4ZM19 55.4 52 44 2 95.6 28 55.4Z"/></svg>
        <div className="wrap">
          <div className="hero-copy">
            <p className="trust">Licensed and insured</p>
            <h1><span className="line"><span>Electricians</span></span>{" "}<span className="line"><span>in Luton</span></span></h1>
            <div className="underline"/>
            <p className="pitch">Affordable, trusted and reliable. Experienced professionals who turn up on time, do the job properly and leave your home tidy.</p>
            <div className="stats">
              <div><strong>24/7</strong><span>Open every day</span></div>
              <div><strong>5.0 <span className="star">★</span></strong><span>From 45+ Google reviews</span></div>
              <div><strong>Same day</strong><span>Callouts available</span></div>
            </div>
            <address className="nap"><strong>PowerPro Contractors Ltd</strong><br/><a href={phoneHref}>{phoneNumber}</a><br/><a href="mailto:powerprocontractors@gmail.com">powerprocontractors@gmail.com</a></address>
          </div>
          <QuoteRequestForm town="Luton"/>
        </div>
      </section>

      <section className="accred"><div className="wrap">
        <p>Accredited and registered with</p>
        <ul>{certifications.map((cert) => <li key={cert.name}><Image src={cert.imageSrc} alt={cert.name} width={140} height={58} className="cert-logo"/></li>)}</ul>
      </div></section>

      <section className="section" id="services"><div className="wrap">
        <div className="head"><div><p className="kicker">What we do</p><h2 className="power">Electrical services</h2></div><Link className="textlink" href="/electrical-services">See all services <ArrowUpRight size={16}/></Link></div>
        <ServiceCardGrid services={services}/>
      </div></section>

      <section className="section" aria-labelledby="starting-prices-heading"><div className="wrap">
        <div className="head"><div><p className="kicker">Clear starting prices</p><h2 className="power" id="starting-prices-heading">Popular jobs</h2></div></div>
        <ul className="starting-price-grid">
          {services.filter((service) => service.startingPrice).map((service) => (
            <li className="starting-price-card" key={service.slug}>
              <h3>{service.startingPriceLabel ?? service.title}</h3>
              <p className="starting-price-amount"><span>From</span><strong>{service.startingPrice}</strong></p>
              <Link href={`/electrical-services/${service.slug}`}>Service details <ArrowUpRight size={16}/></Link>
            </li>
          ))}
        </ul>
        <p className="starting-price-note">These are starting prices. The final price depends on the property and work required; we&apos;ll confirm it in your quote before work begins.</p>
      </div></section>

      <section className="section silver" aria-labelledby="recent-work-heading"><div className="wrap">
        <RecentWorkCarousel projects={projects.slice(0, 6)}/>
      </div></section>

      <section className="section dark"><div className="wrap">
        <div className="head"><div><p className="kicker">Why PowerPro</p><h2 className="power">Work done properly, first time</h2></div><p className="lead">A local electrician you can rely on, whether it&apos;s an urgent fault or a full rewire.</p></div>
        <ul className="why">{benefits.map(({title,text,Icon}) => <li key={title}><Icon aria-hidden="true"/><h3>{title}</h3><p>{text}</p></li>)}</ul>
      </div></section>

      <section className="section"><div className="wrap areas-grid">
        <div><p className="kicker">Areas we cover</p><h2 className="h2 power">Luton and 11 towns around it</h2><p className="lead" style={{marginTop:18}}>Choose your town to see the services we do most there and the postcodes we cover.</p></div>
        <LocationLinks/>
      </div></section>

      <section className="section silver"><div className="wrap">
        <div className="head"><div><p className="kicker">Reviews</p><h2 className="power">What customers say</h2></div><a className="gbadge" href={googleReviewsUrl} target="_blank" rel="noreferrer"><strong>5.0 <span className="star">★</span></strong><span>From 45+ Google reviews</span></a></div>
        <ul className="reviews">{testimonials.slice(0,3).map((review) => <li key={review.id}><div className="stars" aria-label="5 out of 5 stars">{Array.from({length:review.rating}).map((_,i)=><Star key={i} fill="currentColor"/>)}</div><blockquote>“{review.reviewText}”</blockquote><cite>{review.authorName}<span>Google review</span></cite></li>)}</ul>
      </div></section>

      <section className="section"><div className="wrap faq-grid">
        <div><p className="kicker">FAQ</p><h2 className="h2 power">Questions people ask us</h2><p style={{marginTop:18,color:"var(--muted)"}}>Something else? Call <a href={phoneHref}>{phoneNumber}</a>.</p></div>
        <div className="faq">{faqs.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><div className="ans">{faq.answer}</div></details>)}</div>
      </div></section>
    </main>
  </>;
}
