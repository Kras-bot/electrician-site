"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function PageMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("js");
    root.classList.remove("loaded");

    const wire = document.querySelector<HTMLElement>(".wire");
    let wireFrame = 0;
    const updateWire = () => {
      if (!wire || wireFrame) return;
      wireFrame = window.requestAnimationFrame(() => {
        wireFrame = 0;
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollableHeight > 0
          ? Math.min(Math.max(window.scrollY / scrollableHeight, 0), 1)
          : 0;
        wire.style.setProperty("--wire-progress", `${progress * 100}%`);
      });
    };

    window.addEventListener("scroll", updateWire, { passive: true });
    window.addEventListener("resize", updateWire);
    updateWire();

    const animatedElements = document.querySelectorAll<HTMLElement>(".power, .rise");
    let observer: IntersectionObserver | undefined;

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("on");
            currentObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15 });

      animatedElements.forEach((element) => observer?.observe(element));
    } else {
      animatedElements.forEach((element) => element.classList.add("on"));
    }

    const firstFrame = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => root.classList.add("loaded"));
    });

    return () => {
      window.cancelAnimationFrame(firstFrame);
      window.cancelAnimationFrame(wireFrame);
      window.removeEventListener("scroll", updateWire);
      window.removeEventListener("resize", updateWire);
      observer?.disconnect();
    };
  }, [pathname]);

  return null;
}
