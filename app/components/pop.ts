const colors = ["currentColor", "var(--pop, var(--cream))", "#d65a35", "currentColor", "#6fa9b5"];

// A small burst of pixels out of `from`, which has to be positioned. At `size` 1 they fly up to 96px.
export function pop(from: Element, size = 1) {
  // one burst at a time
  if (from.querySelector(".bit") || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (let n = 0; n < 16; n++) {
    const bit = document.createElement("i");
    bit.className = "bit";
    bit.style.background = colors[n % colors.length];
    from.append(bit);
    // fanned out over the top, then falling
    const turn = (n / 15 - 0.5) * 2.6, far = (46 + Math.random() * 50) * size, x = Math.sin(turn) * far, y = -Math.cos(turn) * far;
    bit.animate(
      [
        { easing: "cubic-bezier(0.1, 0.7, 0.3, 1)" },
        { translate: `${x}px ${y}px`, opacity: 1, offset: 0.4, easing: "cubic-bezier(0.5, 0, 0.9, 0.6)" },
        { translate: `${x * 1.35}px ${y + 95 * size}px`, opacity: 0 },
      ],
      1000 + Math.random() * 400,
    ).onfinish = () => bit.remove();
  }
}
