"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRightIcon,
  CheckIcon,
  ChevronDownIcon,
  SearchIcon,
  TopicIcon,
  XIcon,
} from "../components/icons";
import { Skeleton } from "../components/skeleton";
import { email, links, parents, parentTopics, type Panel } from "../content";

const fold = (s: string) => s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");

const filler = new Set(
  (
    "a about all also am an and any are as at be been can could did do does for from get got has have how i " +
    "if in into is it its just me more much my need needs of on or our out please really should so some " +
    "still the their there they this to too us very was we were what when where which who why will with " +
    "would you your child children kid kids son daughter teen teens student students"
  ).split(" "),
);

function termsOf(query: string) {
  return fold(query)
    .split(/[^\p{L}\p{N}]+/u)
    .filter((w) => w.length > 1 && !/^\p{N}+$/u.test(w) && !filler.has(w))
    .map((w) => (w.length > 3 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w));
}

const hay = new Map(
  parentTopics.flatMap((t) =>
    t.asks.map((a): [string, string] => [
      a.id,
      " " +
        fold([t.title, a.q, a.a, a.settled ?? "", ...(a.list ?? []), a.keys ?? ""].join(" ")).replace(
          /[^\p{L}\p{N}]+/gu,
          " ",
        ),
    ]),
  ),
);

const settled = new Set(parentTopics.flatMap((t) => t.asks.filter((a) => a.settled).map((a) => a.id)));

function marked(text: string, terms: string[]) {
  if (!terms.length) return text;
  return text.match(/[\p{L}\p{N}]+|[^\p{L}\p{N}]+/gu)!.map((part, i) =>
    terms.some((w) => fold(part).startsWith(w)) ? (
      <mark key={i} className="rounded bg-highlight/20 px-0.5 text-foreground">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

export function Parents({ open }: { open: (panel: Panel) => void }) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("");
  const [shown, setShown] = useState("");
  const search = useRef<HTMLInputElement>(null);
  const guide = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);

  const terms = useMemo(() => termsOf(query), [query]);
  const fits = (id: string) => terms.every((w) => hay.get(id)!.includes(" " + w));
  const groups = parentTopics
    .filter((t) => !topic || t.id === topic)
    .map((t) => ({ ...t, asks: t.asks.filter((a) => fits(a.id)) }))
    .filter((t) => t.asks.length > 0);
  const found = groups.reduce((n, t) => n + t.asks.length, 0);
  const elsewhere = !found && !!topic && parentTopics.some((t) => t.asks.some((a) => fits(a.id)));
  const status = parents.count(
    found,
    terms.length ? query.trim() : "",
    parentTopics.find((t) => t.id === topic)?.title,
  );

  const [said, setSaid] = useState(status);
  useEffect(() => {
    const wait = setTimeout(() => setSaid(status), 700);
    return () => clearTimeout(wait);
  }, [status]);

  const filter = topic + "|" + terms.join(" ");
  const was = useRef(filter);
  useEffect(() => {
    if (was.current === filter) return;
    was.current = filter;
    const el = list.current;
    if (!el) return;
    const { top } = el.getBoundingClientRect();
    if (top < 80) el.scrollIntoView({ block: "start", behavior: "instant" });
    else if (top > (window.visualViewport?.height ?? window.innerHeight) * 0.75) {
      guide.current?.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }, [filter]);

  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (hay.has(id)) setShown(id);
  }, []);

  const pick = (id: string) => {
    setTopic(id);
    setQuery("");
    if (list.current && list.current.getBoundingClientRect().top > window.innerHeight * 0.5) {
      guide.current?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    }
  };

  const reveal = (id: string) => {
    setTopic("");
    setQuery("");
    setShown(id);
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({
        block: "center",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
      document.getElementById(id + "-q")?.focus({ preventScroll: true });
    });
  };

  const step = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const by = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    if (!by && e.key !== "Home" && e.key !== "End") return;
    const all = [...e.currentTarget.querySelectorAll<HTMLButtonElement>("h3 button")];
    const at = all.indexOf(e.target as HTMLButtonElement);
    if (at < 0) return;
    e.preventDefault();
    all[by ? (at + by + all.length) % all.length : e.key === "Home" ? 0 : all.length - 1].focus();
  };

  return (
    <section id="parents" aria-labelledby="parents-title" className="bg-background pt-24 pb-16 text-foreground sm:pt-28 sm:pb-24">
      <div className="page-gutter mx-auto max-w-6xl">
        {/* Intro + At a glance */}
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14">
          <div>
            <p className="font-mono text-xs text-muted-foreground">{parents.label}</p>
            <h1
              id="parents-title"
              className="mt-3 text-4xl font-medium tracking-[-0.035em] text-foreground sm:text-5xl"
            >
              {parents.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-foreground/90">{parents.intro}</p>
            <p className="mt-3 leading-relaxed text-muted-foreground">{parents.why}</p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border bg-card">
            <div className="horizon-rim" aria-hidden="true" />
            <dl className="grid grid-cols-2 divide-x divide-y divide-border">
              {parents.facts.map((f) => (
                <div key={f.label} className="p-5">
                  <dt className="text-xs font-medium text-muted-foreground">{f.label}</dt>
                  <dd className="mt-1.5">
                    <strong className="block text-base font-medium tracking-tight text-foreground sm:text-lg">
                      {f.value}
                    </strong>
                    <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">{f.line}</span>
                    {f.pending && <Skeleton lines={1} className="max-w-28" />}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="border-t border-border bg-muted/40 p-5">
              <p className="text-xs leading-relaxed text-muted-foreground">
                {parents.settling.every((s) => settled.has(s.ask)) ? parents.allSettled : parents.pending}
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {parents.settling.map((s) => {
                  const isSettled = settled.has(s.ask);
                  return (
                    <li key={s.ask}>
                      <button
                        type="button"
                        onClick={() => reveal(s.ask)}
                        className="pressable inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border bg-background px-3.5 text-xs font-medium text-foreground hover:border-highlight/50 hover:bg-muted"
                      >
                        <span>{s.label}</span>
                        {isSettled ? (
                          <span className="inline-flex items-center gap-0.5 text-highlight">
                            <CheckIcon className="size-3" />
                            {parents.settled}
                          </span>
                        ) : (
                          <span className="text-muted-foreground">{parents.soon}</span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        {/* Search + Topics + Accordion */}
        <div ref={guide} className="mt-14 border-t border-border pt-12">
          <div className="grid items-start gap-10 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-14">
            <aside className="space-y-6 lg:sticky lg:top-24">
              <div role="search" className="space-y-2">
                <label htmlFor="parents-search" className="block text-sm font-medium text-foreground">
                  {parents.search}
                </label>
                <div className="relative flex items-center">
                  <SearchIcon className="pointer-events-none absolute left-3.5 size-4 text-muted-foreground" />
                  <input
                    ref={search}
                    id="parents-search"
                    type="search"
                    value={query}
                    placeholder={parents.hint}
                    autoComplete="off"
                    spellCheck={false}
                    enterKeyHint="search"
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Escape" && query) {
                        e.preventDefault();
                        setQuery("");
                      }
                      if (e.key === "Enter") {
                        e.preventDefault();
                        list.current?.querySelector("button")?.focus();
                      }
                    }}
                    className="h-11 w-full rounded-xl border border-border bg-card pr-10 pl-10 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-highlight focus:outline-none [&::-webkit-search-cancel-button]:hidden"
                  />
                  {query && (
                    <button
                      type="button"
                      aria-label={parents.clear}
                      onClick={() => {
                        setQuery("");
                        search.current?.focus();
                      }}
                      className="pressable absolute right-2 inline-grid size-7 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
                    >
                      <XIcon className="size-3.5" />
                    </button>
                  )}
                </div>
                <p className="text-xs text-muted-foreground" aria-hidden="true">
                  {status}
                </p>
                <p className="sr-only" role="status">
                  {said}
                </p>
              </div>

              <div className="space-y-2.5">
                <p id="parents-topics" className="text-sm font-medium text-foreground">
                  {parents.topicsLabel}
                </p>
                <div role="group" aria-labelledby="parents-topics" className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    aria-pressed={!topic}
                    onClick={() => pick("")}
                    className={`pressable min-h-9 rounded-full border px-3.5 text-xs font-medium transition-colors ${
                      !topic
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    {parents.all}
                  </button>
                  {parentTopics.map((t) => {
                    const active = topic === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => pick(active ? "" : t.id)}
                        className={`pressable min-h-9 rounded-full border px-3.5 text-xs font-medium transition-colors ${
                          active
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
                        }`}
                      >
                        {t.title}
                      </button>
                    );
                  })}
                </div>
              </div>
            </aside>

            <div ref={list} onKeyDown={step} className="space-y-10">
              {groups.map((t) => (
                <div key={t.id} className="space-y-3">
                  <h2 id={"topic-" + t.id} className="flex items-center gap-2.5 text-lg font-medium tracking-tight text-foreground">
                    <span className="inline-grid size-8 place-items-center rounded-lg border border-border bg-muted text-foreground">
                      <TopicIcon name={t.icon} className="size-4" />
                    </span>
                    {t.title}
                  </h2>
                  <ul className="divide-y divide-border border-y border-border">
                    {t.asks.map((a) => {
                      const on = shown === a.id;
                      return (
                        <li key={a.id} id={a.id} className="scroll-mt-24">
                          <h3>
                            <button
                              type="button"
                              id={a.id + "-q"}
                              aria-expanded={on}
                              aria-controls={a.id + "-a"}
                              onClick={() => setShown(on ? "" : a.id)}
                              className="flex min-h-14 w-full items-center justify-between gap-4 py-3.5 text-left text-base font-medium tracking-tight text-foreground hover:text-highlight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                            >
                              <span>{marked(a.q, terms)}</span>
                              <ChevronDownIcon
                                className={`size-4 shrink-0 text-muted-foreground transition-transform duration-200 ${
                                  on ? "rotate-180 text-foreground" : ""
                                }`}
                              />
                            </button>
                          </h3>
                          <div
                            id={a.id + "-a"}
                            role="region"
                            aria-labelledby={a.id + "-q"}
                            hidden={!on}
                            className="pb-6 pr-6 text-sm leading-relaxed text-muted-foreground sm:text-[15px]"
                          >
                            <div className="space-y-3">
                              <p>{a.a}</p>
                              {a.list && (
                                <ul className="list-disc space-y-1.5 pl-5">
                                  {a.list.map((line) => (
                                    <li key={line}>{line}</li>
                                  ))}
                                </ul>
                              )}
                              {a.settled ? (
                                <p className="rounded-xl border border-highlight/25 bg-highlight/8 px-4 py-2.5 text-sm font-medium text-foreground">
                                  {a.settled}
                                </p>
                              ) : (
                                a.tbc && (
                                  <div className="rounded-xl border border-border bg-muted/50 px-4 py-3">
                                    <p className="text-xs text-foreground">
                                      <strong className="font-medium">{parents.tbc}</strong>{" "}
                                      <span className="text-muted-foreground">{a.tbc}</span>
                                    </p>
                                    <Skeleton lines={1} className="max-w-44" />
                                  </div>
                                )
                              )}
                              {a.ask && (
                                <button
                                  type="button"
                                  onClick={() => open("Contact")}
                                  className="soft-underline inline-flex items-center gap-1 pt-1 text-sm font-medium text-foreground"
                                >
                                  {parents.contact}
                                  <ArrowRightIcon className="size-3.5" />
                                </button>
                              )}
                              {a.judge && (
                                <button
                                  type="button"
                                  onClick={() => open("Judging")}
                                  className="soft-underline inline-flex items-center gap-1 pt-1 text-sm font-medium text-foreground"
                                >
                                  {parents.judge}
                                  <ArrowRightIcon className="size-3.5" />
                                </button>
                              )}
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}

              {!found && (
                <div className="rounded-2xl border border-border bg-card p-8 text-center">
                  <p className="text-lg font-medium text-foreground">{parents.none}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{parents.noneText}</p>
                  <div className="mt-5 flex flex-wrap justify-center gap-3">
                    {elsewhere && (
                      <button
                        type="button"
                        onClick={() => setTopic("")}
                        className="pressable inline-flex min-h-11 items-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground"
                      >
                        {parents.everywhere}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => open("Contact")}
                      className={`pressable inline-flex min-h-11 items-center rounded-full px-5 text-sm font-medium ${
                        elsewhere
                          ? "border border-border text-foreground hover:bg-muted"
                          : "bg-primary text-primary-foreground"
                      }`}
                    >
                      {parents.contact}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom cards: Contact & Judging */}
        <div className="mt-16 grid gap-6 border-t border-border pt-12 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 sm:p-8">
            <div>
              <h2 className="text-xl font-medium tracking-tight text-foreground sm:text-2xl">
                {parents.contactTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {parents.contactText}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => open("Contact")}
                className="pressable inline-flex min-h-11 items-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground hover:opacity-90"
              >
                {parents.contact}
              </button>
              <a
                href={links.contact}
                className="soft-underline inline-flex min-h-11 items-center px-2 text-sm font-medium text-foreground"
              >
                {email}
              </a>
              <a
                href="/"
                className="soft-underline inline-flex min-h-11 items-center px-2 text-sm text-muted-foreground hover:text-foreground"
              >
                {parents.back}
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 sm:p-8">
            <div>
              <h2 className="text-xl font-medium tracking-tight text-foreground sm:text-2xl">
                {parents.judgeTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {parents.judgeText}
              </p>
            </div>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => open("Judging")}
                className="pressable inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border px-5 text-sm font-medium text-foreground hover:bg-muted"
              >
                {parents.judge}
                <ArrowRightIcon className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
