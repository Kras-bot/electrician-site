"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { Check } from "lucide-react";
import { useLayoutEffect, useRef } from "react";

type ServiceAreasSectionProps = {
  areas: string[];
};

export default function ServiceAreasSection({
  areas,
}: ServiceAreasSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const image = imageRef.current;

    if (!section || !content || !image) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.set([content, image], { y: 90, autoAlpha: 0 });

      gsap.to([content, image], {
        y: 0,
        autoAlpha: 1,
        duration: 0.9,
        ease: "power4.out",
        stagger: 0.08,
        clearProps: "transform,opacity,visibility",
        scrollTrigger: {
          trigger: section,
          start: "top 82%",
          toggleActions: "play none none reverse",
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="mx-auto grid w-[95%] max-w-7xl gap-8 py-14 sm:gap-10 sm:py-24 xl:grid-cols-[1.05fr_0.95fr] xl:items-center"
    >
      <div ref={contentRef}>
        <div className="flex justify-center sm:block">
          <div className="inline-block bg-primary px-5 py-4">
            <h2 className="font-russo text-3xl text-background sm:text-4xl">
              Areas We Cover
            </h2>
          </div>
        </div>

        <p className="mt-4 max-w-[58ch] font-roboto text-base leading-8 text-foreground/78 sm:mt-6">
          Trusted domestic electrical work across Luton and the surrounding
          areas, with clear communication, tidy workmanship and dependable
          service.
        </p>

        <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-3 sm:mt-10 sm:gap-x-6 sm:gap-y-4">
          {areas.map((area) => (
            <div key={area} className="flex items-start gap-2 sm:gap-3">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary sm:mt-1 sm:h-6 sm:w-6">
                <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={2.8} />
              </span>
              <p className="font-roboto text-[13px] text-foreground sm:text-[15px] lg:text-base">
                {area}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div
        ref={imageRef}
        className="overflow-hidden rounded-sm shadow-[0_18px_50px_rgba(0,0,0,0.16)]"
      >
        <Image
          src="/Images/outdoor_garden_lights.webp"
          alt="Outdoor lighting at a residential property"
          width={4000}
          height={2670}
          className="h-[220px] w-full object-cover sm:h-[460px] xl:h-[560px]"
        />
      </div>
    </section>
  );
}
