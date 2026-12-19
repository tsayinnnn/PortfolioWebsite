"use client";

import Image from "next/image";
import { useRef } from "react";
import { DESIGNS } from "@/lib/data";
import { CANVA, external } from "@/lib/links";
import { NextIcon, PrevIcon } from "./icons";

export default function BonusWallet() {
  const strip = useRef<HTMLDivElement>(null);

  const move = (direction: 1 | -1) => {
    const el = strip.current;
    const tile = el?.firstElementChild;
    if (!el || !tile) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({
      left: direction * (tile.getBoundingClientRect().width + gap),
      behavior: reduced ? "auto" : "smooth",
    });
  };

  return (
    <div className="rv">
      <div className="bonus">
        <div className="bonus-head">
          <div>
            <span className="bonus-tag">Bonus wallet</span>
            <h3>Graphic design, on the side</h3>
            <p>Brand, print and social pieces from my design portfolio.</p>
          </div>
          <div className="arrows">
            <button type="button" aria-label="Previous designs" onClick={() => move(-1)}>
              <PrevIcon />
            </button>
            <button type="button" aria-label="Next designs" onClick={() => move(1)}>
              <NextIcon />
            </button>
          </div>
        </div>
        <div ref={strip} className="strip" role="region" aria-label="Design pieces" tabIndex={0}>
          {DESIGNS.map((d) => (
            <figure key={d.title} className="tile">
              <Image src={d.image} alt={`${d.title}, ${d.kind} by Charlene Fernandez`} width={900} height={506} />
              <figcaption>
                <strong>{d.title}</strong>
                <span>{d.kind}</span>
              </figcaption>
            </figure>
          ))}
          <a href={CANVA} className="tile tile-more" {...external}>
            <span className="tile-orb" aria-hidden="true" />
            <strong>See the full portfolio</strong>
            <span>Opens in Canva</span>
          </a>
        </div>
      </div>
    </div>
  );
}
