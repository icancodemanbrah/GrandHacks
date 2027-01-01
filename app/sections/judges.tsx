import { ArrowRightIcon, ArrowUpRightIcon, TopicIcon } from "../components/icons";
import { Skeleton } from "../components/skeleton";
import { judgeList, judges, type Panel } from "../content";

export function Judges({ open }: { open: (panel: Panel) => void }) {
  const [before, hours, after] = judges.when;
  const soon = judges.more ? 5 - (judgeList.length % 6) : 0;

  return (
    <section id="judges" aria-labelledby="judges-title" className="border-t border-border bg-background text-foreground">
      <div className="page-gutter mx-auto max-w-6xl py-14 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <h2 id="judges-title" className="section-title">
              {judges.title}
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground sm:text-lg">
              {judges.ask} {before}
              <strong className="font-medium text-foreground">{hours}</strong>
              {after}
            </p>
          </div>
          <button
            type="button"
            onClick={() => open("Judging")}
            className="pressable inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border px-5 text-sm font-medium text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            {judges.cta}
            <ArrowRightIcon className="size-4" />
          </button>
        </div>

        <ul aria-label={judges.group} className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {judgeList.map((j) => (
            <li key={j.linkedin}>
              <a
                href={j.linkedin}
                target="_blank"
                rel="noreferrer"
                className="sheen-surface group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-highlight/50"
              >
                <img
                  src={j.photo}
                  alt=""
                  width={64}
                  height={64}
                  loading="lazy"
                  decoding="async"
                  className="size-16 shrink-0 rounded-xl border border-border object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <strong className="truncate text-base font-medium text-foreground">{j.name}</strong>
                    <ArrowUpRightIcon className="size-4 shrink-0 text-muted-foreground group-hover:text-foreground" />
                  </div>
                  <p className="truncate text-sm text-muted-foreground">{j.role}</p>
                  <p className="truncate text-xs text-muted-foreground/80">{j.company}</p>
                  <span className="sr-only">
                    {judges.linkedin}
                    {judges.newTab}
                  </span>
                </div>
              </a>
            </li>
          ))}

          {Array.from({ length: soon }, (_, i) => (
            <li
              key={"soon" + i}
              aria-hidden={i > 0 || undefined}
              className="flex items-center gap-4 rounded-2xl border border-border bg-card/60 p-5"
            >
              <span
                aria-hidden="true"
                className="inline-grid size-14 shrink-0 place-items-center rounded-xl border border-border bg-muted text-muted-foreground/70"
              >
                <TopicIcon name="solo" className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <strong className="block text-sm font-medium text-muted-foreground">{judges.soon}</strong>
                <Skeleton lines={2} className="max-w-36" />
              </div>
            </li>
          ))}

          <li aria-hidden="true">
            <button
              type="button"
              tabIndex={-1}
              onClick={() => open("Judging")}
              className="pressable group flex h-full w-full items-center gap-4 rounded-2xl border border-dashed border-highlight/40 bg-highlight/[0.04] p-5 text-left transition-colors hover:border-highlight hover:bg-highlight/[0.08]"
            >
              <span className="inline-grid size-14 shrink-0 place-items-center rounded-xl border border-highlight/30 bg-background text-highlight">
                <TopicIcon name="star" className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <strong className="block text-base font-medium text-foreground">{judges.seat}</strong>
                <span className="mt-0.5 inline-flex items-center gap-1 text-sm text-highlight">
                  {judges.cta}
                  <ArrowRightIcon className="size-3.5" />
                </span>
              </div>
            </button>
          </li>
        </ul>
      </div>
    </section>
  );
}
