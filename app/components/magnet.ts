import type { PointerEvent } from "react";

const PULL = 0.25; // how much of the way from its middle to the mouse it goes

// Spread onto a button to have it lean toward the mouse. How it eases there and springs back is in globals.css.
export const magnet = {
  onPointerMove(e: PointerEvent<HTMLElement>) {
    if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = e.currentTarget, box = el.getBoundingClientRect();
    // measured from where it rests, not from where it has already leaned to
    const [x = 0, y = 0] = getComputedStyle(el).translate.split(" ").map((n) => parseFloat(n) || 0);
    const dx = e.clientX - (box.left - x + box.width / 2), dy = e.clientY - (box.top - y + box.height / 2);
    el.style.translate = `${dx * PULL}px ${dy * PULL}px`;
  },
  onPointerLeave(e: PointerEvent<HTMLElement>) {
    e.currentTarget.style.translate = "";
  },
};
