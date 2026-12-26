"use client";
import { useEffect, useRef, useState } from "react";
import { Accent } from "../components/accent";
import { clockAt, stampTime } from "../components/clock";
import { building, schedule, stamps } from "../content";
import "./schedule.css";

const last = stamps.length - 1;
const days = [...new Set(stamps.map((stamp) => clockAt(stamp.at).day))];
const skies = ["day", "morning", "sunset", "night"] as const;

function skyAt(at: number): (typeof skies)[number] {
  const hour = Math.floor(at / 60) % 24;
  return hour < 6 ? "night" : hour < 10 ? "morning" : hour < 18 ? "day" : "sunset";
}

// Each stop's share of the scroll. One with hours to go before the next holds longer, so the night
// lasts long enough to be seen.
const dwell = stamps.map((stamp, i) => Math.max(1, Math.min(3, ((stamps[i + 1]?.at ?? 0) - stamp.at) / 120)));
const total = dwell.reduce((sum, share) => sum + share);

// How far the minute hand has turned by each stop, always forwards. Whole hours are left out: only the
// hour hand shows them, or a quick scroll would spin this one through the entire weekend.
const turns = stamps.reduce<number[]>((sum, { at }, i) => {
  const gap = i ? at - stamps[i - 1].at : at;
  return [...sum, (sum[i - 1] ?? 0) + (gap % 60) * 6];
}, []);

export function Schedule() {
  const section = useRef<HTMLElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [now, setNow] = useState(0);

  // The clock starts when the section fills the screen and stops when the end of the list is 60% of the
  // way down it, while the tower is still in view.
  useEffect(() => {
    let raf = 0;
    const look = () => {
      raf = 0;
      const top = section.current!.getBoundingClientRect().top;
      // on a screen so tall that it starts out higher than that, a third of a screen of scroll
      const travel = Math.max(innerHeight / 3, list.current!.getBoundingClientRect().bottom - top - innerHeight * 0.6);
      let left = total * Math.max(0, -top / travel);
      const stop = dwell.findIndex((share) => (left -= share) < 0);
      setNow(stop < 0 ? last : stop);
    };
    const queue = () => {
      raf ||= requestAnimationFrame(look);
    };
    look();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  const sky = skyAt(stamps[now].at);

  return (
    <section id="schedule" className="room schedule" data-tone="fog" aria-labelledby="schedule-title" ref={section}>
      <div className="wrap scheduleGrid">
        <div className="scheduleSide">
          <div className="scheduleHead">
            <h2 className="head" id="schedule-title">
              <Accent parts={schedule.title} />
            </h2>
            <p className="small">
              {schedule.care}{" "}
              <a className="textLink" href="/parents/">
                {schedule.careLink}
              </a>
            </p>
          </div>
          {/* the same time as the lit row, so screen readers already have it */}
          <div className="towerFrame" data-sky={sky} aria-hidden="true">
            <div className="tower">
              {skies.map((name) => (
                <img
                  key={name}
                  src={`/media/ferry-building/${name}.webp`}
                  alt={schedule.scene(name)}
                  data-on={name === "day" || name === sky || undefined}
                  loading="lazy"
                  decoding="async"
                />
              ))}
              <svg className="dial" viewBox="-50 -50 100 100">
                {Array.from({ length: 12 }, (_, i) => (
                  <path key={i} d="M0-45v7" strokeWidth={i % 3 ? 2 : 4} transform={`rotate(${i * 30})`} />
                ))}
                <path className="hand" d="M0 0v-24" strokeWidth="5" style={{ rotate: `${stamps[now].at / 2}deg` }} />
                <path className="hand" d="M0 9v-41" strokeWidth="3" style={{ rotate: `${turns[now]}deg` }} />
                <circle className="dialPin" r="3.6" />
              </svg>
            </div>
          </div>
        </div>
        <div className="agenda" ref={list}>
          {days.map((day) => (
            <div key={day}>
              <h3>{day}</h3>
              <ol aria-label={`${day}, Pacific time`}>
                {stamps.map(
                  (stamp, i) =>
                    clockAt(stamp.at).day === day && (
                      <li key={stamp.at} data-now={i === now || undefined}>
                        <span className="agendaTime">{stampTime(stamp)}</span>
                        <p>
                          <strong>{stamp.what}</strong> {stamp === building && <span>{schedule.build}</span>}
                        </p>
                      </li>
                    ),
                )}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
