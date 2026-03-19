import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

const phoneNumber = "+44 7888 399064";
const phoneHref = "tel:+447888399064";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/electrical-services", label: "Services" },
  { href: "/about-us", label: "About" },
  { href: "/contact-us", label: "Contact" },
];

function FooterLogo() {
  return (
    <div className="flex items-center gap-3 sm:gap-4">
      <span className="relative block h-11 w-7 shrink-0 sm:h-14 sm:w-9">
        <span className="absolute inset-0 bg-primary [clip-path:polygon(56%_0,100%_0,66%_42%,100%_42%,30%_100%,43%_58%,0_58%)]" />
      </span>

      <div className="leading-none">
        <p className="font-russo text-[1.55rem] tracking-[-0.04em] text-background sm:text-[2rem]">
          POWERPRO
        </p>
        <p className="mt-1 font-roboto text-[0.62rem] font-bold tracking-[0.34em] text-primary sm:text-[0.78rem]">
          CONTRACTORS
        </p>
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="mt-24 bg-card text-background">
      <div className="mx-auto grid w-[95%] max-w-7xl gap-10 py-14 md:grid-cols-[1.35fr_0.7fr_0.95fr] md:gap-12">
        <div className="max-w-[40rem] text-center md:text-left">
          <Link href="/" className="inline-flex justify-center md:inline-block">
            <FooterLogo />
          </Link>

          <p className="mx-auto mt-6 max-w-[42ch] font-roboto text-base leading-7 text-background/72 md:mx-0">
            PowerPro Contractors is a trusted electrician service for Luton,
            delivering reliable domestic electrical work with clear
            communication and tidy workmanship.
          </p>

          <p className="mt-4 font-russo text-lg text-primary">
            Your Property, Our Property
          </p>
        </div>

        <div className="text-center md:text-left">
          <p className="font-russo text-lg text-background">Menu</p>
          <nav className="mt-5 grid gap-3 justify-items-center md:justify-items-start">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-roboto text-base text-background/72 transition hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="text-center md:text-left">
          <p className="font-russo text-lg text-background">Contact</p>

          <a
            href={phoneHref}
            className="mt-5 inline-flex items-center gap-3 font-russo text-2xl text-background transition hover:text-primary"
          >
            <Phone className="h-5 w-5 text-primary" strokeWidth={2.2} />
            <span>{phoneNumber}</span>
          </a>

          <div>
            <Link
              href="/contact-us"
              className="mt-6 inline-flex items-center gap-2 bg-primary px-5 py-3 font-russo text-base text-background transition hover:bg-primary/90"
            >
              <span>Get In Touch</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-background/10">
        <div className="mx-auto flex w-[95%] max-w-7xl flex-col items-center gap-3 py-5 text-center font-roboto text-sm text-background/58 sm:flex-row sm:justify-between sm:text-left">
          <p>Trusted electrician service for Luton.</p>
          <p>© 2026 PowerPro Contractors. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
