import { clockAt } from "../components/clock";
import { ArrowRightIcon } from "../components/icons";
import { chapters, schedule, stamps } from "../content";

const MILESTONES = [
  { time: "8:30 AM", label: "Check-in", pct: 0 },
  { time: "10:00 AM", label: "Build starts", pct: 5.5 },
  { time: "8:31 PM", label: "Sunset", pct: 42 },
  { time: "12:00 AM", label: "Midnight snacks", pct: 54 },
  { time: "5:47 AM", label: "Sunrise", pct: 75 },
  { time: "10:00 AM", label: "Demos", pct: 89 },
  { time: "1:00 PM", label: "Ends", pct: 100 },
];

export function Schedule() {
  return (
    <section
      id="schedule"
      aria-labelledby="schedule-title"
      className="border-t border-border bg-background text-foreground"
    >
      <div className="page-gutter mx-auto max-w-6xl py-14 sm:py-20">
        <div className="grid items-end gap-6 md:grid-cols-2 lg:gap-16">
          <h2 id="schedule-title" className="section-title">
            {schedule.title}
          </h2>
          <p className="leading-relaxed text-muted-foreground sm:text-lg">
            {schedule.dates} {schedule.care}{" "}
            <a
              href="/parents/"
              className="soft-underline inline-flex items-center gap-1 font-medium text-foreground"
            >
              {schedule.careLink}
              <ArrowRightIcon className="size-4" />
            </a>
          </p>
        </div>

        {/* Overnight Horizon 24-hour arc timeline */}
        <div
          aria-hidden="true"
          className="mt-10 overflow-hidden rounded-2xl border border-border bg-card p-5 sm:p-7"
        >
          <div className="relative h-24 w-full sm:h-28">
            <svg viewBox="0 0 1000 120" preserveAspectRatio="none" className="h-full w-full">
              <defs>
                <linearGradient id="overnight-arc" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="38%" stopColor="#2563eb" />
                  <stop offset="56%" stopColor="#1d4ed8" />
                  <stop offset="76%" stopColor="#d4c4f1" />
                  <stop offset="100%" stopColor="#38bdf8" />
                </linearGradient>
                <linearGradient id="overnight-fill" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Daylight -> midnight -> sunrise smooth curve */}
              <path
                d="M 16 92 C 180 92, 340 22, 500 22 C 660 22, 820 92, 984 92 L 984 114 L 16 114 Z"
                fill="url(#overnight-fill)"
              />
              <path
                d="M 16 92 C 180 92, 340 22, 500 22 C 660 22, 820 92, 984 92"
                fill="none"
                stroke="url(#overnight-arc)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              {/* Subtle twin bridge towers silhouetted at the midnight apex */}
              <g opacity="0.22" stroke="currentColor" fill="currentColor">
                <rect x="466" y="42" width="6" height="50" rx="3" />
                <rect x="528" y="42" width="6" height="50" rx="3" />
                <path d="M 418 84 Q 445 78 469 48 Q 500 72 531 48 Q 555 78 582 84" fill="none" strokeWidth="2.2" />
              </g>
            </svg>
          </div>

          <div className="mt-2 grid grid-cols-3 gap-3 border-t border-border pt-4 text-xs sm:grid-cols-7">
            {MILESTONES.map((m, idx) => (
              <div
                key={m.label}
                className={`${idx === 1 || idx === 5 ? "hidden sm:block" : ""} ${
                  idx === 0 ? "text-left" : idx === 6 ? "text-right" : "sm:text-center"
                } ${idx === 3 ? "text-center" : ""}`}
              >
                <p className="font-mono text-[11px] text-muted-foreground">{m.time}</p>
                <p className="mt-0.5 font-medium text-foreground">{m.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Four chronological columns */}
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {chapters.map(({ name, from }, i) => (
            <div key={name} className="border-t border-border pt-5">
              <h3 className="text-base font-medium tracking-tight text-foreground">{name}</h3>
              <ol aria-label={`${name}, Pacific time`} className="mt-4 space-y-3">
                {stamps
                  .filter(({ at }) => at >= from && at < (chapters[i + 1]?.from ?? Infinity))
                  .map(({ at, what }) => (
                    <li key={at} className="grid grid-cols-[4.75rem_minmax(0,1fr)] items-baseline gap-3 text-sm">
                      <span className="font-mono text-xs tabular-nums text-muted-foreground">
                        {clockAt(at).text}
                      </span>
                      <span className="text-foreground/90">{what}</span>
                    </li>
                  ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
