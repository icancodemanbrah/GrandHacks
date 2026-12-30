import { useEffect, useRef } from "react";
import { Copy } from "../components/copy";
import { Skeleton } from "../components/skeleton";
import { copyEmail, email, links, organizers, team, type Organizer, type Panel } from "../content";
import "./team.css";

type Vars = React.CSSProperties;

// how much lower each tag hangs than the shortest: uneven on purpose, so nobody looks ranked
const drops = [0.35, 1, 0, 0.7, 0.2, 0.8, 0.1, 0.95, 0.4];
// The first five hang high and the rest hang low, between them: `slot` counts across in tag widths.
const slotOf = (i: number) => (i < 5 ? i : i - 4.5);
const across = 5.5;
// the cable runs on past the tags to the edges of the screen
const along = (slot: number) => 0.04 + (0.92 * (slot + 0.5)) / across;

function Tag({ person: p }: { person: Organizer }) {
  const tag = (
    <>
      <span className="teamWindow" aria-hidden="true">
        <i className="teamScene teamSunset" />
      </span>
      <span className="teamCard">
        <strong>
          {p.first} <span>{p.last}</span>
        </strong>
        {p.role ? <span>{p.role}</span> : <Skeleton lines={1} />}
        <span className="teamLink">
          {p.linkedin ? (
            <>
              LinkedIn<span className="srOnly">{team.newTab}</span>
            </>
          ) : (
            <Skeleton lines={1} />
          )}
        </span>
      </span>
    </>
  );
  return p.linkedin ? (
    <a className="teamTag" href={p.linkedin} target="_blank" rel="noreferrer">
      {tag}
    </a>
  ) : (
    <div className="teamTag">{tag}</div>
  );
}

// The bridge at night, with everyone's tag hung from its cable. Each tag is a window onto the same
// painting at sunset, lined up with the night behind it. The low ones start out in the fog.
export function Team({ open }: { open: (panel: Panel) => void }) {
  const tags = useRef<HTMLUListElement>(null);
  // Tags light up, or come out of the fog, the first time they're properly on screen, pointed at or
  // tabbed to, and stay that way.
  useEffect(() => {
    const el = tags.current!;
    // the high tags light up as they appear; the fog waits until a tag is well up the screen
    const seers = [
      { which: "li:not([data-low])", when: { threshold: 0.2 } },
      { which: "li[data-low]", when: { threshold: 0.45, rootMargin: "0px 0px -22% 0px" } },
    ].map(({ which, when }) => {
      const see = new IntersectionObserver(
        (all) => all.forEach((e) => e.isIntersecting && e.target.setAttribute("data-seen", "")),
        when,
      );
      el.querySelectorAll(which).forEach((li) => see.observe(li));
      return see;
    });
    const near = (e: Event) => (e.target as Element).closest("li")?.setAttribute("data-seen", "");
    el.addEventListener("pointerover", near);
    el.addEventListener("focusin", near);
    return () => {
      seers.forEach((see) => see.disconnect());
      el.removeEventListener("pointerover", near);
      el.removeEventListener("focusin", near);
    };
  }, []);
  return (
    <section id="team" aria-labelledby="team-title">
      <div className="teamNight" data-tone="night">
        <i className="teamScene" aria-hidden="true" />
        <div className="wrap">
          <h1 className="head" id="team-title">
            {team.title}
          </h1>
          <p className="lead">{team.intro}</p>
          <p className="small teamBacked">{team.backed}</p>
          <div className="teamBridge">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 0Q50 200 100 0" />
            </svg>
            {organizers.slice(5).map((p, i) => (
              <i
                key={p.first}
                className="teamLong"
                aria-hidden="true"
                style={{ "--at": (slotOf(i + 5) + 0.5) / across, "--x": along(slotOf(i + 5)) } as Vars}
              />
            ))}
            <ul ref={tags}>
              {organizers.map((p, i) => {
                const slot = slotOf(i),
                  low = i >= 5;
                return (
                  <li
                    key={i}
                    data-low={low || undefined}
                    style={{ "--x": along(slot), "--drop": drops[i % drops.length], "--late": low ? 0 : i, "--col": slot * 2 } as Vars}
                  >
                    <Tag person={p} />
                    {low && <i className="teamMist" aria-hidden="true" />}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
      <div className="room" data-tone="steel">
        <div className="wrap teamPair">
          <div className="teamStory">
            <h2 className="subhead">{team.storyTitle}</h2>
            {team.story ? (
              <p className="text">{team.story}</p>
            ) : (
              <>
                <p>{team.soon}</p>
                <Skeleton lines={4} />
              </>
            )}
          </div>
          <div className="teamReach">
            <h2 className="subhead">{team.contactTitle}</h2>
            <p className="teamMail">
              <a className="teamEmail" href={links.contact}>
                {email}
              </a>
              <Copy {...copyEmail} />
            </p>
            <button type="button" className="textLink" onClick={() => open("Contact")}>
              {team.form}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
