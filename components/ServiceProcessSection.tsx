"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef } from "react";

type ProcessStep = {
  step: string;
  title: string;
  description: string;
};

type ServiceProcessSectionProps = {
  steps: ProcessStep[];
};

export default function ServiceProcessSection({
  steps,
}: ServiceProcessSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);
  const articleRefs = useRef<Array<HTMLElement | null>>([]);
  const circleRefs = useRef<Array<HTMLDivElement | null>>([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const line = lineRef.current;
    const articles = articleRefs.current.filter(Boolean) as HTMLElement[];
    const circles = circleRefs.current.filter(Boolean) as HTMLDivElement[];

    if (!section || articles.length === 0 || circles.length === 0) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const hoverCleanups: Array<() => void> = [];

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(articles, {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          clearProps: "all",
        });
        gsap.set(circles, {
          scale: 1,
          backgroundColor: "#c42424",
          clearProps: "all",
        });

        if (line) {
          gsap.set(line, { autoAlpha: 1, clearProps: "all" });
        }

        return;
      }

      gsap.set(articles, { autoAlpha: 0, y: 40, scale: 0.95 });
      gsap.set(circles, { scale: 0.75, backgroundColor: "#c42424" });

      if (line) {
        gsap.set(line, { autoAlpha: 0 });
      }

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 82%",
          toggleActions: "play none none reverse",
        },
      });

      if (line) {
        timeline.to(
          line,
          {
            autoAlpha: 1,
            duration: 0.45,
            ease: "power2.out",
            clearProps: "opacity,visibility",
          },
          0
        );
      }

      articles.forEach((article, index) => {
        const circle = circleRefs.current[index];

        timeline.to(
          article,
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.65,
            ease: "power4.out",
            clearProps: "transform,opacity,visibility",
          },
          index * 0.14
        );

        if (circle) {
          timeline.to(
            circle,
            {
              scale: 1,
              duration: 0.46,
              ease: "back.out(1.7)",
              clearProps: "transform",
            },
            index * 0.14 + 0.06
          );
        }

        if (!circle) {
          return;
        }

        const handleEnter = () => {
          gsap.to(circle, {
            scale: 1.12,
            backgroundColor: "#ff1f1f",
            duration: 0.28,
            ease: "power2.out",
            overwrite: "auto",
          });
        };

        const handleLeave = () => {
          gsap.to(circle, {
            scale: 1,
            backgroundColor: "#c42424",
            duration: 0.32,
            ease: "power2.out",
            overwrite: "auto",
          });
        };

        article.addEventListener("mouseenter", handleEnter);
        article.addEventListener("mouseleave", handleLeave);
        article.addEventListener("focusin", handleEnter);
        article.addEventListener("focusout", handleLeave);

        hoverCleanups.push(() => {
          article.removeEventListener("mouseenter", handleEnter);
          article.removeEventListener("mouseleave", handleLeave);
          article.removeEventListener("focusin", handleEnter);
          article.removeEventListener("focusout", handleLeave);
        });
      });
    }, section);

    return () => {
      hoverCleanups.forEach((cleanup) => cleanup());
      ctx.revert();
    };
  }, [steps.length]);

  return (
    <section
      ref={sectionRef}
      className="mt-16 overflow-hidden rounded-sm border border-foreground/10 bg-[linear-gradient(180deg,#fff_0%,#f6f1ea_100%)] px-6 py-10 sm:px-8 lg:px-10"
    >
      <div className="text-center">
        <p className="font-russo text-sm uppercase tracking-[0.3em] text-primary">
          Our Process
        </p>
        <h2 className="mt-3 font-russo text-4xl text-card sm:text-5xl">
          Our Trusted Process
        </h2>
        <p className="mx-auto mt-4 max-w-[42rem] font-roboto text-sm leading-7 text-foreground/70 sm:text-base sm:leading-8">
          A simple route from first contact to completed work, designed to keep
          the job clear and easy to follow.
        </p>
      </div>

      <div className="relative mt-14">
        <div
          ref={lineRef}
          className="pointer-events-none absolute left-[11%] right-[11%] top-7 hidden border-t border-dashed border-foreground/20 xl:block"
        />

        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, index) => (
            <article
              key={step.step}
              ref={(element) => {
                articleRefs.current[index] = element;
              }}
              className="group relative text-center md:px-3"
            >
              <div
                ref={(element) => {
                  circleRefs.current[index] = element;
                }}
                className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary font-russo text-lg text-background"
              >
                {step.step}
              </div>

              <h3 className="mx-auto mt-6 max-w-[13rem] font-russo text-2xl leading-tight text-card">
                {step.title}
              </h3>
              <p className="mx-auto mt-3 max-w-[16rem] font-roboto text-sm leading-6 text-foreground/72 sm:text-base sm:leading-7">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
