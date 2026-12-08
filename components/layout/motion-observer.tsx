"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function MotionObserver() {
  const pathname = usePathname();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    const page = document.querySelector<HTMLElement>(".route-enter");
    if (page && root.dataset.lastRoute && root.dataset.lastRoute !== pathname) {
      page.dataset.routeIn = "";
      page.addEventListener(
        "animationend",
        () => {
          delete page.dataset.routeIn;
        },
        { once: true },
      );
    }
    root.dataset.lastRoute = pathname;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.revealed = "";
            observer.unobserve(entry.target);
          }
      },
      { threshold: 0.22 },
    );
    document
      .querySelectorAll(".section-body > .heading")
      .forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, [pathname]);
  return null;
}
