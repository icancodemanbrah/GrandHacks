"use client";
import { useEffect, useRef, useState } from "react";
import { copyEmail, footer, footerRows, links, type Panel } from "../content";
import { Copy } from "./copy";
import { HorizonWave } from "./horizon-wave";
import { ArrowUpIcon, ArrowUpRightIcon } from "./icons";

function FooterWordmark() {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      setRevealed(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="footer-name" data-revealed={revealed} aria-hidden="true">
      <div className="footer-name-wave">
        <div className="absolute inset-x-0 top-1/2 aspect-square -translate-y-1/2">
          <HorizonWave preset="footer" />
        </div>
      </div>
      <div className="footer-name-cutout">
        <p>
          <span>Grand</span>
          <span>Hacks</span>
        </p>
      </div>
    </div>
  );
}

export function Foot({ open }: { open: (panel: Panel) => void }) {
  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  };

  return (
    <div className="page-gutter mx-auto max-w-6xl pt-12 pb-[max(clamp(1.75rem,4vw,3rem),env(safe-area-inset-bottom))] sm:pt-16">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {footerRows.map(({ label, status, href, link, panel }) => (
          <div key={label} className="flex flex-col gap-1">
            <span className="text-xs font-medium text-muted-foreground">{label}</span>
            <div className="flex items-center gap-2 text-sm font-medium text-foreground">
              {panel ? (
                <button
                  type="button"
                  onClick={() => open(panel)}
                  className="soft-underline inline-flex min-h-9 items-center gap-1 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {status}
                </button>
              ) : href ? (
                <a
                  href={href}
                  download={href.endsWith(".ics") || undefined}
                  {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                  className="soft-underline inline-flex min-h-9 items-center gap-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {link ?? footer.open}
                  {href.startsWith("http") && <ArrowUpRightIcon className="size-3.5 text-muted-foreground" />}
                </a>
              ) : (
                <span className="inline-flex min-h-9 items-center font-normal text-muted-foreground">{status}</span>
              )}
              {href === links.contact && <Copy {...copyEmail} />}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 text-sm text-muted-foreground">
        <p>{footer.line}</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <a href="/parents/" className="soft-underline inline-flex min-h-10 items-center text-foreground">
            For parents
          </a>
          <a href="/about/" className="soft-underline inline-flex min-h-10 items-center text-foreground">
            About us
          </a>
          <a
            href="#top"
            onClick={scrollToTop}
            className="soft-underline inline-flex min-h-10 items-center gap-1.5 font-medium text-foreground"
          >
            Back to top
            <ArrowUpIcon className="size-4" />
          </a>
        </div>
      </div>

      <FooterWordmark />
    </div>
  );
}
