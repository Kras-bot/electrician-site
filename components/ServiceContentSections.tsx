"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { ServiceSection } from "@/data/services";

type ServiceContentSectionsProps = {
  sections: ServiceSection[];
};

export default function ServiceContentSections({
  sections,
}: ServiceContentSectionsProps) {
  const refs = useRef<Array<HTMLElement | null>>([]);
  const [visibleIndices, setVisibleIndices] = useState<number[]>([]);
  const [openMobileIndex, setOpenMobileIndex] = useState<number | null>(null);

  useEffect(() => {
    const elements = refs.current.filter(Boolean) as HTMLElement[];

    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          const index = Number(entry.target.getAttribute("data-index"));

          setVisibleIndices((current) =>
            current.includes(index) ? current : [...current, index]
          );

          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -8% 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="mt-16">
      <div className="grid gap-4 md:hidden">
        {sections.map((section, index) => {
          const isDark = index % 2 === 1;
          const isOpen = openMobileIndex === index;

          return (
            <section
              key={section.title}
              className={`overflow-hidden rounded-sm border ${
                isDark
                  ? "border-card bg-card text-background"
                  : "border-foreground/10 bg-background text-foreground"
              }`}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenMobileIndex((current) =>
                    current === index ? null : index
                  )
                }
                className="flex w-full items-start justify-between gap-4 px-5 py-5 text-left"
                aria-expanded={isOpen}
              >
                <div className="flex items-start gap-4">
                  <div>
                    <p
                      className={`font-russo text-4xl leading-none ${
                        isDark ? "text-primary" : "text-card/18"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <div
                      className={`mt-3 h-1 w-12 ${
                        isDark ? "bg-primary" : "bg-primary/85"
                      }`}
                    />
                  </div>

                  <div>
                    <h2
                      className={`font-russo text-2xl leading-tight ${
                        isDark ? "text-background" : "text-card"
                      }`}
                    >
                      {section.title}
                    </h2>
                    <p
                      className={`mt-2 font-roboto text-sm leading-6 ${
                        isDark ? "text-background/64" : "text-foreground/62"
                      }`}
                    >
                      Tap to expand
                    </p>
                  </div>
                </div>

                <ChevronDown
                  className={`mt-1 h-5 w-5 shrink-0 transition duration-300 ${
                    isOpen ? "rotate-180" : ""
                  } ${isDark ? "text-primary" : "text-card/55"}`}
                  strokeWidth={2.1}
                />
              </button>

              <div
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="border-t border-current/10 px-5 pb-5 pt-4">
                    <div className="grid gap-4">
                      {section.paragraphs.map((paragraph) => (
                        <p
                          key={paragraph}
                          className={`font-roboto text-sm leading-7 ${
                            isDark ? "text-background/76" : "text-foreground/76"
                          }`}
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <div className="hidden gap-6 md:grid">
        {sections.map((section, index) => {
          const isDark = index % 2 === 1;
          const isVisible = visibleIndices.includes(index);

          return (
            <section
              key={section.title}
              ref={(element) => {
                refs.current[index] = element;
              }}
              data-index={index}
              className={`overflow-hidden rounded-sm border px-6 py-8 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-8 lg:px-10 ${
                isDark
                  ? "border-card bg-card text-background"
                  : "border-foreground/10 bg-background text-foreground"
              } ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-12 opacity-0"
              }`}
              style={{
                transitionDelay: isVisible ? `${index * 120}ms` : "0ms",
              }}
            >
              <div className="grid gap-8 lg:grid-cols-[9rem_1fr]">
                <div className="lg:pt-1">
                  <p
                    className={`font-russo text-5xl leading-none ${
                      isDark ? "text-primary" : "text-card/16"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <div
                    className={`mt-4 h-1 w-16 ${
                      isDark ? "bg-primary" : "bg-primary/85"
                    }`}
                  />
                </div>

                <div>
                  <h2
                    className={`font-russo text-3xl sm:text-4xl ${
                      isDark ? "text-background" : "text-card"
                    }`}
                  >
                    {section.title}
                  </h2>
                  <div className="mt-5 grid gap-4">
                    {section.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph}
                        className={`max-w-[72ch] font-roboto text-sm leading-7 sm:text-base sm:leading-8 ${
                          isDark ? "text-background/76" : "text-foreground/76"
                        }`}
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
