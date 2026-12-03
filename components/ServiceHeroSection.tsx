"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import BackToServicesButton from "@/components/BackToServicesButton";
import type { Service } from "@/data/services";

type ServiceHeroSectionProps = Pick<
  Service,
  "title" | "description" | "intro" | "imageSrc"
> & {
  phoneHref: string;
  phoneNumber: string;
};

export default function ServiceHeroSection({
  title,
  description,
  intro,
  imageSrc,
  phoneHref,
  phoneNumber,
}: ServiceHeroSectionProps) {
  const [bannerLoaded, setBannerLoaded] = useState(false);
  const [serviceImageLoaded, setServiceImageLoaded] = useState(false);

  return (
    <section className="relative -mt-20 pt-20">
      <div className="absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 overflow-hidden">
        <Image
          src="/Images/electrician_at_work_wiring.webp"
          alt=""
          fill
          onLoad={() => setBannerLoaded(true)}
          className="object-cover transition-opacity duration-700 ease-out"
          style={{ opacity: bannerLoaded ? 0.1 : 0 }}
        />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-linear-to-b from-transparent to-background" />

      <div className="relative mx-auto w-[92%] max-w-6xl">
        <BackToServicesButton />

        <div className="relative mt-8">
          <section className="service-hero-card-pop relative overflow-hidden rounded-sm bg-card text-background">
            <div className="absolute left-0 top-0 h-full w-2 bg-primary" />
            <div className="relative grid lg:grid-cols-[1.02fr_0.98fr]">
              <div className="relative z-10 px-6 py-10 sm:px-8 lg:px-10 lg:py-12">
                <p className="font-russo text-sm uppercase tracking-[0.3em] text-primary">
                  Serving Luton and nearby areas
                </p>
                <h1 className="mt-4 max-w-[12ch] font-russo text-4xl leading-none text-background sm:text-5xl">
                  {title} in Luton
                </h1>
                <p className="mt-6 max-w-[62ch] font-roboto text-sm leading-7 text-background/82 sm:text-base sm:leading-8">
                  {description}
                </p>
                <p className="mt-5 max-w-[62ch] font-roboto text-sm leading-7 text-background/72 sm:text-base sm:leading-8">
                  {intro}
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href="/request-a-quote"
                    className="inline-flex items-center gap-3 rounded-sm bg-primary px-6 py-4 font-russo text-base text-background transition hover:bg-primary/90"
                  >
                    <span>Get a Free Quote</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={2.1} />
                  </Link>
                  <a
                    href={phoneHref}
                    className="inline-flex items-center gap-3 rounded-sm border border-background/14 px-6 py-4 font-roboto text-base font-medium text-background transition hover:border-primary/40 hover:text-primary"
                  >
                    <Phone className="h-4 w-4" strokeWidth={2.1} />
                    <span>{phoneNumber}</span>
                  </a>
                </div>
              </div>

              <div className="relative min-h-[340px] lg:min-h-full">
                <Image
                  src={imageSrc}
                  alt={title}
                  fill
                  onLoad={() => setServiceImageLoaded(true)}
                  className="object-cover transition-opacity duration-700 ease-out"
                  style={{ opacity: serviceImageLoaded ? 0.2 : 0 }}
                />
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
