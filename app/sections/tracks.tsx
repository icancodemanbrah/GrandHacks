"use client";
import { useEffect, useRef, useState } from "react";
import { TopicIcon } from "../components/icons";
import { tracks } from "../content";

export function Tracks() {
  const [at, setAt] = useState(0);
  const mouse = useRef("");
  const scrolled = useRef(-Infinity);

  useEffect(() => {
    const note = () => {
      scrolled.current = performance.now();
    };
    window.addEventListener("scroll", note, { passive: true });
    return () => window.removeEventListener("scroll", note);
  }, []);

  const shown = tracks.rows[at];

  return (
    <section id="ideas" aria-labelledby="tracks-title" className="border-t border-border bg-background text-foreground">
      <div className="page-gutter mx-auto max-w-6xl py-14 sm:py-20">
        <div className="max-w-2xl">
          <h2 id="tracks-title" className="section-title">
            {tracks.title}
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground sm:text-lg">{tracks.lead}</p>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-14">
          {/* Interactive idea selector */}
          <div
            className="divide-y divide-border border-y border-border"
            role="radiogroup"
            aria-label={tracks.group}
          >
            {tracks.rows.map((t, i) => {
              const selected = at === i;
              return (
                <label
                  key={t.name}
                  onPointerMove={(e) => {
                    const now = `${e.screenX},${e.screenY}`;
                    if (e.pointerType !== "mouse" || now === mouse.current) return;
                    mouse.current = now;
                    if (performance.now() - scrolled.current < 150) return;
                    setAt(i);
                  }}
                  className={`group flex cursor-pointer items-center gap-4 px-3 py-4 transition-colors sm:px-4 ${
                    selected ? "bg-muted/80" : "hover:bg-muted/40"
                  }`}
                >
                  <input
                    type="radio"
                    name="track"
                    checked={selected}
                    onChange={() => setAt(i)}
                    className="sr-only"
                  />
                  <span
                    className={`inline-grid size-9 shrink-0 place-items-center rounded-lg border transition-colors ${
                      selected
                        ? "border-highlight/40 bg-background text-highlight shadow-2xs"
                        : "border-border bg-background text-muted-foreground group-hover:text-foreground"
                    }`}
                  >
                    <TopicIcon name={t.icon} className="size-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                      <span className="text-base font-medium tracking-tight text-foreground">{t.name}</span>
                      <span className="text-sm text-muted-foreground">{t.line}</span>
                    </div>
                    {t.also && (
                      <p className="mt-1 text-xs font-medium text-highlight lg:hidden">{t.also}</p>
                    )}
                  </div>
                </label>
              );
            })}
          </div>

          {/* Sticky Overnight Horizon dawn-dome preview card */}
          <div className="hidden lg:sticky lg:top-24 lg:block" aria-hidden="true">
            <div className="sheen-surface relative flex min-h-[24rem] flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card p-8">
              {/* Soft rising dawn dome echo */}
              <div
                className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full opacity-25 blur-3xl transition-opacity"
                style={{
                  background: "radial-gradient(circle, #38bdf8 0%, #d4c4f1 45%, #2563eb 80%, transparent 100%)",
                }}
              />
              <div className="relative z-10 flex items-center justify-between">
                <span className="inline-grid size-12 place-items-center rounded-xl border border-border bg-background text-foreground shadow-2xs">
                  <TopicIcon name={shown.icon} className="size-5" />
                </span>
                <span className="font-mono text-xs text-muted-foreground">
                  0{at + 1} / 0{tracks.rows.length}
                </span>
              </div>

              <div key={shown.name} className="relative z-10 mt-14 space-y-3">
                <h3 className="text-3xl font-medium tracking-tight text-foreground">{shown.name}</h3>
                <p className="text-lg leading-relaxed text-muted-foreground">{shown.line}</p>
                {shown.also && (
                  <p className="inline-flex items-center rounded-full border border-highlight/25 bg-highlight/10 px-3.5 py-1 text-xs font-medium text-highlight">
                    {shown.also}
                  </p>
                )}
              </div>

              <div className="horizon-rim relative z-10 mt-8 opacity-75" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
