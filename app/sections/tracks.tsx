"use client";
import { Fragment, useEffect, useRef, useState } from "react";
import { Pixel } from "../components/pixel";
import { PixelWave } from "../components/pixel-wave";
import { tracks } from "../content";
import "./tracks.css";

// Eight rows. Pointing at one, or picking it with the keyboard, moves the marker to it and shows it large beside the list.
export function Tracks() {
  // `up` is which way the marker went last, so the words can come in from there
  const [{ at, up }, setAt] = useState({ at: 0, up: false });
  const pick = (i: number) => setAt((was) => (was.at === i ? was : { at: i, up: i < was.at }));
  const mouse = useRef("");
  const scrolled = useRef(-Infinity);
  useEffect(() => {
    const note = () => {
      scrolled.current = performance.now();
    };
    window.addEventListener("scroll", note, { passive: true });
    return () => window.removeEventListener("scroll", note);
  }, []);
  const shown = tracks.rows[at];
  return (
    <section id="tracks" className="room tracks" data-tone="sky" aria-labelledby="tracks-title">
      <div className="wrap tracksGrid">
        <div className="tracksHead">
          <h2 className="head" id="tracks-title">
            {tracks.title}
          </h2>
          <p className="tracksTheme">
            <small>{tracks.label}</small> <strong>{tracks.theme}</strong>
          </p>
        </div>
        <div className="trackRows" role="radiogroup" aria-label={tracks.group}>
          <i className="trackMark" />
          {tracks.rows.map((t, i) => (
            <label
              key={t.name}
              className="trackRow"
              onPointerMove={(e) => {
                // The arrow keys can scroll a row under a mouse that hasn't moved, and that isn't pointing at it.
                const now = `${e.screenX},${e.screenY}`;
                if (e.pointerType !== "mouse" || now === mouse.current) return;
                mouse.current = now;
                // A hand on the wheel nudges the mouse too, and the marker would jump to whatever row went by.
                if (performance.now() - scrolled.current < 150) return;
                pick(i);
              }}
            >
              <input type="radio" name="track" checked={at === i} onChange={() => pick(i)} />
              <span className="trackNum" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <Pixel name={t.icon} className="trackIcon" animate={at === i} />
              <strong>{t.name}</strong>
              <span className="trackLine">{t.line}</span>
            </label>
          ))}
        </div>
        {/* the same words as the row, drawn large; screen readers already have them */}
        <div className="trackPeek" aria-hidden="true">
          <div className="peekCard" data-up={up || undefined}>
            <PixelWave on={at} />
            <Fragment key={shown.name}>
              <Pixel name={shown.icon} className="peekIcon" animate />
              <strong>{shown.name}</strong>
              <p>{shown.line}</p>
              {shown.also && <small>{shown.also}</small>}
            </Fragment>
          </div>
        </div>
      </div>
    </section>
  );
}
