"use client";

import Link from "next/link";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useState } from "react";
import type { Service } from "@/data/services";

type ServicesCarouselProps = {
  services: Service[];
};

export default function ServicesCarousel({
  services,
}: ServicesCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
  });
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  useEffect(() => {
    if (!emblaApi) return;

    const updateControls = () => {
      setCanScrollPrev(emblaApi.canScrollPrev());
      setCanScrollNext(emblaApi.canScrollNext());
    };

    const animationFrame = requestAnimationFrame(updateControls);
    emblaApi.on("select", updateControls);
    emblaApi.on("reInit", updateControls);

    return () => {
      cancelAnimationFrame(animationFrame);
      emblaApi.off("select", updateControls);
      emblaApi.off("reInit", updateControls);
    };
  }, [emblaApi]);

  return (
    <section className="mx-auto w-[95%] max-w-7xl py-24">
      <div className="relative mb-12">
        <div className="text-center">
          <p className="font-russo text-sm uppercase tracking-[0.3em] text-primary">
            What We Do
          </p>
          <h2 className="mt-4 font-russo text-4xl text-foreground sm:text-5xl">
            Services We Provide
          </h2>
        </div>

        <div className="mt-6 flex items-center justify-center gap-3 lg:absolute lg:right-0 lg:top-1/2 lg:mt-0 lg:-translate-y-1/2">
          <button
            type="button"
            onClick={() => emblaApi?.scrollPrev()}
            disabled={!canScrollPrev}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-foreground/20 text-xl text-foreground transition disabled:cursor-not-allowed disabled:opacity-30"
          >
            {"<"}
          </button>
          <button
            type="button"
            onClick={() => emblaApi?.scrollNext()}
            disabled={!canScrollNext}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-foreground/20 text-xl text-foreground transition disabled:cursor-not-allowed disabled:opacity-30"
          >
            {">"}
          </button>
        </div>
      </div>

      <div className="overflow-hidden cursor-grab active:cursor-grabbing" ref={emblaRef}>
        <div className="flex gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="min-w-0 flex-[0_0_100%] md:flex-[0_0_calc((100%-1.5rem)/2)] xl:flex-[0_0_calc((100%-3rem)/3)]"
            >
              <Link
                href={`/electrical-services/${service.slug}`}
                className="block"
                aria-label={service.title}
              >
                <article className="group relative h-[420px] overflow-hidden rounded-sm bg-card select-none">
                  <Image
                    src={service.imageSrc}
                    alt={service.title}
                    fill
                    draggable={false}
                    className="pointer-events-none select-none object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-black/25 transition-colors duration-700 group-hover:bg-black/65" />

                  <div className="absolute bottom-0 left-0 px-6 pb-4 text-white">
                    <div className="translate-y-8 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0">
                      <h3 className="font-russo text-2xl leading-tight">
                        {service.title}
                      </h3>

                      <p className="mt-3 max-w-[28ch] translate-y-4 font-roboto text-sm leading-6 opacity-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </article>
              </Link>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 flex justify-center">
        <Link
          href="/electrical-services"
          className="rounded-xs bg-primary px-8 py-4 font-roboto text-base text-background transition hover:bg-primary/90"
        >
          See All Services
        </Link>
      </div>
    </section>
  );
}
