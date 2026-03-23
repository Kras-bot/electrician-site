"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Certification } from "@/data/certifications";

type CertificationsBannerProps = {
  certifications: Certification[];
};

export default function CertificationsBanner({
  certifications,
}: CertificationsBannerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const [sequenceWidth, setSequenceWidth] = useState(0);
  const [copyCount, setCopyCount] = useState(3);

  useEffect(() => {
    const updateMetrics = () => {
      if (!containerRef.current || !measureRef.current) return;

      const nextSequenceWidth = Math.ceil(
        measureRef.current.getBoundingClientRect().width,
      );
      const nextContainerWidth = Math.ceil(
        containerRef.current.getBoundingClientRect().width,
      );

      if (!nextSequenceWidth || !nextContainerWidth) return;

      setSequenceWidth(nextSequenceWidth);
      setCopyCount(Math.max(3, Math.ceil(nextContainerWidth / nextSequenceWidth) + 2));
    };

    updateMetrics();

    const resizeObserver = new ResizeObserver(updateMetrics);

    if (containerRef.current) resizeObserver.observe(containerRef.current);
    if (measureRef.current) resizeObserver.observe(measureRef.current);

    return () => resizeObserver.disconnect();
  }, [certifications]);

  const marqueeStyle = {
    ["--certifications-shift" as string]: sequenceWidth
      ? `-${sequenceWidth}px`
      : "-50%",
    ["--certifications-duration" as string]: `${Math.max(18, sequenceWidth / 42 || 24)}s`,
  } as CSSProperties;

  return (
    <section className="overflow-hidden border-y border-foreground/10 bg-background py-8">
      <div ref={containerRef} className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-linear-to-r from-background to-transparent sm:w-16" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-linear-to-l from-background to-transparent sm:w-16" />

        <div
          ref={measureRef}
          className="invisible absolute left-0 top-0 flex shrink-0 gap-8 px-4 sm:gap-16 sm:px-6"
          aria-hidden="true"
        >
          {certifications.map((certification) => (
            <div
              key={`measure-${certification.name}`}
              className="flex h-12 w-[118px] shrink-0 items-center justify-center sm:h-20 sm:w-[190px]"
            >
              <Image
                src={certification.imageSrc}
                alt=""
                width={190}
                height={80}
                className="h-full w-auto object-contain"
              />
            </div>
          ))}
        </div>

        <div
          className="flex w-max animate-certifications-marquee [transform:translate3d(0,0,0)] will-change-transform motion-reduce:animate-none"
          style={marqueeStyle}
        >
          {Array.from({ length: copyCount }).map((_, group) => (
            <div key={group} className="flex shrink-0 gap-8 px-4 sm:gap-16 sm:px-6">
              {certifications.map((certification) => (
                <div
                  key={`${group}-${certification.name}`}
                  className="flex h-12 w-[118px] shrink-0 items-center justify-center sm:h-20 sm:w-[190px]"
                >
                  <Image
                    src={certification.imageSrc}
                    alt={certification.name}
                    width={190}
                    height={80}
                    className="h-full w-auto object-contain select-none"
                    draggable={false}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
