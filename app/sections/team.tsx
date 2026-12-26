import { useEffect, useRef } from "react";
import { Accent } from "../components/accent";
import { Skeleton } from "../components/skeleton";
import { email, links, organizers, team, type Organizer, type Panel } from "../content";
import "./team.css";

export type Look = "spans" | "walk" | "fog";
type Open = (panel: Panel) => void;
type Vars = React.CSSProperties;

const first = organizers.slice(0, 5),
  rest = organizers.slice(5);
// how much lower each tag hangs than the shortest: uneven on purpose, so nobody looks ranked
const drops = [0.35, 1, 0, 0.7, 0.2, 0.8, 0.1, 0.95, 0.4, 0, 0.6];
// a row of tags leaves the ends of its cable free
const along = (i: number, n: number) => 0.04 + (0.92 * (i + 0.5)) / n;

const Window = () => (
  <span className="teamWindow" aria-hidden="true">
    <i className="teamScene teamSunset" />
  </span>
);

function Tag({ person: p }: { person: Organizer }) {
  const tag = (
    <>
      <Window />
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

// The last tag is blank, for whoever's reading.
const You = ({ open }: { open: Open }) => (
  <button type="button" className="teamTag teamYou" onClick={() => open("Registration")}>
    <span className="teamWindow" aria-hidden="true" />
    <span className="teamCard">
      <strong>
        {team.you.first} <span>{team.you.last}</span>
      </strong>
      <span>{team.you.line}</span>
      <span className="teamLink">{team.you.cta}</span>
    </span>
  </button>
);

const Cable = ({ d = "M0 0Q50 200 100 0", width = 100 }: { d?: string; width?: number }) => (
  <svg viewBox={`0 0 ${width} 100`} preserveAspectRatio="none" aria-hidden="true">
    <path d={d} />
  </svg>
);

const Head = () => (
  <div className="wrap">
    <h1 className="head" id="team-title">
      <Accent parts={team.title} />
    </h1>
    <p className="lead">{team.intro}</p>
    <p className="small teamBacked">{team.backed}</p>
  </div>
);

// 1. Five on the first cable, and the rest on a second one further down.
const Spans = ({ open }: { open: Open }) => (
  <>
    <Head />
    <div className="wrap">
      {[first, rest].map((row, r) => {
        const n = row.length + r;
        return (
          <div key={r} className="teamBridge" style={{ "--n": n } as Vars}>
            <Cable />
            <ul>
              {Array.from({ length: n }, (_, i) => (
                <li key={i} style={{ "--x": along(i, n), "--drop": drops[r * 5 + i], "--late": i } as Vars}>
                  {row[i] ? <Tag person={row[i]} /> : <You open={open} />}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  </>
);

// 2. The section stays put while the page scrolls, and the scroll moves the cable along instead.
function Walk({ open }: { open: Open }) {
  const track = useRef<HTMLDivElement>(null);
  const n = organizers.length + 1;
  useEffect(() => {
    const el = track.current!,
      night = el.closest<HTMLElement>(".teamNight")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const move = () => {
      const room = night.offsetHeight - innerHeight,
        far = el.offsetWidth - document.documentElement.clientWidth;
      const at = Math.min(1, Math.max(0, -night.getBoundingClientRect().top / room));
      el.style.setProperty("--slide", still.matches ? "0px" : `${-at * far}px`);
    };
    // Tabbing to a tag that's off to the side walks there.
    const reach = (e: FocusEvent) => {
      const tag = e.target as HTMLElement;
      if (still.matches || !tag.matches(":focus-visible")) return;
      const li = tag.closest("li")!,
        view = document.documentElement.clientWidth;
      const at = (li.offsetLeft + li.offsetWidth / 2 - view / 2) / (el.offsetWidth - view);
      scrollTo({
        top: night.offsetTop + Math.min(1, Math.max(0, at)) * (night.offsetHeight - innerHeight),
        behavior: "instant",
      });
    };
    move();
    addEventListener("scroll", move, { passive: true });
    addEventListener("resize", move);
    el.addEventListener("focusin", reach);
    return () => {
      removeEventListener("scroll", move);
      removeEventListener("resize", move);
      el.removeEventListener("focusin", reach);
    };
  }, []);
  return (
    <div className="teamWalkView">
      <Head />
      <div className="teamBridge" ref={track}>
        <Cable d="M0 0Q50 200 100 0Q150 200 200 0" width={200} />
        <ul>
          {Array.from({ length: n }, (_, i) => (
            <li key={i} style={{ "--x": (((i + 0.5) / n) * 2) % 1, "--drop": drops[i], "--late": i < 5 ? i : 0 } as Vars}>
              {organizers[i] ? <Tag person={organizers[i]} /> : <You open={open} />}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// 3. One cable. Half the tags hang low, in the fog, between the strings of the others.
const Fog = ({ open }: { open: Open }) => (
  <>
    <Head />
    <div className="wrap">
      <div className="teamBridge">
        <Cable />
        {rest.map((p, i) => (
          <i
            key={p.first}
            className="teamLong"
            aria-hidden="true"
            style={{ "--at": (i + 1) / 6, "--x": along(i + 0.5, 6) } as Vars}
          />
        ))}
        <ul>
          {[...first, ...rest, null].map((p, i) => {
            const low = i >= 5 && i < 10,
              slot = low ? i - 5 + 0.5 : i === 10 ? 5 : i;
            return (
              <li
                key={i}
                data-low={low || undefined}
                style={{ "--x": along(slot, 6), "--drop": drops[i], "--late": low ? 0 : slot, "--col": slot * 2 } as Vars}
              >
                {p ? <Tag person={p} /> : <You open={open} />}
                {low && <i className="teamMist" aria-hidden="true" />}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  </>
);

// The bridge at night, with everyone's tag hung from its cable. Each tag is a window onto the same
// painting at sunset, lined up with the night behind it.
export function Team({ look, open }: { look: Look; open: Open }) {
  const night = useRef<HTMLDivElement>(null);
  // Tags light up, or come out of the fog, the first time they're properly on screen, pointed at or
  // tabbed to, and stay that way.
  useEffect(() => {
    const see = new IntersectionObserver(
      (all) =>
        all.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.setAttribute("data-seen", "");
          see.unobserve(e.target);
        }),
      { threshold: 0.45, rootMargin: look === "fog" ? "0px 0px -22% 0px" : "0px" },
    );
    const el = night.current!;
    el.querySelectorAll("li").forEach((li) => see.observe(li));
    const near = (e: Event) => (e.target as Element).closest("li")?.setAttribute("data-seen", "");
    el.addEventListener("pointerover", near);
    el.addEventListener("focusin", near);
    return () => {
      see.disconnect();
      el.removeEventListener("pointerover", near);
      el.removeEventListener("focusin", near);
    };
  }, [look]);
  const Look = { spans: Spans, walk: Walk, fog: Fog }[look];
  return (
    <section id="team" aria-labelledby="team-title">
      <div
        ref={night}
        className={"teamNight " + { spans: "teamSpans", walk: "teamWalk", fog: "teamFog" }[look]}
        data-tone="night"
        style={{ "--n": organizers.length + 1 } as Vars}
      >
        <i className="teamScene" aria-hidden="true" />
        <Look open={open} />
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
            <a className="teamEmail" href={links.contact}>
              {email}
            </a>
            <button type="button" className="textLink" onClick={() => open("Contact")}>
              {team.form}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
