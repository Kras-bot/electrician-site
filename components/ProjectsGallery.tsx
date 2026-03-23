"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { Project } from "@/data/projects";

type ProjectsGalleryProps = {
  projects: Project[];
};

function chunkProjects(projects: Project[], size: number) {
  const chunks: Project[][] = [];

  for (let index = 0; index < projects.length; index += size) {
    chunks.push(projects.slice(index, index + size));
  }

  return chunks;
}

export default function ProjectsGallery({ projects }: ProjectsGalleryProps) {
  const [itemsPerSlide, setItemsPerSlide] = useState<number | null>(null);
  const slides = useMemo(
    () => (itemsPerSlide ? chunkProjects(projects, itemsPerSlide) : []),
    [projects, itemsPerSlide]
  );
  const sectionRef = useRef<HTMLElement | null>(null);
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "keepSnaps",
    skipSnaps: false,
  });
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");

    const syncItemsPerSlide = () => {
      setItemsPerSlide(mediaQuery.matches ? 8 : 4);
    };

    syncItemsPerSlide();
    mediaQuery.addEventListener("change", syncItemsPerSlide);

    return () => mediaQuery.removeEventListener("change", syncItemsPerSlide);
  }, []);

  useEffect(() => {
    if (!emblaApi) return;

    const updateControls = () => {
      setCanScrollPrev(emblaApi.canScrollPrev());
      setCanScrollNext(emblaApi.canScrollNext());
    };

    emblaApi.reInit();
    updateControls();
    emblaApi.on("select", updateControls);
    emblaApi.on("reInit", updateControls);

    return () => {
      emblaApi.off("select", updateControls);
      emblaApi.off("reInit", updateControls);
    };
  }, [emblaApi, slides.length]);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section || slides.length === 0) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tiles = gsap.utils.toArray<HTMLElement>("[data-project-tile]");

      gsap.set(tiles, { opacity: 0 });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 55%",
          toggleActions: "play none none none",
          once: true,
        },
      });

      tiles.forEach((tile) => {
        timeline.to(tile, {
          opacity: 1,
          duration: 0.2,
          ease: "none",
          clearProps: "opacity",
        });
      });
    }, section);

    return () => ctx.revert();
  }, [slides.length]);

  if (itemsPerSlide === null) {
    return null;
  }

  return (
    <section ref={sectionRef} className="py-16">
      <div className="mx-auto w-[95%] max-w-6xl">
        <div className="mb-10 text-center">
          <h2 className="font-russo text-4xl text-foreground sm:text-5xl">
            OUR PROJECTS
          </h2>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => emblaApi?.scrollPrev()}
            disabled={!canScrollPrev}
            className="hidden h-14 w-14 items-center justify-center rounded-full bg-card text-background shadow-[0_12px_35px_rgba(0,0,0,0.12)] transition hover:bg-primary hover:text-background disabled:cursor-not-allowed disabled:opacity-30 xl:absolute xl:left-[-1.25rem] xl:top-1/2 xl:z-20 xl:flex xl:-translate-y-1/2"
            aria-label="Previous projects"
          >
            <ChevronLeft className="h-6 w-6" strokeWidth={1.9} />
          </button>

          <button
            type="button"
            onClick={() => emblaApi?.scrollNext()}
            disabled={!canScrollNext}
            className="hidden h-14 w-14 items-center justify-center rounded-full bg-card text-background shadow-[0_12px_35px_rgba(0,0,0,0.12)] transition hover:bg-primary hover:text-background disabled:cursor-not-allowed disabled:opacity-30 xl:absolute xl:right-[-1.25rem] xl:top-1/2 xl:z-20 xl:flex xl:-translate-y-1/2"
            aria-label="Next projects"
          >
            <ChevronRight className="h-6 w-6" strokeWidth={1.9} />
          </button>

          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {slides.map((slide, slideIndex) => (
                <div
                  key={slideIndex}
                  className="min-w-0 flex-[0_0_100%] overflow-visible px-3 py-3"
                >
                  <div className="grid grid-cols-2 gap-2 overflow-visible lg:grid-cols-4">
                    {slide.map((project) => (
                      <article
                        key={project.id}
                        data-project-tile
                        className="group relative z-0 aspect-square overflow-visible bg-card transition-[z-index] duration-300 hover:z-20"
                      >
                        <Image
                          src={project.imageSrc}
                          alt={project.alt}
                          fill
                          loading={slideIndex === 0 ? "eager" : "lazy"}
                          priority={slideIndex === 0}
                          sizes="(max-width: 1023px) 47vw, 23vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                      </article>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-3 xl:hidden">
            <button
              type="button"
              onClick={() => emblaApi?.scrollPrev()}
              disabled={!canScrollPrev}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-foreground/18 text-foreground transition disabled:cursor-not-allowed disabled:opacity-30"
              aria-label="Previous projects"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.9} />
            </button>
            <button
              type="button"
              onClick={() => emblaApi?.scrollNext()}
              disabled={!canScrollNext}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-foreground/18 text-foreground transition disabled:cursor-not-allowed disabled:opacity-30"
              aria-label="Next projects"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.9} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
