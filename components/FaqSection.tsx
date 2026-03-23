"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { Plus } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";
import type { FaqItem } from "@/data/faqs";

type FaqSectionProps = {
  faqs: FaqItem[];
};

export default function FaqSection({ faqs }: FaqSectionProps) {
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
      className="mx-auto grid w-[95%] max-w-7xl gap-8 py-14 sm:gap-12 sm:py-24 xl:grid-cols-[minmax(320px,0.92fr)_minmax(0,1.08fr)] xl:items-start"
    >
      <div
        ref={imageRef}
        className="h-[250px] overflow-hidden rounded-sm shadow-[0_18px_50px_rgba(0,0,0,0.16)] sm:h-[620px] xl:h-[720px] xl:self-start"
      >
        <Image
          src="/Images/electrician-working-2.jpg"
          alt="Electrician at work"
          width={4000}
          height={2670}
          className="h-full w-full object-cover"
        />
      </div>

      <div ref={contentRef} className="flex flex-col">
        <div className="inline-block bg-primary px-5 py-4">
          <h2 className="font-russo text-2xl text-background sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>

        <p className="mt-4 max-w-[54ch] font-roboto text-sm leading-7 text-foreground/78 sm:mt-6 sm:text-base sm:leading-8">
          Straight answers to common questions about quotes, callouts, service
          areas and electrical work.
        </p>

        <div className="mt-7 overflow-hidden rounded-sm border border-foreground/10 bg-background shadow-[0_10px_30px_rgba(43,49,69,0.05)] sm:mt-10">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className={`${index !== 0 ? "border-t border-foreground/10" : ""} px-6 py-5`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-6 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-russo text-lg leading-tight text-foreground sm:text-2xl">
                    {faq.question}
                  </span>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-foreground/12 text-foreground transition">
                    <Plus
                      className={`h-5 w-5 transition duration-200 ${isOpen ? "rotate-45" : ""}`}
                      strokeWidth={2}
                    />
                  </span>
                </button>

                <div
                  className={`grid overflow-hidden transition-[grid-template-rows,opacity,margin-top] duration-300 ease-out ${
                    isOpen
                      ? "mt-5 grid-rows-[1fr] opacity-100"
                      : "mt-0 grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[60ch] font-roboto text-sm leading-7 text-foreground/72 sm:text-base sm:leading-8">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
