"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { googleReviewsUrl } from "@/data/contact";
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
          className={`h-4 w-4 sm:h-5 sm:w-5 ${index < Math.round(rating) ? "fill-current" : ""}`}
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
  googleReviewsUrl: reviewsHref = googleReviewsUrl,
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
    <section className="bg-card py-16 text-background sm:py-24">
      <div className="mx-auto w-[95%] max-w-7xl">
        <div className="mb-8 text-center sm:mb-12">
          <h2 className="font-russo text-3xl text-background sm:text-5xl">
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
                  <article className="flex h-full min-h-[260px] flex-col px-1 sm:min-h-[320px]">
                    <RatingStars rating={testimonial.rating} />

                    <p
                      className="mt-5 line-clamp-6 overflow-hidden font-roboto text-base leading-7 text-background/86 sm:mt-8 sm:text-[1.1rem] sm:leading-9"
                      title={testimonial.reviewText}
                    >
                      {testimonial.reviewText}
                    </p>

                    <div className="mt-6 sm:mt-8">
                      <p className="font-roboto text-lg font-semibold text-background sm:text-xl">
                        - {testimonial.authorName}
                      </p>

                      {(testimonial.location || testimonial.serviceLabel) && (
                        <p className="mt-1.5 font-roboto text-xs text-background/58 sm:mt-2 sm:text-sm">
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

          <div className="mt-6 flex items-center justify-center gap-2.5 sm:mt-8 sm:gap-3 xl:hidden">
            <button
              type="button"
              onClick={() => emblaApi?.scrollPrev()}
              disabled={!canScrollPrev}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-background/15 text-background transition disabled:cursor-not-allowed disabled:opacity-30 sm:h-12 sm:w-12"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={() => emblaApi?.scrollNext()}
              disabled={!canScrollNext}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-background/15 text-background transition disabled:cursor-not-allowed disabled:opacity-30 sm:h-12 sm:w-12"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        <div className="mt-8 flex justify-center sm:mt-12">
          <a
            href={reviewsHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2.5 bg-[#FFD21E] px-6 py-3.5 font-roboto text-base font-semibold text-foreground transition hover:bg-[#F4C542] sm:gap-3 sm:px-8 sm:py-4 sm:text-lg"
          >
            <span>See More Reviews On Google</span>
            <span className="text-xl leading-none sm:text-2xl">G</span>
          </a>
        </div>
      </div>
    </section>
  );
}
