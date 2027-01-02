"use client";
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { MoonIcon, SunIcon } from "./icons";

const STORAGE_KEY = "grandhacks-theme";

function readTheme(): "light" | "dark" {
  if (typeof document !== "undefined") {
    return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  }
  return "light";
}

function transitionTheme(button: HTMLElement, apply: () => void) {
  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => { ready: Promise<void>; finished: Promise<void> };
  };
  if (!doc.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    apply();
    return;
  }
  const root = document.documentElement;
  const { left, top, width, height } = button.getBoundingClientRect();
  const x = left + width / 2;
  const y = top + height / 2;
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  root.style.setProperty("--theme-x", `${x}px`);
  root.style.setProperty("--theme-y", `${y}px`);
  root.style.setProperty("--theme-radius", `${radius}px`);
  root.dataset.themeSwitch = "";
  const vt = doc.startViewTransition(() => flushSync(apply));
  const cleanup = () => {
    delete root.dataset.themeSwitch;
  };
  vt.ready.catch(() => {});
  vt.finished.then(cleanup, cleanup);
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    setTheme(readTheme());
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY || e.key === null) {
        const next = localStorage.getItem(STORAGE_KEY) === "dark" ? "dark" : "light";
        document.documentElement.dataset.theme = next;
        document
          .querySelector('meta[name="theme-color"]')
          ?.setAttribute("content", next === "dark" ? "#000000" : "#ffffff");
        setTheme(next);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const next = theme === "dark" ? "light" : "dark";
  const label = `Switch to ${next} mode`;

  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    transitionTheme(e.currentTarget, () => {
      document.documentElement.dataset.theme = next;
      document
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute("content", next === "dark" ? "#000000" : "#ffffff");
      setTheme(next);
    });
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage may be unavailable in private browsing modes.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={`pressable inline-grid size-10 shrink-0 place-items-center rounded-full border border-border bg-background/85 text-foreground backdrop-blur-md hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${className}`.trim()}
    >
      <span aria-hidden="true" className="theme-icons">
        <SunIcon className="size-4" />
        <MoonIcon className="size-4" />
      </span>
    </button>
  );
}
