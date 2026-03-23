"use client";

import gsap from "gsap";
import { useLayoutEffect, useRef } from "react";

const adjectives = [
  "Trusted",
  "Reliable",
  "Affordable",
  "Qualified",
  "Responsive",
];

const widestWord = adjectives.reduce((longest, current) =>
  current.length > longest.length ? current : longest
);

export default function HeroHeadline() {
  const currentRef = useRef<HTMLSpanElement | null>(null);
  const nextRef = useRef<HTMLSpanElement | null>(null);
  const listRef = useRef<HTMLSpanElement | null>(null);
  const indexRef = useRef(0);

  useLayoutEffect(() => {
    const list = listRef.current;
    const current = currentRef.current;
    const next = nextRef.current;

    if (!list || !current || !next) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    current.textContent = adjectives[0];
    next.textContent = adjectives[1];

    gsap.set(current, { yPercent: 0 });
    gsap.set(next, { yPercent: 0 });

    if (prefersReducedMotion) {
      return;
    }

    let delayCall: gsap.core.Tween | null = null;
    let stepTimeline: gsap.core.Timeline | null = null;

    const animateNext = () => {
      const nextIndex = (indexRef.current + 1) % adjectives.length;
      next.textContent = adjectives[nextIndex];

      stepTimeline = gsap.timeline({
        onComplete: () => {
          current.textContent = adjectives[nextIndex];
          gsap.set(current, { yPercent: 0 });
          gsap.set(next, { yPercent: 0 });
          indexRef.current = nextIndex;
          delayCall = gsap.delayedCall(1.35, animateNext);
        },
      });

      stepTimeline
        .to(
          current,
          {
            yPercent: -100,
            duration: 0.65,
            ease: "power3.inOut",
          },
          0
        )
        .to(
          next,
          {
            yPercent: -100,
            duration: 0.65,
            ease: "power3.inOut",
          },
          0
        );
    };

    delayCall = gsap.delayedCall(1.35, animateNext);

    return () => {
      delayCall?.kill();
      stepTimeline?.kill();
      gsap.killTweensOf([current, next]);
    };
  }, []);

  return (
    <h1 className="flex flex-col font-russo text-primary text-[clamp(20px,10vw,5rem)] leading-none">
      <div className="flex items-baseline gap-[0.16em]">
        <span className="text-card">Luton</span>
        <span className="relative inline-block h-[1em] min-w-[10.8ch] pr-[0.08em] align-baseline">
          <span className="invisible block leading-none">{widestWord}</span>
          <span
            ref={listRef}
            className="absolute inset-0 overflow-hidden"
          >
            <span
              ref={currentRef}
              className="absolute left-0 top-0 block whitespace-nowrap leading-none will-change-transform"
            >
              Trusted
            </span>
            <span
              ref={nextRef}
              className="absolute left-0 top-full block whitespace-nowrap leading-none will-change-transform"
            >
              Reliable
            </span>
          </span>
        </span>
      </div>
      <div>Electricians</div>
    </h1>
  );
}
