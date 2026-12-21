"use client";

import { useEffect, useSyncExternalStore } from "react";
import { MoonIcon, SunIcon } from "./icons";

const COLORS = { light: "#F3F0F7", dark: "#121A24" };

const isDark = () => document.documentElement.dataset.theme === "dark";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

/** The boot script picks the theme and handles clicks; this keeps the button state and browser bar in step. */
export default function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, isDark, () => false);

  // Keeps the phone browser bar in step when the choice differs from the device setting.
  useEffect(() => {
    document
      .querySelectorAll('meta[name="theme-color"]')
      .forEach((meta) => meta.setAttribute("content", dark ? COLORS.dark : COLORS.light));
  }, [dark]);

  return (
    <button type="button" className="theme-toggle" aria-label="Dark mode" aria-pressed={dark}>
      <span className="moon"><MoonIcon /></span>
      <span className="sun"><SunIcon /></span>
    </button>
  );
}
