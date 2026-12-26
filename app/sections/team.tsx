import { Accent } from "../components/accent";
import { Skeleton } from "../components/skeleton";
import { email, links, organizers, team, type Panel } from "../content";
import "./team.css";

// The bridge at night, with everyone's tag hung from its cable. Each tag is a window onto the same
// painting at sunset, lined up with the night behind it.
export function Team({ open }: { open: (panel: Panel) => void }) {
  return (
    <section id="team" aria-labelledby="team-title">
      <div className="teamNight" data-tone="night">
        <i className="teamScene" aria-hidden="true" />
        <div className="wrap">
          <h1 className="head" id="team-title">
            <Accent parts={team.title} />
          </h1>
          <p className="lead">{team.intro}</p>
          <div className="teamBridge" style={{ "--n": organizers.length } as React.CSSProperties}>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 0Q50 200 100 0" />
            </svg>
            <ul>
              {organizers.map((p, i) => {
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
                      {p.linkedin && (
                        <span className="teamLink">
                          LinkedIn<span className="srOnly">{team.newTab}</span>
                        </span>
                      )}
                    </span>
                  </>
                );
                return (
                  <li key={p.first + p.last} style={{ "--i": i } as React.CSSProperties}>
                    {p.linkedin ? (
                      <a className="teamTag" href={p.linkedin} target="_blank" rel="noreferrer">
                        {tag}
                      </a>
                    ) : (
                      <div className="teamTag">{tag}</div>
                    )}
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
