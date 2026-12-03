"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Facebook, Instagram, Phone } from "lucide-react";
import {
  facebookUrl,
  instagramUrl,
  phoneHref,
  phoneNumber,
} from "@/data/contact";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <ul><li className="live">Open 24/7</li><li>Same-day callouts</li><li>Licensed and insured</li></ul>
          <div className="contact"><a href={phoneHref}>Call {phoneNumber}</a><a href="mailto:powerprocontractors@gmail.com">powerprocontractors@gmail.com</a></div>
          <nav className="topbar-social" aria-label="Follow PowerPro Contractors">
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="PowerPro Contractors on Instagram"><Instagram aria-hidden="true"/></a>
            <a href={facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="PowerPro Contractors on Facebook"><Facebook aria-hidden="true"/></a>
          </nav>
        </div>
      </div>
      <header className={`site-header ${open ? "menu-open" : ""}`}>
        <div className="wrap">
          <Link href="/" className="brand" aria-label="PowerPro Contractors home">
            <svg className="bolt" viewBox="0 0 62 100" aria-hidden="true"><path className="up" fill="#E1251B" d="M57.6 2 4 55 53.6 41 31 40.4Z"/><path className="down" fill="#1C1D1F" d="M19 55.4 52 44 2 95.6 28 55.4Z"/></svg>
            <span className="word"><b>POWER PRO</b><small>CONTRACTORS</small></span>
          </Link>
          <nav id="nav" className={`nav ${open ? "is-open" : ""}`} aria-label="Main navigation">
            <ul>
              <li><Link href="/" onClick={() => setOpen(false)} aria-current={pathname === "/" ? "page" : undefined}>Home</Link></li>
              <li><Link href="/electrical-services" onClick={() => setOpen(false)} aria-current={pathname.startsWith("/electrical-services") ? "page" : undefined}>Services</Link></li>
              <li><Link href="/areas" onClick={() => setOpen(false)} aria-current={pathname === "/areas" || pathname.startsWith("/electrician-") ? "page" : undefined}>Areas</Link></li>
              <li><Link href="/about-us" onClick={() => setOpen(false)} aria-current={pathname === "/about-us" ? "page" : undefined}>About</Link></li>
              <li><Link href="/contact-us" onClick={() => setOpen(false)} aria-current={pathname === "/contact-us" ? "page" : undefined}>Contact</Link></li>
            </ul>
            <a className="btn btn-dark" href={phoneHref} onClick={() => setOpen(false)}><Phone aria-hidden="true"/> Call {phoneNumber}</a>
          </nav>
          <button className="menu-toggle" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
            <span aria-hidden="true"/><span aria-hidden="true"/><span aria-hidden="true"/>
          </button>
          <div className="scrollbar" />
        </div>
      </header>
    </>
  );
}
