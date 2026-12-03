import Link from "next/link";
import { Facebook, Instagram, Phone } from "lucide-react";
import {
  facebookUrl,
  instagramUrl,
  companyNumber,
  registeredOfficeAddress,
  phoneHref,
  phoneNumber,
} from "@/data/contact";
import { services } from "@/data/services";
import { locationPages, locationHref } from "@/data/locationPages";

export default function Footer() {
  return (
    <>
      <section className="callbar"><div className="wrap"><h2><svg className="callbar-bolt" viewBox="0 0 62 100" aria-hidden="true"><path fill="currentColor" d="M57.6 2 4 55 53.6 41 31 40.4Z"/><path fill="currentColor" d="M19 55.4 52 44 2 95.6 28 55.4Z"/></svg>Need an electrician today?</h2><a className="btn" href={phoneHref}><Phone aria-hidden="true"/> Call {phoneNumber}</a></div></section>
      <footer className="site-footer"><div className="wrap">
        <div className="fgrid">
          <div>
            <Link className="brand flogo" href="/" aria-label="PowerPro Contractors home"><svg className="bolt" viewBox="0 0 62 100" aria-hidden="true"><path fill="#E1251B" d="M57.6 2 4 55 53.6 41 31 40.4Z"/><path fill="#C0C8CF" d="M19 55.4 52 44 2 95.6 28 55.4Z"/></svg><span className="word"><b>POWER PRO</b><small>CONTRACTORS</small></span></Link>
            <p className="tag">Your property, our priority.</p>
            <address>PowerPro Contractors Ltd<br/>Company number: {companyNumber}<br/>Registered office: {registeredOfficeAddress}<br/><a href={phoneHref}>{phoneNumber}</a><br/><a href="mailto:powerprocontractors@gmail.com">powerprocontractors@gmail.com</a><br/>Open 24 hours, 7 days a week</address>
            <div className="footer-socials" aria-label="Follow PowerPro Contractors">
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="PowerPro Contractors on Instagram"><Instagram aria-hidden="true"/> Instagram</a>
              <a href={facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="PowerPro Contractors on Facebook"><Facebook aria-hidden="true"/> Facebook</a>
            </div>
          </div>
          <div><h3>Services</h3><ul>{services.map(s => <li key={s.slug}><Link href={`/electrical-services/${s.slug}`}>{s.title}</Link></li>)}</ul></div>
          <div><h3>Areas</h3><ul>{locationPages.map(l => <li key={l.slug}><Link href={locationHref(l)}>{l.name}</Link></li>)}</ul></div>
          <div><h3>Company</h3><ul><li><Link href="/about-us">About us</Link></li><li><Link href="/contact-us">Contact</Link></li><li><Link href="/electrical-services">All services</Link></li><li><Link href="/areas">Areas we cover</Link></li><li><Link href="/request-a-quote">Request a quote</Link></li></ul></div>
        </div>
        <div className="legal"><span>© {new Date().getFullYear()} PowerPro Contractors. All rights reserved.</span><span>Electricians in Luton and surrounding areas.</span></div>
      </div></footer>
    </>
  );
}
