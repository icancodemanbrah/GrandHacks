"use client";
import { useEffect, useRef } from "react";
import { HorizonWave } from "../components/horizon-wave";
import { ArrowUpRightIcon } from "../components/icons";
import { Mark } from "../components/mark";
import { Countdown } from "../components/countdown";
import type { Panel } from "../content";

export function Hero({ open }: { open: (panel: Panel) => void }) {
  const heroRef = useRef<HTMLElement>(null);
  const lockRef = useRef<HTMLDivElement>(null);

  // Subtle scroll-linked parallax & scale on fine pointers, inspired by jamestitus.dev.
  useEffect(() => {
    const hero = heroRef.current;
    const lock = lockRef.current;
    if (!hero || !lock) return;

    const motionOk = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    let height = hero.clientHeight;
    let raf = 0;

    const apply = () => {
      raf = 0;
      if (!motionOk.matches || !height) {
        lock.style.transform = "";
        lock.style.opacity = "";
        return;
      }
      const p = Math.max(0, Math.min(1, window.scrollY / (height * 0.72)));
      const y = p * Math.min(68, height * 0.085);
      const scale = 1 - p * 0.14;
      lock.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
      lock.style.opacity = String(Math.max(0.15, 1 - p * 0.75));
    };

    const schedule = () => {
      raf ||= requestAnimationFrame(apply);
    };

    const ro = new ResizeObserver(([entry]) => {
      height = entry.contentRect.height;
      apply();
    });
    ro.observe(hero);
    apply();

    window.addEventListener("scroll", schedule, { passive: true });
    motionOk.addEventListener("change", apply);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", schedule);
      motionOk.removeEventListener("change", apply);
      lock.style.transform = "";
      lock.style.opacity = "";
    };
  }, []);

  return (
    <section
      id="top"
      ref={heroRef}
      aria-labelledby="hero-title"
      className="relative isolate grid min-h-[40rem] h-svh place-items-center overflow-hidden pt-20 pb-20 sm:pb-24"
    >
      {/* Live WebGL silky dawn horizon sky */}
      <div className="pointer-events-none absolute inset-0 -z-20">
        <HorizonWave preset="hero" />
      </div>

      {/* Soft atmospheric scrim so text contrast is effortless in both light and dark modes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-background/20 via-transparent to-background/35"
      />

      {/* Centered Overnight Horizon lockup */}
      <div
        ref={lockRef}
        className="page-gutter relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center motion-safe:will-change-transform"
      >
        <div className="mb-5 sm:mb-6">
          <Mark className="size-14 rounded-[1rem] shadow-md sm:size-16 sm:rounded-[1.15rem]" />
        </div>

        <h1
          id="hero-title"
          className="hero-wordmark text-[clamp(3.25rem,11vw,7.75rem)] leading-[0.95] font-medium tracking-[-0.04em] text-foreground"
        >
          GrandHacks
        </h1>

        <p className="mt-4 max-w-xl text-base leading-relaxed text-foreground/80 sm:mt-5 sm:text-xl">
          Overnight hackathon for middle and high schoolers in San Francisco.
        </p>

        <p className="mt-1.5 text-sm font-medium text-foreground/70 sm:text-base">
          June 12–13, 2027 &nbsp;/&nbsp; Free to attend
        </p>

        <div className="mt-7 sm:mt-8">
          <Countdown />
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-8">
          <button
            type="button"
            onClick={() => open("Registration")}
            className="pressable inline-flex min-h-11 items-center gap-1.5 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground shadow-sm hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            Register on Luma
            <ArrowUpRightIcon className="size-4" />
          </button>
          <a
            href="/parents/"
            className="pressable inline-flex min-h-11 items-center gap-1.5 rounded-full border border-foreground/15 bg-background/70 px-5 py-2.5 text-sm font-medium text-foreground backdrop-blur-md hover:bg-background/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            Info for parents
          </a>
        </div>
      </div>

      {/* Signature Overnight Horizon curved Bay arc + luminous dawn rim anchoring the bottom of the hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-14 overflow-hidden sm:h-20"
      >
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="block h-full w-full"
        >
          <defs>
            <linearGradient id="hero-horizon-rim" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2563eb" stopOpacity="0" />
              <stop offset="18%" stopColor="#2563eb" stopOpacity="0.35" />
              <stop offset="38%" stopColor="#38bdf8" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="64%" stopColor="#d4c4f1" stopOpacity="0.88" />
              <stop offset="82%" stopColor="#2563eb" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0,120 L0,86 Q720,-24 1440,86 L1440,120 Z" fill="var(--background)" />
          <path
            d="M0,86 Q720,-24 1440,86"
            fill="none"
            stroke="url(#hero-horizon-rim)"
            strokeWidth="2.4"
          />
        </svg>
      </div>
    </section>
  );
}
