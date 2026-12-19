"use client";

import { useRef } from "react";
import { WALLETS, type WalletId } from "@/lib/data";
import { SHOW_CV_BUTTONS } from "@/lib/links";
import { useWallet } from "./WalletProvider";

const IDS: WalletId[] = ["dev", "va"];

export default function Accounts() {
  const { wallet, setWallet } = useWallet();
  const tabs = useRef<Partial<Record<WalletId, HTMLButtonElement | null>>>({});
  const w = WALLETS[wallet];

  const onKeyDown = (event: React.KeyboardEvent) => {
    let next: WalletId;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") next = wallet === "dev" ? "va" : "dev";
    else if (event.key === "Home") next = "dev";
    else if (event.key === "End") next = "va";
    else return;
    event.preventDefault();
    setWallet(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="accounts" className="wrap section">
      <div className="section-head rv">
        <div>
          <h2 className="h2">Choose your account</h2>
          <p className="lead">Same person, two kinds of help. Switch wallets to see what each one covers.</p>
        </div>
        <div role="tablist" aria-label="Accounts" className="switch" data-wallet={wallet} onKeyDown={onKeyDown}>
          <span aria-hidden="true" className="switch-pill" />
          {IDS.map((id) => (
            <button
              key={id}
              ref={(el) => {
                tabs.current[id] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${id}`}
              aria-selected={wallet === id}
              aria-controls="wallet-panel"
              tabIndex={wallet === id ? 0 : -1}
              onClick={() => setWallet(id)}
            >
              {WALLETS[id].label}
            </button>
          ))}
        </div>
      </div>

      <div className="rv">
        <div
          role="tabpanel"
          id="wallet-panel"
          aria-labelledby={`tab-${wallet}`}
          className="wallet"
          style={{ "--accent": w.accent, "--glow": w.glow } as React.CSSProperties}
        >
          <div className="wallet-glow" aria-hidden="true" />
          <div key={`${wallet}-main`} className="wallet-main">
            <p className="wallet-note">{w.label}</p>
            <p className="wallet-balance">{w.balance}</p>
            <p className="wallet-note">{w.balanceNote}</p>
            <h3 className="wallet-title">{w.title}</h3>
            <p className="wallet-line">{w.line}</p>
            <ul className="chips" aria-label="Tools">
              {w.tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
            {SHOW_CV_BUTTONS && (
              <a className="btn btn-accent" href={w.cv} download>
                {w.cvLabel}
              </a>
            )}
          </div>
          <div key={`${wallet}-services`} className="wallet-services">
            <p className="wallet-note">What you get</p>
            <ul>
              {w.services.map((s) => (
                <li key={s.title}>
                  <span aria-hidden="true" style={{ background: s.color }} />
                  <h4>{s.title}</h4>
                  <p>{s.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
