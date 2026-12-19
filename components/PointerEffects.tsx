"use client";

import { useEffect } from "react";

/**
 * Publishes the cursor position as CSS variables on <html>. The glow, the
 * member card, the photo and the coins read them. Does nothing for touch or
 * when the visitor prefers reduced motion.
 */
export default function PointerEffects() {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const names = ["--cx", "--cy", "--nx", "--ny"];
    let frame = 0;

    const clear = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      names.forEach((name) => root.style.removeProperty(name));
    };

    const onMove = (event: PointerEvent) => {
      if (reduced.matches || event.pointerType !== "mouse" || frame) return;
      const { clientX: x, clientY: y } = event;
      frame = requestAnimationFrame(() => {
        frame = 0;
        root.style.setProperty("--cx", `${x}px`);
        root.style.setProperty("--cy", `${y}px`);
        root.style.setProperty("--nx", (x / window.innerWidth - 0.5).toFixed(3));
        root.style.setProperty("--ny", (y / window.innerHeight - 0.5).toFixed(3));
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    reduced.addEventListener("change", clear);
    return () => {
      window.removeEventListener("pointermove", onMove);
      reduced.removeEventListener("change", clear);
      clear();
    };
  }, []);

  return <div className="cursor-glow" aria-hidden="true" />;
}
