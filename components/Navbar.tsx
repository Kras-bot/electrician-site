"use client";

import * as NavigationMenu from "@radix-ui/react-navigation-menu";
import { services } from "@/data/services";
import Link from "next/link";
import { ArrowRight, ChevronDown, Menu, MessageSquare, Phone, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About" },
  { href: "/contact-us", label: "Contact" },
];

const phoneNumber = "+44 7888 399064";
const phoneHref = "tel:+447888399064";

function BrandLogo() {
  return (
    <div className="flex items-center gap-3 sm:gap-4">
      <span className="relative block h-11 w-7 shrink-0 sm:h-14 sm:w-9">
        <span className="absolute inset-0 bg-primary [clip-path:polygon(56%_0,100%_0,66%_42%,100%_42%,30%_100%,43%_58%,0_58%)]" />
      </span>

      <div className="leading-none">
        <p className="font-russo text-[1.55rem] tracking-[-0.04em] text-background sm:text-[2rem]">
          POWERPRO
        </p>
        {/* <p className="-mt-1 font-russo text-[1.55rem] tracking-[-0.04em] text-background sm:text-[2rem]">
          PRO
        </p> */}
        <p className="mt-1 font-roboto text-[0.62rem] font-bold tracking-[0.34em] text-primary sm:text-[0.78rem]">
          CONTRACTORS
        </p>
      </div>
    </div>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  return (
    <header className="relative z-50">
      <div className="hidden border-b border-foreground/10 bg-background lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 xl:px-8">
          <div className="flex items-center gap-8">
            <a href={phoneHref} className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Phone className="h-5 w-5" strokeWidth={2.2} />
              </span>
              <span className="leading-tight">
                <span className="block font-roboto text-xs font-medium uppercase tracking-[0.16em] text-foreground/55">
                  Give us a call
                </span>
                <span className="block font-russo text-2xl text-card">
                  {phoneNumber}
                </span>
              </span>
            </a>

            <Link href="/contact-us" className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                <MessageSquare className="h-5 w-5" strokeWidth={2.1} />
              </span>
              <span className="leading-tight">
                <span className="block font-roboto text-xs font-medium uppercase tracking-[0.16em] text-foreground/55">
                  Need a quote?
                </span>
                <span className="block font-russo text-xl text-card">
                  Contact Us
                </span>
              </span>
            </Link>
          </div>

          <a
            href={phoneHref}
            className="inline-flex items-center gap-3 bg-primary px-6 py-4 font-russo text-lg text-background transition hover:bg-primary/90"
          >
            <span>Call Us Now</span>
            <ArrowRight className="h-5 w-5" strokeWidth={2.2} />
          </a>
        </div>
      </div>

      <div className="bg-primary text-background lg:hidden">
        <div className="mx-auto flex max-w-7xl justify-center px-4 py-2">
          <a
            href={phoneHref}
            className="inline-flex items-center gap-2 font-roboto text-sm font-medium"
          >
            <Phone className="h-4 w-4" strokeWidth={2} />
            <span>Call us at: {phoneNumber}</span>
          </a>
        </div>
      </div>

      <div className="bg-card text-background shadow-[0_10px_30px_rgba(0,0,0,0.18)]">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-24 lg:px-8">
          <Link href="/" className="shrink-0" onClick={() => setIsOpen(false)}>
            <BrandLogo />
          </Link>

          <div className="hidden items-center gap-8 lg:flex">
            <Link
              href="/"
              className="font-roboto text-sm font-light uppercase tracking-[0.14em] text-background transition hover:text-primary"
            >
              Home
            </Link>

            <NavigationMenu.Root className="relative">
              <NavigationMenu.List className="flex list-none items-center">
                <NavigationMenu.Item className="relative">
                  <NavigationMenu.Trigger className="group inline-flex items-center gap-1 font-roboto text-sm font-light uppercase tracking-[0.14em] text-background outline-none transition hover:text-primary">
                    <span>Services</span>
                    <ChevronDown className="h-4 w-4 transition duration-200 group-data-[state=open]:rotate-180" />
                  </NavigationMenu.Trigger>

                  <NavigationMenu.Content className="absolute left-1/2 top-full z-50 mt-6 w-[44rem] -translate-x-1/2">
                    <div className="rounded-sm border border-foreground/10 bg-background p-6 text-foreground shadow-[0_18px_50px_rgba(0,0,0,0.18)]">
                      <div className="mb-5 flex items-center justify-between gap-6 px-4">
                        <div>
                          <p className="font-roboto text-xs font-medium uppercase tracking-[0.2em] text-primary">
                            Services
                          </p>
                          <p className="mt-2 font-russo text-2xl text-card">
                            What We Offer
                          </p>
                        </div>

                        <Link
                          href="/electrical-services"
                          className="inline-flex items-center gap-2 font-roboto text-sm font-medium text-primary transition hover:text-card"
                        >
                          <span>See All Services</span>
                          <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                        </Link>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        {services.map((service) => (
                          <NavigationMenu.Link key={service.slug} asChild>
                            <Link
                              href={`/electrical-services/${service.slug}`}
                              className="rounded-sm px-4 py-3 font-roboto text-sm text-card transition hover:bg-primary/8 hover:text-primary"
                            >
                              {service.title}
                            </Link>
                          </NavigationMenu.Link>
                        ))}
                      </div>
                    </div>
                  </NavigationMenu.Content>
                </NavigationMenu.Item>
              </NavigationMenu.List>
            </NavigationMenu.Root>

            {navLinks.slice(1).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-roboto text-sm font-light uppercase tracking-[0.14em] text-background transition hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className="flex h-12 w-12 items-center justify-center rounded-sm border border-background/15 text-primary transition hover:bg-background/5 lg:hidden"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? (
              <X className="h-7 w-7" strokeWidth={2.25} />
            ) : (
              <Menu className="h-7 w-7" strokeWidth={2.25} />
            )}
          </button>
        </div>

        {isOpen && (
          <div className="border-t border-background/10 lg:hidden">
            <nav className="mx-auto flex max-w-7xl flex-col px-4 py-4 sm:px-6">
              <div className="mb-4 grid gap-3 rounded-sm border border-background/10 p-4">
                <a
                  href={phoneHref}
                  className="inline-flex items-center gap-2 font-roboto text-sm font-medium text-background"
                >
                  <Phone className="h-4 w-4 text-primary" strokeWidth={2} />
                  <span>{phoneNumber}</span>
                </a>
                <Link
                  href="/contact-us"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex items-center gap-2 font-roboto text-sm font-medium text-background"
                >
                  <MessageSquare className="h-4 w-4 text-primary" strokeWidth={2} />
                  <span>Contact Us</span>
                </Link>
              </div>

              <Link
                href="/"
                onClick={() => setIsOpen(false)}
                className="border-b border-background/10 py-4 font-roboto text-sm font-medium uppercase tracking-[0.14em] text-background"
              >
                Home
              </Link>

              <button
                type="button"
                onClick={() => setIsServicesOpen((open) => !open)}
                className="flex items-center justify-between border-b border-background/10 py-4 font-roboto text-sm font-medium uppercase tracking-[0.14em] text-background"
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-4 w-4 transition duration-200 ${isServicesOpen ? "rotate-180" : ""}`}
                />
              </button>

              {isServicesOpen && (
                <div className="border-b border-background/10 pb-4">
                  <Link
                    href="/electrical-services"
                    onClick={() => {
                      setIsOpen(false);
                      setIsServicesOpen(false);
                    }}
                    className="block px-4 py-3 font-roboto text-sm font-medium text-primary"
                  >
                    See All Services
                  </Link>

                  {services.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/electrical-services/${service.slug}`}
                      onClick={() => {
                        setIsOpen(false);
                        setIsServicesOpen(false);
                      }}
                      className="block px-4 py-3 font-roboto text-sm text-background/85"
                    >
                      {service.title}
                    </Link>
                  ))}
                </div>
              )}

              {navLinks.slice(1).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="border-b border-background/10 py-4 font-roboto text-sm font-medium uppercase tracking-[0.14em] text-background last:border-b-0"
                >
                  {link.label}
                </Link>
              ))}

              <a
                href={phoneHref}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-sm bg-primary px-5 py-3 font-roboto text-sm font-medium uppercase tracking-[0.12em] text-background"
              >
                <span>Call Now</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
