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

// Six cards, all built the same: what it's called, what it's for, and what it wins. First place pops when
// it's first seen, and any card does when it's pointed at or tapped. A light in the card's own color follows
// the mouse, adapted from 21st.dev's Spotlight Card (preetsuthar17/spotlight-card).
export function Prizes() {
  const burst = (card: Element) => pop(card.querySelector(".prizeIcon")!);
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
    return () => watch.disconnect();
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
                onPointerEnter={(e) => e.pointerType === "mouse" && burst(e.currentTarget)}
                onPointerMove={light}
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
