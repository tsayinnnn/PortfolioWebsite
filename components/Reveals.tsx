"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    __revealsReady?: boolean;
  }
}

/** Plays the entrance of .rv and .side elements when they scroll into view. */
export default function Reveals() {
  useEffect(() => {
    const root = document.documentElement;
    window.__revealsReady = true;

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, i) => {
            const el = entry.target as HTMLElement;
            el.style.setProperty("--delay", `${Math.min(i, 6) * 90}ms`);
            el.dataset.in = "";
            observer.unobserve(el);
          });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    const start = () => document.querySelectorAll(".rv, .side").forEach((el) => observer.observe(el));

    // Anything already on screen waits for the vault to open.
    if (root.hasAttribute("data-hold")) window.addEventListener("intro-done", start, { once: true });
    else start();

    return () => {
      window.removeEventListener("intro-done", start);
      observer.disconnect();
    };
  }, []);

  return null;
}
