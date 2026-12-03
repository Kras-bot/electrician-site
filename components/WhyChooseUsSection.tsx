"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { Plus } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";
import type { WhyUsItem } from "@/data/whyUs";

type WhyChooseUsSectionProps = {
  items: WhyUsItem[];
};

export default function WhyChooseUsSection({
  items,
}: WhyChooseUsSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const imageRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const content = contentRef.current;

    if (!section || !image || !content) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      gsap.set([image, content], { y: 0, autoAlpha: 1, clearProps: "all" });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set([image, content], { y: 90, autoAlpha: 0 });

      gsap.to([image, content], {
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
      className="mx-auto grid w-[95%] max-w-7xl gap-8 py-14 sm:gap-12 sm:py-24 xl:grid-cols-[minmax(0,1.08fr)_minmax(320px,0.92fr)] xl:items-start"
    >
      <div ref={contentRef} className="flex flex-col">
        <div className="inline-block bg-primary px-5 py-4">
          <h2 className="font-russo text-2xl text-background sm:text-4xl">
            Why Choose Us
          </h2>
        </div>

        <p className="mt-4 max-w-[52ch] font-roboto text-sm leading-7 text-foreground/78 sm:mt-6 sm:text-base sm:leading-8">
          Fast response, safe work, clear pricing, and a reliable finish for
          homes in Luton and nearby areas.
        </p>

        <div className="mt-7 overflow-hidden rounded-sm border border-foreground/10 bg-background shadow-[0_10px_30px_rgba(43,49,69,0.05)] sm:mt-10">
          {items.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={item.question}
                className={`${index !== 0 ? "border-t border-foreground/10" : ""} px-4 py-3 sm:px-6 sm:py-5`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 text-left sm:gap-6"
                  aria-expanded={isOpen}
                >
                  <span className="font-russo text-base leading-tight text-foreground sm:text-2xl">
                    {item.question}
                  </span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-foreground/12 text-foreground transition sm:h-10 sm:w-10">
                    <Plus
                      className={`h-4 w-4 transition duration-200 sm:h-5 sm:w-5 ${isOpen ? "rotate-45" : ""}`}
                      strokeWidth={2}
                    />
                  </span>
                </button>

                <div
                  className={`grid overflow-hidden transition-[grid-template-rows,opacity,margin-top] duration-300 ease-out ${
                    isOpen
                      ? "mt-3 grid-rows-[1fr] opacity-100 sm:mt-5"
                      : "mt-0 grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[60ch] font-roboto text-[12px] leading-5.5 text-foreground/72 sm:text-base sm:leading-8">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div
        ref={imageRef}
        className="h-[250px] overflow-hidden rounded-sm shadow-[0_18px_50px_rgba(0,0,0,0.16)] sm:h-[620px] xl:h-[720px] xl:self-start"
      >
        <Image
          src="/Images/electrician_at_work_wiring.webp"
          alt="Electrician carrying out electrical work"
          width={4000}
          height={2670}
          className="h-full w-full object-cover"
        />
      </div>
    </section>
  );
}
