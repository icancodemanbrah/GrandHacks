"use client";
import { useEffect, useRef } from "react";

const GAP = 9; // px between pixels
const TIME = 900; // ms for a wave to cross
const BAND = 46; // px, how wide the wave is

// A wave of pixels that crosses the box it's in, out from the middle of the icon, each time `on` changes. Nothing
// is drawn in between. Adapted from React Bits' Pixel Card, without its constant shimmer.
export function PixelWave({ on }: { on: number }) {
  const layer = useRef<HTMLCanvasElement>(null);
  const was = useRef(on);
  // when each wave still crossing began, so a quick change starts a new one without cutting off the last
  const waves = useRef<number[]>([]);
  const raf = useRef(0);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  useEffect(() => {
    if (was.current === on) return;
    was.current = on;
    const canvas = layer.current!, box = canvas.getBoundingClientRect();
    // not shown on a phone
    if (!box.width || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const icon = canvas.parentElement!.querySelector("svg")!.getBoundingClientRect(),
      ctx = canvas.getContext("2d")!,
      ratio = Math.min(devicePixelRatio, 2),
      cx = icon.left - box.left + icon.width / 2,
      cy = icon.top - box.top + icon.height / 2,
      far = Math.hypot(Math.max(cx, box.width - cx), Math.max(cy, box.height - cy)) + BAND * 2;
    canvas.width = box.width * ratio;
    canvas.height = box.height * ratio;
    ctx.scale(ratio, ratio);
    ctx.fillStyle = getComputedStyle(canvas).color;
    waves.current.push(performance.now());
    const frame = (now: number) => {
      waves.current = waves.current.filter((start) => now - start < TIME);
      ctx.clearRect(0, 0, box.width, box.height);
      const rings = waves.current.map((start) => {
        const done = Math.max(0, now - start) / TIME;
        return { radius: (1 - (1 - done) ** 2) * far, power: 1 - done };
      });
      for (let x = GAP / 2; x < box.width; x += GAP)
        for (let y = GAP / 2; y < box.height; y += GAP) {
          const from = Math.hypot(x - cx, y - cy);
          const lit = Math.max(0, ...rings.map((r) => Math.exp(-(((from - r.radius) / BAND) ** 2)) * r.power));
          if (lit < 0.03) continue;
          const size = 1 + 3 * lit;
          ctx.globalAlpha = lit * 0.6;
          ctx.fillRect(x - size / 2, y - size / 2, size, size);
        }
      if (rings.length) raf.current = requestAnimationFrame(frame);
    };
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(frame);
  }, [on]);
  return <canvas ref={layer} className="peekWave" aria-hidden="true" />;
}
