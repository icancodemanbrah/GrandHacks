"use client";
import { useEffect, useRef, useState } from "react";

const TIME = 1100; // ms

// Counts up to the number in `text`, like the 200 in "200+", the first time it's on screen. Text without exactly
// one number stays as it is. Adapted from 21st.dev's Count Up (unlumen/count-up), without the Motion library.
export function CountUp({ text }: { text: string }) {
  const [, before, number, after] = text.match(/^(\D*)(\d+)(\D*)$/) ?? [];
  const at = useRef<HTMLSpanElement>(null);
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    if (!number || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const watch = new IntersectionObserver(([{ isIntersecting }]) => {
      if (!isIntersecting) return;
      watch.disconnect();
      const start = performance.now();
      const frame = (t: number) => {
        const done = Math.min(1, Math.max(0, t - start) / TIME);
        setNow(done < 1 ? Math.round(Number(number) * (1 - (1 - done) ** 4)) : null);
        if (done < 1) raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);
    });
    watch.observe(at.current!);
    return () => {
      watch.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [number]);
  // The real text always holds the space, so nothing beside it moves, and it's what a screen reader gets.
  return (
    <span ref={at} className="count" data-counting={now !== null || undefined}>
      <span>{text}</span>
      {now !== null && (
        <span aria-hidden="true">
          {before}
          {now}
          {after}
        </span>
      )}
    </span>
  );
}
