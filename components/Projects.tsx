"use client";

import Image from "next/image";
import { useState } from "react";
import { PROJECTS, type WalletId } from "@/lib/data";
import { external } from "@/lib/links";

const FILTERS: { id: "all" | WalletId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "dev", label: "Dev wallet" },
  { id: "va", label: "VA wallet" },
];

const TAGS: Record<WalletId, string> = { dev: "Dev", va: "VA" };

export default function Projects() {
  const [filter, setFilter] = useState<"all" | WalletId>("all");
  const [picks, setPicks] = useState(0); // remounts the cards so each pick deals them in again
  const shown = PROJECTS.filter((p) => filter === "all" || p.wallets.includes(filter));

  const pick = (id: "all" | WalletId) => {
    if (id === filter) return;
    setFilter(id);
    setPicks((n) => n + 1);
  };

  return (
    <>
      <div className="section-head rv">
        <div>
          <h2 className="h2">Recent transactions</h2>
          <p className="lead">Projects I&apos;ve shipped, filtered by account. Scroll on for the bonus wallet.</p>
        </div>
        <div role="group" aria-label="Filter projects" className="filters">
          {FILTERS.map((f) => (
            <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => pick(f.id)}>
              {f.label}
            </button>
          ))}
        </div>
        <p role="status" className="sr-only">
          {shown.length} projects shown
        </p>
      </div>
      <div className="projects">
        {shown.map((p, i) => (
          <div
            key={`${picks}-${p.id}`}
            className={picks ? "deal" : "rv"}
            style={picks ? ({ "--delay": `${i * 70}ms` } as React.CSSProperties) : undefined}
          >
            <article className="card">
              <div className="card-media">
                <Image src={p.image} alt={p.alt} width={960} height={600} />
              </div>
              <div className="card-body">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <div className="card-meta">
                  <span className="tag">{p.wallets.map((id) => TAGS[id]).join(" + ")}</span>
                  <span className="card-date">{p.meta}</span>
                  {p.link && (
                    <a href={p.link.href} aria-label={`${p.link.label}: ${p.title}`} {...external}>
                      {p.link.label}
                    </a>
                  )}
                </div>
              </div>
            </article>
          </div>
        ))}
      </div>
    </>
  );
}
