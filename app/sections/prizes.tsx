"use client";
import { useEffect, useRef } from "react";
import { Pixel } from "../components/pixel";
import { pop } from "../components/pop";
import { awards, places, prizes } from "../content";
import "./prizes.css";

const rows = [
  { label: prizes.top, list: places },
  { label: prizes.categories, list: awards },
];

const REST = 600; // ms the mouse has to stay put on a card before it pops

// Seven cards, all built the same: what it's called, what it's for, and what it wins. First place pops when
// it's first seen, and any card does when the mouse rests on it or it's tapped. A light in the card's own
// color follows the mouse, adapted from 21st.dev's Spotlight Card (preetsuthar17/spotlight-card).
export function Prizes() {
  const burst = (card: Element) => pop(card.querySelector(".prizeIcon")!);
  // A mouse on its way across the cards never sets them off: moving starts the wait again, apart from the few
  // pixels a resting hand drifts, and so does scrolling, which moves the cards instead. Each visit to a card
  // pops it once.
  const rest = useRef<{ timer: number; x: number; y: number; card: Element | null }>({ timer: 0, x: 0, y: 0, card: null });
  const wait = () => {
    const r = rest.current;
    clearTimeout(r.timer);
    // `card` is the one still waiting to pop
    if (!r.card) return;
    r.timer = window.setTimeout(() => {
      burst(r.card!);
      r.card = null;
    }, REST);
  };
  const settle = (e: React.PointerEvent<HTMLElement>, entered = false) => {
    if (e.pointerType !== "mouse") return;
    const r = rest.current;
    if (entered) r.card = e.currentTarget;
    else if (!r.card || Math.hypot(e.clientX - r.x, e.clientY - r.y) < 6) return;
    r.x = e.clientX;
    r.y = e.clientY;
    wait();
  };
  const light = (e: React.PointerEvent<HTMLElement>) => {
    const card = e.currentTarget, { left, top } = card.getBoundingClientRect();
    card.style.setProperty("--x", `${e.clientX - left}px`);
    card.style.setProperty("--y", `${e.clientY - top}px`);
  };
  const cards = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const first = cards.current!.querySelector("li")!;
    const watch = new IntersectionObserver(
      ([{ isIntersecting }]) => {
        if (!isIntersecting) return;
        watch.disconnect();
        burst(first);
      },
      { threshold: 0.8 },
    );
    watch.observe(first);
    const r = rest.current;
    window.addEventListener("scroll", wait, { passive: true });
    return () => {
      watch.disconnect();
      window.removeEventListener("scroll", wait);
      clearTimeout(r.timer);
    };
  }, []);
  return (
    <section id="prizes" className="room prizes" data-tone="graphite" aria-labelledby="prizes-title">
      <div className="wrap" ref={cards}>
        <div className="prizesHead">
          <h2 className="head" id="prizes-title">
            {prizes.title}
          </h2>
          <p className="text">{prizes.text}</p>
          {prizes.examples && <p className="prizesExample">{prizes.examplesNote}</p>}
          <p className="prizesTotal">
            <strong className="head">{prizes.pool}</strong>
            <span>{prizes.total}</span>
          </p>
        </div>
        {rows.map(({ label, list }) => (
          <ul key={label} className="prizeCards" aria-label={label}>
            {list.map((a) => (
              <li
                key={a.title}
                onPointerEnter={(e) => settle(e, true)}
                onPointerMove={(e) => {
                  light(e);
                  settle(e);
                }}
                onPointerLeave={() => {
                  rest.current.card = null;
                  wait();
                }}
                onClick={(e) => burst(e.currentTarget)}
              >
                <h3>{a.title}</h3>
                <p>{a.line}</p>
                <span className="prizeIcon">
                  <Pixel name={a.icon} />
                </span>
                <strong className={a.prize ? undefined : "prizeSoon"}>{a.prize || prizes.tba}</strong>
                {a.items.length > 0 && (
                  <ul>
                    {a.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
