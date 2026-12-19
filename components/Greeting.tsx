"use client";

import { useSyncExternalStore } from "react";

function greeting() {
  const hour = new Date().getHours();
  return hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
}

function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, 60_000);
  return () => clearInterval(timer);
}

/** The page is prerendered, so the time of day is only known in the browser. */
export default function Greeting() {
  const text = useSyncExternalStore(subscribe, greeting, () => "Hello");
  return <>{text}, visitor. Accounts are open for new clients.</>;
}
