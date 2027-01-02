"use client";
import { ArrowUpRightIcon, CheckIcon, ChevronDownIcon } from "../components/icons";
import { benefits, sponsorList, sponsors, tiers, type Panel } from "../content";

const cash = tiers.filter((t) => t.name !== "Bridge Builders").reverse();

const wall = tiers.map((t) => {
  const signed = sponsorList.filter((s) => s.tier === t.name);
  return { ...t, signed, left: Math.max(1, Math.ceil(signed.length / t.spots)) * t.spots - signed.length };
});

const colsClass: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-3",
  4: "grid-cols-2 sm:grid-cols-4",
};

export function Sponsors({ open }: { open: (panel: Panel) => void }) {
  return (
    <section
      id="sponsors"
      aria-labelledby="sponsors-title"
      className="border-t border-border bg-background text-foreground"
    >
      <div className="page-gutter mx-auto max-w-6xl py-14 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <h2 id="sponsors-title" className="section-title">
              {sponsors.title}
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground sm:text-lg">{sponsors.text}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={(e) => {
                e.currentTarget.focus({ preventScroll: true });
                open("Sponsorship");
              }}
              className="pressable inline-flex min-h-11 items-center gap-1.5 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              {sponsors.cta}
            </button>
            <a
              href={sponsors.prospectusFile}
              target="_blank"
              rel="noreferrer"
              className="pressable inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border px-5 text-sm font-medium text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              {sponsors.prospectus}
              <ArrowUpRightIcon className="size-4" />
              <span className="sr-only"> (PDF, opens in a new tab)</span>
            </a>
          </div>
        </div>

        {/* Tier wall */}
        <div className="mt-10 space-y-6" role="group" aria-label={sponsors.tiersLabel}>
          {wall.map((t, rank) => {
            const id = "tier-" + rank;
            const heightCls = rank === 0 ? "h-28 sm:h-32" : rank === 1 ? "h-24" : "h-20";
            return (
              <div key={t.name} className="space-y-3">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 id={id} className="text-sm font-medium text-foreground">
                    {t.name}
                  </h3>
                  <span className="font-mono text-xs text-muted-foreground">{t.price}</span>
                </div>
                <ul aria-labelledby={id} className={`grid gap-3 ${colsClass[t.spots] ?? "grid-cols-2 sm:grid-cols-3"}`}>
                  {t.signed.map((s) => {
                    const inner = s.logo ? (
                      <img
                        src={s.logo}
                        alt={s.name}
                        loading="lazy"
                        decoding="async"
                        className="max-h-12 max-w-[75%] object-contain"
                      />
                    ) : (
                      <span className="text-base font-medium tracking-tight text-foreground">{s.name}</span>
                    );
                    return (
                      <li key={s.name}>
                        {s.url ? (
                          <a
                            href={s.url}
                            target="_blank"
                            rel="noreferrer"
                            className={`pressable flex ${heightCls} items-center justify-center rounded-2xl border border-border bg-card px-6 hover:border-highlight/50`}
                          >
                            {inner}
                          </a>
                        ) : (
                          <div className={`flex ${heightCls} items-center justify-center rounded-2xl border border-border bg-card px-6`}>
                            {inner}
                          </div>
                        )}
                      </li>
                    );
                  })}
                  {t.left > 0 && <li className="sr-only">{sponsors.openSpots}</li>}
                  {Array.from({ length: t.left }, (_, i) => (
                    <li key={"open" + i} aria-hidden="true">
                      <button
                        type="button"
                        tabIndex={-1}
                        onClick={() => open("Sponsorship")}
                        className={`pressable flex ${heightCls} w-full items-center justify-center rounded-2xl border border-dashed border-border bg-muted/35 px-4 text-sm text-muted-foreground transition-colors hover:border-highlight/50 hover:bg-muted/70 hover:text-foreground`}
                      >
                        {sponsors.open}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Tier comparison table */}
        <details className="mt-10 rounded-2xl border border-border bg-card">
          <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 text-sm font-medium text-foreground select-none sm:px-6">
            <span>{sponsors.compare}</span>
            <ChevronDownIcon className="accordion-chevron size-4 text-muted-foreground transition-transform duration-200" />
          </summary>
          <div className="border-t border-border px-5 pt-4 pb-6 sm:px-6">
            <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
              <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border text-xs text-muted-foreground">
                    <th scope="col" className="py-3 pr-4 font-medium">
                      {sponsors.benefit}
                    </th>
                    {cash.map((t) => (
                      <th key={t.name} scope="col" className="px-3 py-3 text-center font-medium">
                        <span className="block text-foreground">{t.name}</span>
                        <span className="font-mono text-[11px] font-normal text-muted-foreground">{t.price}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {benefits.map((b) => (
                    <tr key={b.what}>
                      <th scope="row" className="py-3 pr-4 font-normal text-foreground/90">
                        {b.what}
                      </th>
                      {cash.map((t, i) => {
                        const has = i >= cash.findIndex((c) => c.name === b.from);
                        return (
                          <td key={t.name} className="px-3 py-3 text-center">
                            {has && b.amount?.[t.name] ? (
                              <span className="font-mono text-xs font-medium text-highlight">
                                {b.amount[t.name]}
                              </span>
                            ) : (
                              <>
                                {has ? (
                                  <CheckIcon className="mx-auto size-4 text-highlight" />
                                ) : (
                                  <span aria-hidden="true" className="text-border">
                                    —
                                  </span>
                                )}
                                <span className="sr-only">{has ? sponsors.yes : sponsors.no}</span>
                              </>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-6 space-y-2 border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground">
              <p>{sponsors.custom}</p>
              <p>{sponsors.inKind}</p>
              <p>{sponsors.minors}</p>
              <p>{sponsors.nonprofit}</p>
            </div>
          </div>
        </details>
      </div>
    </section>
  );
}
