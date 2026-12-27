import { clockAt } from "../components/clock";
import { chapters, schedule, stamps } from "../content";
import "./schedule.css";

export function Schedule() {
  return (
    <section id="schedule" className="room schedule" data-tone="fog" aria-labelledby="schedule-title">
      <div className="wrap scheduleGrid scheduleHead">
        <h2 className="head" id="schedule-title">
          {schedule.title}
        </h2>
        <p>
          {schedule.dates} {schedule.care}{" "}
          <a className="textLink" href="/parents/">
            {schedule.careLink}
          </a>
        </p>
      </div>
      <div className="span">
        <Bus />
        <img
          src="/media/crossing.webp"
          srcSet="/media/crossing-1200.webp 1200w, /media/crossing.webp 2172w"
          sizes="(max-width: 700px) 400px, 100vw"
          width="2172"
          height="522"
          alt={schedule.scene}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="wrap scheduleGrid">
        {chapters.map(({ name, from }, i) => (
          <div className="chapter" key={name}>
            <h3>{name}</h3>
            <ol aria-label={`${name}, Pacific time`}>
              {stamps
                .filter(({ at }) => at >= from && at < (chapters[i + 1]?.from ?? Infinity))
                .map(({ at, what }) => (
                  <li key={at}>
                    <span>{clockAt(at).text}</span> {what}
                  </li>
                ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}

function Bus() {
  return (
    <div className="spanBus" aria-hidden="true">
      <svg viewBox="0 0 30 12">
        <path
          fill="#f2b632"
          d="M1.5.5h21A1.5 1.5 0 0 1 24 2v2.8l4.3.8a1.5 1.5 0 0 1 1.2 1.5v3.4H0V2A1.5 1.5 0 0 1 1.5.5z"
        />
        <path fill="#14100b" d="M0 7h29.4v.9H0z" />
        <path fill="#1d3a48" d="M2 2.2h3v2.9H2zm4.2 0h3v2.9h-3zm4.2 0h3v2.9h-3zm4.2 0h3v2.9h-3zm4.4 0h3.8v2.9H19z" />
        <circle fill="#14100b" cx="6" cy="10.3" r="1.7" />
        <circle fill="#14100b" cx="24" cy="10.3" r="1.7" />
      </svg>
    </div>
  );
}
