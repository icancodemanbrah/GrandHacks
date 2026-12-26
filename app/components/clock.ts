import { stamps, SUNRISE, SUNSET } from "../content";

const ease = (k: number) => k * k * (3 - 2 * k);
const clamp = (v: number) => Math.max(0, Math.min(1, v));

function fade(time: number, start: number, end: number) {
  return ease(clamp((time - start) / (end - start)));
}

// Afternoon is the base. At dawn the morning painting is already behind the fading night.
export function cityLight(time: number) {
  const morning = time < SUNSET
    ? 1 - fade(time, 9 * 60, 13 * 60)
    : fade(time, SUNRISE - 120, SUNRISE - 90) * (1 - fade(time, SUNRISE + 75, SUNRISE + 330));
  const sunset = fade(time, SUNSET - 200, SUNSET) * (1 - fade(time, SUNRISE - 150, SUNRISE - 120));
  const night = fade(time, SUNSET, SUNSET + 100) * (1 - fade(time, SUNRISE - 75, SUNRISE + 20));
  return { morning, sunset, night };
}

export function clockAt(time: number) {
  const hour = Math.floor(time / 60) % 24;
  const digits = `${hour % 12 || 12}:${String(time % 60).padStart(2, "0")}`;
  const half = hour < 12 ? "AM" : "PM";
  const day = time < 24 * 60 ? "Saturday" : "Sunday";
  return { digits, half, day, text: `${digits} ${half}` };
}

// A stop that runs a whole day, the project build, shows only when it starts.
export function stampTime({ at, until }: (typeof stamps)[number]) {
  const start = clockAt(at);
  if (until === undefined || until - at >= 24 * 60) return start.text;
  const end = clockAt(until);
  return `${start.half === end.half ? start.digits : start.text}–${end.text}`;
}
