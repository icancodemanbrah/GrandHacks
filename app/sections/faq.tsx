import { ChevronDownIcon } from "../components/icons";
import { questions, type Panel } from "../content";

export function FAQ({ open }: { open: (panel: Panel) => void }) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-t border-border bg-background text-foreground">
      <div className="page-gutter mx-auto max-w-6xl py-14 sm:py-20">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-16">
          <div>
            <h2 id="faq-title" className="section-title">
              {questions.title}
            </h2>
            <p className="mt-3 max-w-md leading-relaxed text-muted-foreground sm:text-lg">
              {questions.text}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="/parents/"
                className="pressable inline-flex min-h-11 items-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                {questions.parents}
              </a>
              <button
                type="button"
                onClick={() => open("Contact")}
                className="pressable inline-flex min-h-11 items-center rounded-full border border-border px-5 text-sm font-medium text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                {questions.contact}
              </button>
            </div>
          </div>

          <Asks rows={questions.rows} />
        </div>
      </div>
    </section>
  );
}

export function Asks({ rows, className = "" }: { rows: [string, string][]; className?: string }) {
  return (
    <div className={`divide-y divide-border border-y border-border ${className}`.trim()}>
      {rows.map(([q, a]) => (
        <details key={q} className="group py-1">
          <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-3 text-base font-medium tracking-tight text-foreground select-none sm:text-lg">
            <span>{q}</span>
            <ChevronDownIcon className="accordion-chevron size-4 shrink-0 text-muted-foreground transition-transform duration-200" />
          </summary>
          <div className="pb-5 pr-8 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>{a}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
