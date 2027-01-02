import { Copy } from "../components/copy";
import { ArrowRightIcon, ArrowUpRightIcon } from "../components/icons";
import { Skeleton } from "../components/skeleton";
import { copyEmail, email, links, organizers, team, type Organizer, type Panel } from "../content";

function initialsOf(p: Organizer) {
  return `${p.first[0] ?? ""}${p.last?.[0] ?? ""}`.toUpperCase();
}

function OrganizerCard({ person: p }: { person: Organizer }) {
  const fullName = [p.first, p.last].filter(Boolean).join(" ");
  const content = (
    <>
      <span
        aria-hidden="true"
        className="inline-grid size-11 shrink-0 place-items-center rounded-xl border border-border bg-muted font-mono text-xs font-medium text-foreground"
      >
        {initialsOf(p)}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <strong className="truncate text-base font-medium tracking-tight text-foreground">
            {fullName}
          </strong>
          {p.linkedin && (
            <ArrowUpRightIcon className="size-4 shrink-0 text-muted-foreground group-hover:text-foreground" />
          )}
        </div>
        {p.role ? (
          <p className="mt-0.5 text-sm text-muted-foreground">{p.role}</p>
        ) : (
          <Skeleton lines={1} className="mt-2 max-w-24" />
        )}
        {p.linkedin && (
          <span className="mt-2 inline-block text-xs text-muted-foreground group-hover:text-highlight">
            LinkedIn
            <span className="sr-only">{team.newTab}</span>
          </span>
        )}
      </div>
    </>
  );

  if (p.linkedin) {
    return (
      <a
        href={p.linkedin}
        target="_blank"
        rel="noreferrer"
        className="sheen-surface group flex h-full items-start gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-highlight/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      >
        {content}
      </a>
    );
  }

  return (
    <div className="flex h-full items-start gap-4 rounded-2xl border border-border bg-card p-5">
      {content}
    </div>
  );
}

export function Team({ open }: { open: (panel: Panel) => void }) {
  return (
    <section id="team" aria-labelledby="team-title" className="bg-background pt-24 pb-16 text-foreground sm:pt-28 sm:pb-24">
      <div className="page-gutter mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <h1
            id="team-title"
            className="text-4xl font-medium tracking-[-0.035em] text-foreground sm:text-5xl"
          >
            {team.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{team.intro}</p>
          <p className="mt-3 text-sm text-muted-foreground">{team.backed}</p>
        </div>

        <div className="horizon-rim mt-10 opacity-80" aria-hidden="true" />

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {organizers.map((p) => (
            <li key={`${p.first}-${p.last ?? ""}`}>
              <OrganizerCard person={p} />
            </li>
          ))}
        </ul>

        <div className="mt-16 grid gap-10 border-t border-border pt-12 md:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="section-title">{team.storyTitle}</h2>
            {team.story ? (
              <p className="mt-4 leading-relaxed text-muted-foreground sm:text-lg">{team.story}</p>
            ) : (
              <div className="mt-4 space-y-4">
                <p className="leading-relaxed text-muted-foreground">{team.soon}</p>
                <Skeleton lines={4} className="max-w-md" />
              </div>
            )}
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 sm:p-8">
            <div>
              <h2 className="text-xl font-medium tracking-tight text-foreground sm:text-2xl">
                {team.contactTitle}
              </h2>
              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <a
                  href={links.contact}
                  className="soft-underline text-lg font-medium tracking-tight text-foreground sm:text-xl"
                >
                  {email}
                </a>
                <Copy {...copyEmail} />
              </div>
            </div>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => open("Contact")}
                className="pressable inline-flex min-h-11 items-center gap-1.5 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground hover:opacity-90"
              >
                {team.form}
                <ArrowRightIcon className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
