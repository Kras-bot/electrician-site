"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import type { Project } from "@/data/projects";

type RecentWorkCarouselProps = {
  projects: Project[];
};

type PointerDrag = {
  pointerId: number;
  startX: number;
  startScrollLeft: number;
  moved: boolean;
};

export default function RecentWorkCarousel({
  projects,
}: RecentWorkCarouselProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const pointerDragRef = useRef<PointerDrag | null>(null);
  const [canScrollBack, setCanScrollBack] = useState(false);
  const [canScrollForward, setCanScrollForward] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const updateScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    setCanScrollBack(track.scrollLeft > 1);
    setCanScrollForward(
      track.scrollLeft + track.clientWidth < track.scrollWidth - 1
    );
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    updateScrollState();
    track.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);

    return () => {
      track.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState]);

  const scrollTrack = (direction: -1 | 1) => {
    const track = trackRef.current;
    const firstCard = track?.querySelector<HTMLElement>(".project-photo");
    if (!track || !firstCard) return;

    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";

    track.scrollBy({
      left: direction * (firstCard.offsetWidth + gap),
      behavior,
    });
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || event.pointerType !== "mouse" || event.button !== 0) return;

    pointerDragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScrollLeft: track.scrollLeft,
      moved: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    const drag = pointerDragRef.current;
    if (!track || !drag || drag.pointerId !== event.pointerId) return;

    const distance = event.clientX - drag.startX;
    if (!drag.moved && Math.abs(distance) < 4) return;

    drag.moved = true;
    setIsDragging(true);
    track.scrollLeft = drag.startScrollLeft - distance;
  };

  const finishPointerDrag = (pointerId: number) => {
    if (pointerDragRef.current?.pointerId !== pointerId) return;

    pointerDragRef.current = null;
    setIsDragging(false);
  };

  return (
    <>
      <div className="head">
        <div>
          <p className="kicker">Recent work</p>
          <h2 className="power" id="recent-work-heading">
            A look at jobs we&apos;ve completed
          </h2>
        </div>
      </div>
      <div className="work-carousel">
        <button
          className="work-carousel-arrow work-carousel-arrow-prev"
          type="button"
          onClick={() => scrollTrack(-1)}
          disabled={!canScrollBack}
          aria-label="Show previous recent work photos"
        >
          <ChevronLeft aria-hidden="true" size={22} />
        </button>
        <div
          className="photos home-project-grid"
          data-dragging={isDragging || undefined}
          ref={trackRef}
          role="region"
          aria-label="Recent electrical work"
          tabIndex={0}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={(event) => finishPointerDrag(event.pointerId)}
          onPointerCancel={(event) => finishPointerDrag(event.pointerId)}
        >
          {projects.map((project) => (
            <figure className="photo-slot project-photo" key={project.id}>
              <Image
                src={project.imageSrc}
                alt={project.alt}
                fill
                draggable={false}
                sizes="(max-width: 640px) 84vw, (max-width: 900px) 48vw, 32vw"
              />
            </figure>
          ))}
        </div>
        <button
          className="work-carousel-arrow work-carousel-arrow-next"
          type="button"
          onClick={() => scrollTrack(1)}
          disabled={!canScrollForward}
          aria-label="Show next recent work photos"
        >
          <ChevronRight aria-hidden="true" size={22} />
        </button>
      </div>
    </>
  );
}
