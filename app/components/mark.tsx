import { useId } from "react";

type Part = { d: string; from: [number, number]; to: [number, number]; stops: [string, number][] };

// Traced from the logo artwork, in its own 800 x 800 coordinates. app/icon.svg is the same drawing on a tile.
const parts: Part[] = [
  // the tower
  {
    d: "M253 208l10.5-10.5L268 203v5l22-18v22q-12 6.5-22 17v42.5L290 257v21.5q-12 4.5-22 13.5v43.5L290 323v21q-12 3.5-22 12v47l-15 4.5z",
    from: [0, 200],
    to: [0, 406],
    stops: [["#fb3b24", 0], ["#ea3127", 0.5], ["#db232d", 0.75], ["#b01630", 1]],
  },
  // the spire
  {
    d: "M297.5 169.5l11-11.5 6.5 8v226.5l-17.5 3.5z",
    from: [0, 160],
    to: [0, 394],
    stops: [["#fb8d23", 0], ["#fa7b1c", 0.5], ["#ed4f27", 0.77], ["#cc2033", 1]],
  },
  // the top of the G
  {
    d: "M325 228.5C336 217 348 206 358 197.5 376 181 392 172.5 416 172.5H618.5L550 237.3H421C412 237.3 407 240.5 400 248L355 291Q350 295.5 350 301V387.5L325 390.5z",
    from: [337, 390],
    to: [600, 180],
    stops: [["#98182a", 0], ["#de2a33", 0.09], ["#ef3727", 0.19], ["#fb4124", 0.32], ["#fd661f", 0.61], ["#fba122", 1]],
  },
  // the bottom of the G
  {
    d: "M479 297H625L615 412Q614 416 605 424L540 478Q533 484 530 484H250C300 456 345 440 390 430 425 422 460 422 480 422H519Q528 422 532 408L547 351.5H417L473 299.5Q476 297 479 297z",
    from: [255, 450],
    to: [612, 380],
    stops: [["#700c24", 0], ["#991626", 0.12], ["#d8262b", 0.27], ["#fd4d23", 0.48], ["#fc6a1e", 0.68], ["#fe9a21", 1]],
  },
  // the road
  {
    d: "M82 497C190 432 290 393.5 390 393.2 430 393.2 470 402 509 414 440 407 380 411 330 421.6 250 436 160 466 82 497z",
    from: [82, 0],
    to: [509, 0],
    stops: [["#d80a27", 0], ["#ff1c2c", 0.3], ["#fe5025", 0.56], ["#fb7422", 0.75], ["#fb8a24", 1]],
  },
];

// The GrandHacks mark: a G with a bridge tower for its stem, over the road. It's made for a dark ground.
export function Mark({ className }: { className?: string }) {
  // the mark is on the page more than once, and each needs gradients of its own
  const id = useId();
  return (
    <svg className={className} viewBox="81 157 545 341" aria-hidden="true">
      {parts.map(({ d, from, to, stops }, i) => (
        <g key={d}>
          <linearGradient id={id + i} gradientUnits="userSpaceOnUse" x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]}>
            {stops.map(([color, at]) => (
              <stop key={at} offset={at} stopColor={color} />
            ))}
          </linearGradient>
          <path d={d} fill={`url(#${id + i})`} />
        </g>
      ))}
    </svg>
  );
}
