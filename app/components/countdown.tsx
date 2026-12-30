"use client";

import { useEffect, useState } from "react";

// Check-in opens at 8:30 AM Pacific (PDT) on Saturday, June 12, 2027.
const KICKOFF = Date.parse("2027-06-12T08:30:00-07:00");
// The event ends at 1 PM on Sunday, as in `stamps` in content.ts.
const END = Date.parse("2027-06-13T13:00:00-07:00");
const UNITS = [
  ["Days", 86_400_000],
  ["Hours", 3_600_000],
  ["Minutes", 60_000],
  ["Seconds", 1000],
] as const;

// One digit that rolls down to the next. Adapted from 21st.dev's Animated Number (ikascom/animated-number),
// in CSS so it doesn't need the Motion library.
function Digit({ value }: { value: string }) {
  const [{ now, was }, turn] = useState({ now: value, was: "" });
  if (value !== now) turn({ now: value, was: now });
  return (
    <span className="digit">
      <span key={now} className="digitIn">
        {now}
      </span>
      {was && (
        <span key={"was" + was} className="digitOut">
          {was}
        </span>
      )}
    </span>
  );
}

export function Countdown() {
  // Null until mounted so the server render and first client render match.
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  const left = now === null ? null : Math.max(0, KICKOFF - now);
  if (left === 0) return <p className="countdown done">{now! < END ? "It’s hack night." : "That’s a wrap."}</p>;
  let rest = left ?? 0;
  const values = UNITS.map(([label, ms]) => {
    const v = Math.floor(rest / ms);
    rest -= v * ms;
    return [label, v] as const;
  });
  return (
    <div
      className="countdown"
      role="timer"
      aria-label={
        left === null
          ? "Countdown to GrandHacks on June 12"
          : `${values[0][1]} days until GrandHacks`
      }
    >
      {values.map(([label, v]) => {
        const text = left === null ? "--" : String(v).padStart(2, "0");
        return (
          <div key={label} className="unit" aria-hidden="true">
            <span className="digits">
              {/* counted from the right, so the ones stay the ones when a number gets shorter */}
              {[...text].map((d, i) => (
                <Digit key={text.length - i} value={d} />
              ))}
            </span>
            <small>{label}</small>
          </div>
        );
      })}
    </div>
  );
}
