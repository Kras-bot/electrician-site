"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useEffect, useState } from "react";
import type { Testimonial } from "@/data/testimonials";

type TestimonialsCarouselProps = {
  testimonials: Testimonial[];
  googleReviewsUrl?: string;
};

function RatingStars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1 text-[#F4C542]">
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          className={`h-5 w-5 ${index < Math.round(rating) ? "fill-current" : ""}`}
          strokeWidth={1.75}
          aria-hidden="true"
        />
      ))}
      <span className="sr-only">{rating} out of 5 stars</span>
    </div>
  );
}

export default function TestimonialsCarousel({
  testimonials,
  googleReviewsUrl = "#",
}: TestimonialsCarouselProps) {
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

    updateControls();
    emblaApi.on("select", updateControls);
    emblaApi.on("reInit", updateControls);

    return () => {
      emblaApi.off("select", updateControls);
      emblaApi.off("reInit", updateControls);
    };
  }, [emblaApi]);

  return (
    <section className="bg-card py-24 text-background">
      <div className="mx-auto w-[95%] max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="font-russo text-4xl text-background sm:text-5xl">
            Our Testimonials
          </h2>
        </div>

        <div className="relative isolate">
        <button
          type="button"
          onClick={() => emblaApi?.scrollPrev()}
          disabled={!canScrollPrev}
          className="hidden h-14 w-14 items-center justify-center rounded-full bg-background text-card shadow-[0_10px_30px_rgba(0,0,0,0.18)] transition hover:bg-primary hover:text-background disabled:cursor-not-allowed disabled:opacity-30 xl:absolute xl:left-[-2rem] xl:top-1/2 xl:z-40 xl:flex xl:-translate-y-1/2"
          aria-label="Previous testimonial"
        >
            <ChevronLeft className="h-6 w-6" strokeWidth={1.75} />
          </button>

        <button
          type="button"
          onClick={() => emblaApi?.scrollNext()}
          disabled={!canScrollNext}
          className="hidden h-14 w-14 items-center justify-center rounded-full bg-background text-card shadow-[0_10px_30px_rgba(0,0,0,0.18)] transition hover:bg-primary hover:text-background disabled:cursor-not-allowed disabled:opacity-30 xl:absolute xl:right-[-2rem] xl:top-1/2 xl:z-40 xl:flex xl:-translate-y-1/2"
          aria-label="Next testimonial"
        >
            <ChevronRight className="h-6 w-6" strokeWidth={1.75} />
          </button>

          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-8">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="min-w-0 flex-[0_0_100%] md:flex-[0_0_calc((100%-2rem)/2)] xl:flex-[0_0_calc((100%-4rem)/3)]"
                >
                  <article className="flex h-full min-h-[320px] flex-col px-1">
                    <RatingStars rating={testimonial.rating} />

                    <p
                      className="mt-8 line-clamp-6 overflow-hidden font-roboto text-[1.1rem] leading-9 text-background/86"
                      title={testimonial.reviewText}
                    >
                      {testimonial.reviewText}
                    </p>

                    <div className="mt-8">
                      <p className="font-roboto text-xl font-semibold text-background">
                        - {testimonial.authorName}
                      </p>

                      {(testimonial.location || testimonial.serviceLabel) && (
                        <p className="mt-2 font-roboto text-sm text-background/58">
                          {[testimonial.location, testimonial.serviceLabel]
                            .filter(Boolean)
                            .join(" | ")}
                        </p>
                      )}
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-3 xl:hidden">
            <button
              type="button"
              onClick={() => emblaApi?.scrollPrev()}
              disabled={!canScrollPrev}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-background/15 text-background transition disabled:cursor-not-allowed disabled:opacity-30"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={() => emblaApi?.scrollNext()}
              disabled={!canScrollNext}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-background/15 text-background transition disabled:cursor-not-allowed disabled:opacity-30"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href={googleReviewsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-[#FFD21E] px-8 py-4 font-roboto text-lg font-semibold text-foreground transition hover:bg-[#F4C542]"
          >
            <span>See More Reviews On Google</span>
            <span className="text-2xl leading-none">G</span>
          </a>
        </div>
      </div>
    </section>
  );
}
