"use client";
import Lenis from "lenis";
import { useEffect, useRef, useState } from "react";
import { Foot } from "./components/foot";
import { ArrowUpRightIcon, CalendarIcon, MenuIcon, XIcon } from "./components/icons";
import { Mark } from "./components/mark";
import { blankDraft, MessageForm, type Draft } from "./components/message-form";
import { ThemeToggle } from "./components/theme-toggle";
import {
  bar,
  calendar,
  firstStory,
  links,
  overlay,
  panels,
  parents,
  sections,
  team,
  type Panel,
  type Story,
  type Tell,
} from "./content";
import { About } from "./sections/about";
import { FAQ } from "./sections/faq";
import { Hero } from "./sections/hero";
import { Judges } from "./sections/judges";
import { Parents } from "./sections/parents";
import { Prizes } from "./sections/prizes";
import { Schedule } from "./sections/schedule";
import { Sponsors } from "./sections/sponsors";
import { Team } from "./sections/team";
import { Tracks } from "./sections/tracks";

type Modal = Panel | "menu" | null;
const modified = (e: React.MouseEvent) => e.metaKey || e.ctrlKey || e.shiftKey || e.altKey;

const others = [
  { id: "parents", href: "/parents/", ...parents },
  { id: "team", href: "/about/", ...team },
];

export default function Event({ page = "home" }: { page?: "home" | "parents" | "team" }) {
  const home = page === "home";
  const [modal, setModal] = useState<Modal>(null);
  const [activeId, setActiveId] = useState(home ? "top" : "");
  const [scrolled, setScrolled] = useState(!home);
  const [story, setStory] = useState<Story>(firstStory);
  const [picks, setPicks] = useState<string[]>([]);
  const [drafts, setDrafts] = useState<{ contact: Draft; sponsor: Draft; judge: Draft }>({
    contact: blankDraft,
    sponsor: blankDraft,
    judge: blankDraft,
  });

  const dialog = useRef<HTMLDialogElement>(null);
  const pressed = useRef<EventTarget | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const afterClose = useRef<(() => void) | undefined>(undefined);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const tell: Tell = (next) => setStory((s) => ({ ...s, ...next }));

  const open = (m: Modal) => {
    if (m === "Registration" && links.register) {
      window.open(links.register, "_blank", "noopener,noreferrer");
      return;
    }
    if (modal === null) opener.current = document.activeElement as HTMLElement;
    setModal(m);
  };

  function close(after?: () => void) {
    if (closeTimer.current) return;
    dialog.current?.setAttribute("data-closing", "true");
    closeTimer.current = setTimeout(
      () => {
        closeTimer.current = null;
        dialog.current?.removeAttribute("data-closing");
        afterClose.current = after;
        setModal(null);
      },
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 180,
    );
  }

  useEffect(
    () => () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    },
    [],
  );

  // Subtle Lenis smooth scroll on desktop fine-pointer devices, matching jamestitus.dev
  useEffect(() => {
    const query = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    const setup = () => {
      lenisRef.current?.destroy();
      lenisRef.current = query.matches ? new Lenis({ autoRaf: true }) : null;
    };
    setup();
    query.addEventListener("change", setup);
    return () => {
      query.removeEventListener("change", setup);
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, []);

  const locked = modal !== null;
  useEffect(() => {
    if (!locked) return;
    const d = dialog.current!;
    const position = window.scrollY;
    lenisRef.current?.stop();
    d.showModal();
    return () => {
      d.close();
      lenisRef.current?.start();
      if (window.scrollY !== position) window.scrollTo(0, position);
      opener.current?.focus({ preventScroll: true });
      const navigate = afterClose.current;
      afterClose.current = undefined;
      if (navigate) requestAnimationFrame(navigate);
    };
  }, [locked]);

  useEffect(() => {
    if (locked) {
      dialog.current?.scrollTo(0, 0);
      dialog.current?.querySelector<HTMLButtonElement>("[data-shut]")?.focus({ preventScroll: true });
    }
  }, [modal, locked]);

  // Track active section and whether the bar has scrolled past the hero.
  useEffect(() => {
    const sectionEls = [...document.querySelectorAll<HTMLElement>("main section[id]")];
    let raf = 0;
    const update = () => {
      raf = 0;
      if (home) {
        const hero = document.getElementById("top");
        const heroBottom = hero ? hero.getBoundingClientRect().bottom : 0;
        setScrolled(heroBottom <= 90);
      } else {
        setScrolled(true);
      }
      const reached = sectionEls.findLast((el) => el.getBoundingClientRect().top <= 120);
      setActiveId(reached?.id ?? (home ? "top" : ""));
    };
    const queue = () => {
      raf ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [home]);

  // Redirect legacy /#parents hash links to /parents/
  useEffect(() => {
    if (home && window.location.hash === "#parents") window.location.replace("/parents/");
  }, [home]);

  const go = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (lenisRef.current && !reduced) {
      lenisRef.current.scrollTo(el, { offset: -64 });
    } else {
      el.scrollIntoView({ behavior: reduced ? "instant" : "smooth" });
    }
    if (el.tabIndex < 0) el.tabIndex = -1;
    el.focus({ preventScroll: true });
  };

  const leave = (e: React.MouseEvent) => {
    if (!modified(e)) close();
  };

  const navItems = (mobile = false) => [
    ...sections.map((name) => {
      const id = name.toLowerCase();
      const active = home && activeId === id;
      const cls = mobile
        ? `flex min-h-13 items-center justify-between border-b border-border text-2xl font-medium tracking-tight ${active ? "text-highlight" : "text-foreground"}`
        : `soft-underline inline-flex min-h-10 items-center text-sm font-medium transition-colors ${active ? "text-foreground underline decoration-current underline-offset-[0.35em]" : "text-foreground/75 hover:text-foreground"}`;
      return home ? (
        <a
          key={name}
          href={"#" + id}
          aria-current={active ? "true" : undefined}
          className={cls}
          onClick={(e) => {
            if (modified(e)) return;
            e.preventDefault();
            if (mobile) close(() => go(id));
            else go(id);
          }}
        >
          {name}
        </a>
      ) : (
        <a key={name} href={"/#" + id} className={cls} onClick={mobile ? leave : undefined}>
          {name}
        </a>
      );
    }),
    ...others.map(({ id, href, nav: label }) => {
      const active = page === id;
      const cls = mobile
        ? `flex min-h-13 items-center justify-between border-b border-border text-2xl font-medium tracking-tight ${active ? "text-highlight" : "text-foreground"}`
        : `soft-underline inline-flex min-h-10 items-center text-sm font-medium transition-colors ${active ? "text-foreground underline decoration-current underline-offset-[0.35em]" : "text-foreground/75 hover:text-foreground"}`;
      return (
        <a
          key={id}
          href={href}
          aria-current={active ? "page" : undefined}
          className={cls}
          onClick={(e) => {
            if (page !== id) {
              if (mobile) leave(e);
              return;
            }
            if (modified(e)) return;
            e.preventDefault();
            if (mobile) close(() => go(id));
            else go(id);
          }}
        >
          {label}
        </a>
      );
    }),
  ];

  const isMenu = modal === "menu";
  const panel = modal && modal !== "menu" ? modal : null;
  const kind =
    panel === "Contact" ? "contact" : panel === "Sponsorship" ? "sponsor" : panel === "Judging" ? "judge" : null;

  return (
    <>
      <a className="skip-link" href={home ? "#about" : "#" + page}>
        {others.find((o) => o.id === page)?.skip ?? overlay.skip}
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-30 transition-colors duration-200 ${
          scrolled
            ? "border-b border-border bg-background/85 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="page-gutter mx-auto flex h-16 max-w-6xl items-center justify-between gap-4">
          {home ? (
            <a
              href="#top"
              aria-label={bar.home}
              onClick={(e) => {
                if (modified(e)) return;
                e.preventDefault();
                go("top");
              }}
              className="inline-flex items-center gap-2.5 rounded-full py-1 pr-2 text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              <Mark className="size-7 rounded-[0.45rem]" />
              <span className="text-[15px] font-medium tracking-tight">{bar.brand}</span>
            </a>
          ) : (
            <a
              href="/"
              aria-label={bar.home}
              className="inline-flex items-center gap-2.5 rounded-full py-1 pr-2 text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              <Mark className="size-7 rounded-[0.45rem]" />
              <span className="text-[15px] font-medium tracking-tight">{bar.brand}</span>
            </a>
          )}

          <nav aria-label={bar.nav} className="hidden items-center gap-6 lg:flex">
            {navItems(false)}
          </nav>

          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => open("Registration")}
              className="pressable dawn-pill inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {bar.register}
              <ArrowUpRightIcon className="size-3.5" />
            </button>
            <button
              type="button"
              aria-label={bar.open}
              aria-expanded={isMenu}
              onClick={() => open("menu")}
              className="pressable inline-grid size-10 place-items-center rounded-full border border-border bg-background/85 text-foreground backdrop-blur-md hover:bg-muted lg:hidden"
            >
              <MenuIcon className="size-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="bg-background text-foreground">
        {home ? (
          <>
            <Hero open={open} />
            <About story={story} tell={tell} />
            <Tracks />
            <Schedule />
            <Prizes />
            <Sponsors open={open} />
            <Judges open={open} />
            <FAQ open={open} />
          </>
        ) : page === "parents" ? (
          <Parents open={open} />
        ) : (
          <Team open={open} />
        )}
      </main>

      <footer className="border-t border-border bg-background text-foreground">
        <Foot open={open} />
      </footer>

      <dialog
        ref={dialog}
        className={isMenu ? "gh-menu-dialog" : "gh-dialog"}
        aria-label={isMenu ? bar.dialog : undefined}
        aria-labelledby={panel ? "dialog-title" : undefined}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onPointerDown={(e) => {
          pressed.current = e.target;
        }}
        onClickCapture={(e) => {
          if (e.detail > 1) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
        onClick={(e) => {
          if (!isMenu && e.target === dialog.current && pressed.current === dialog.current) close();
        }}
      >
        {locked && (
          <div className={isMenu ? "flex min-h-full flex-col" : "relative p-6 sm:p-8"}>
            {isMenu ? (
              <>
                <div className="page-gutter flex h-16 items-center justify-between border-b border-border">
                  <a
                    href={home ? "#top" : "/"}
                    aria-label={bar.home}
                    onClick={(e) => {
                      if (!home) return leave(e);
                      e.preventDefault();
                      close(() => go("top"));
                    }}
                    className="inline-flex items-center gap-2.5 text-foreground"
                  >
                    <Mark className="size-7 rounded-[0.45rem]" />
                    <span className="text-[15px] font-medium tracking-tight">{bar.brand}</span>
                  </a>
                  <div className="flex items-center gap-2.5">
                    <ThemeToggle />
                    <button
                      type="button"
                      data-shut
                      aria-label={overlay.close}
                      onClick={() => close()}
                      className="pressable inline-grid size-10 place-items-center rounded-full border border-border bg-background text-foreground hover:bg-muted"
                    >
                      <XIcon className="size-5" />
                    </button>
                  </div>
                </div>
                <nav aria-label={bar.menu} className="page-gutter flex flex-1 flex-col pt-6 pb-10">
                  {navItems(true)}
                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={() => open("Registration")}
                      className="pressable inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-base font-medium text-primary-foreground"
                    >
                      Register on Luma
                      <ArrowUpRightIcon className="size-4" />
                    </button>
                  </div>
                </nav>
              </>
            ) : (
              <>
                <button
                  type="button"
                  data-shut
                  aria-label={overlay.close}
                  onClick={() => close()}
                  className="pressable absolute top-5 right-5 inline-grid size-9 place-items-center rounded-full border border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <XIcon className="size-4" />
                </button>
                {panel &&
                  (kind ? (
                    <MessageForm
                      key={kind}
                      kind={kind}
                      draft={drafts[kind]}
                      setDraft={(next) => setDrafts((was) => ({ ...was, [kind]: next(was[kind]) }))}
                      picks={picks}
                      setPicks={setPicks}
                      onDone={() => close()}
                    />
                  ) : (
                    <div className="space-y-4 pr-8">
                      <h2 id="dialog-title" className="text-2xl font-medium tracking-tight sm:text-3xl">
                        {panels[panel].title}
                      </h2>
                      <p className="leading-relaxed text-muted-foreground">{panels[panel].text}</p>
                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        <a
                          href={calendar.file}
                          download
                          className="pressable inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground hover:opacity-90"
                        >
                          <CalendarIcon className="size-4" />
                          {overlay.calendar}
                        </a>
                        <a
                          href={calendar.google}
                          target="_blank"
                          rel="noreferrer"
                          className="pressable inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border px-5 text-sm font-medium text-foreground hover:bg-muted"
                        >
                          {overlay.google}
                          <ArrowUpRightIcon className="size-4" />
                        </a>
                      </div>
                    </div>
                  ))}
              </>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
