import { CountUp } from "../components/count-up";
import { Hang } from "../components/hang";
import { TopicIcon } from "../components/icons";
import { NameTag } from "../components/name-tag";
import { about, type Story, type Tell } from "../content";

export function About({ story, tell }: { story: Story; tell: Tell }) {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-background text-foreground">
      <div className="page-gutter mx-auto max-w-6xl pt-10 pb-14 sm:pt-14 sm:pb-20">
        <div className="grid items-start gap-10 md:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16">
          <div>
            <h2 id="about-title" className="section-title max-w-2xl">
              {about.title}
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground sm:text-lg">
              {about.lead}
            </p>

            <ol className="mt-10 grid gap-x-8 gap-y-7 border-t border-border pt-8 sm:grid-cols-2">
              {about.steps.map((s, i) => (
                <li key={s.title} className="flex flex-col gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-grid size-8 place-items-center rounded-lg border border-border bg-muted text-foreground">
                      <TopicIcon name={s.icon} className="size-4" />
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                  </div>
                  <h3 className="text-base font-medium tracking-tight text-foreground sm:text-lg">
                    {s.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                    {s.line}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex flex-col items-center md:pt-2">
            <Hang>
              <NameTag id="tag-in" story={story} tell={tell} />
            </Hang>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Type your name or drag the badge
            </p>
          </div>
        </div>

        {/* Hairline stats bar */}
        <ul className="mt-14 grid grid-cols-2 gap-6 border-t border-border pt-8 sm:grid-cols-3 lg:grid-cols-5">
          {about.stats.map(([n, label]) => (
            <li key={label} className="flex flex-col gap-1">
              <strong className="text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
                <CountUp text={n} />
              </strong>
              <span className="text-sm text-muted-foreground">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
