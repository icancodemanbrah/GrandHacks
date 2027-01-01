import { TopicIcon } from "../components/icons";
import { awards, places, prizes } from "../content";

const rows = [
  { label: prizes.top, list: places, cols: "md:grid-cols-3" },
  { label: prizes.categories, list: awards, cols: "sm:grid-cols-2 lg:grid-cols-4" },
];

export function Prizes() {
  return (
    <section id="prizes" aria-labelledby="prizes-title" className="border-t border-border bg-background text-foreground">
      <div className="page-gutter mx-auto max-w-6xl py-14 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <h2 id="prizes-title" className="section-title">
              {prizes.title}
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground sm:text-lg">{prizes.text}</p>
            {prizes.examples && (
              <p className="mt-2 text-sm text-muted-foreground">{prizes.examplesNote}</p>
            )}
          </div>
          <div className="flex flex-col sm:items-end">
            <span className="text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              {prizes.pool}
            </span>
            <span className="text-sm text-muted-foreground">{prizes.total}</span>
          </div>
        </div>

        <div className="mt-10 space-y-8">
          {rows.map(({ label, list, cols }) => (
            <div key={label}>
              <h3 className="mb-4 text-sm font-medium text-muted-foreground">{label}</h3>
              <ul aria-label={label} className={`grid gap-4 ${cols}`}>
                {list.map((a) => (
                  <li
                    key={a.title}
                    className="sheen-surface flex flex-col justify-between rounded-2xl border border-border bg-card p-6 transition-colors hover:border-highlight/50"
                  >
                    <div>
                      <span className="inline-grid size-10 place-items-center rounded-xl border border-border bg-muted text-foreground">
                        <TopicIcon name={a.icon} className="size-4" />
                      </span>
                      <h4 className="mt-5 text-lg font-medium tracking-tight text-foreground">{a.title}</h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{a.line}</p>
                    </div>

                    <div className="mt-6 border-t border-border pt-4">
                      <strong
                        className={`text-sm font-medium ${
                          a.prize ? "text-foreground" : "text-muted-foreground"
                        }`}
                      >
                        {a.prize || prizes.tba}
                      </strong>
                      {a.items.length > 0 && (
                        <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                          {a.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
