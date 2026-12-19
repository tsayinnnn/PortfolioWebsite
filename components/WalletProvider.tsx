"use client";

import { createContext, useContext, useState } from "react";
import type { WalletId } from "@/lib/data";

const WalletContext = createContext<{ wallet: WalletId; setWallet: (id: WalletId) => void } | null>(null);

/** Shared by the hero buttons and the account switcher. */
export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [wallet, setWallet] = useState<WalletId>("dev");
  return <WalletContext.Provider value={{ wallet, setWallet }}>{children}</WalletContext.Provider>;
}

export function useWallet() {
  const value = useContext(WalletContext);
  if (!value) throw new Error("useWallet must be used inside WalletProvider");
  return value;
}

export function OpenWalletLink({ id, className, children }: { id: WalletId; className: string; children: React.ReactNode }) {
  const { setWallet } = useWallet();
  return (
    <a className={className} href="#accounts" onClick={() => setWallet(id)}>
      {children}
    </a>
  );
}
