import { Accent } from "../components/accent";
import { Mark } from "../components/pixel";
import { Skeleton } from "../components/skeleton";
import { email, links, organizers, team, type Organizer, type Panel } from "../content";
import "./team.css";

export type Look = "tags" | "lineup" | "list";
type Open = (panel: Panel) => void;

const Role = ({ person }: { person: Organizer }) =>
  person.role ? <span>{person.role}</span> : <Skeleton lines={1} />;

const Head = () => (
  <div className="teamHead">
    <h1 className="head" id="team-title">
      <Accent parts={team.title} />
    </h1>
    <p className="lead">{team.intro}</p>
  </div>
);

const Story = () => (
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
);

const Reach = ({ open }: { open: Open }) => (
  <div className="teamReach">
    <h2 className="subhead">{team.contactTitle}</h2>
    <a className="teamEmail" href={links.contact}>
      {email}
    </a>
    <button type="button" className="textLink" onClick={() => open("Contact")}>
      {team.form}
    </button>
  </div>
);

// 1. Everyone's name tag from the home page, hung up in rows.
function Tags({ open }: { open: Open }) {
  return (
    <section id="team" className="room teamPage" data-tone="deep" aria-labelledby="team-title">
      <div className="wrap">
        <Head />
        <ul className="teamTags">
          {organizers.map((p) => (
            <li key={p.linkedin}>
              <a href={p.linkedin} target="_blank" rel="noreferrer">
                <i className="teamStrap" aria-hidden="true" />
                <i className="clip" aria-hidden="true" />
                <span className="tag">
                  <span className="tagTop" aria-hidden="true">
                    <span className="tagSlot" />
                    <Mark className="tagLogo" />
                  </span>
                  <span className="teamName">
                    <strong>{p.first}</strong> <span>{p.last}</span>
                    <Role person={p} />
                  </span>
                  <span className="tagStrip">
                    LinkedIn<span className="srOnly">{team.newTab}</span>
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="teamPair">
          <Story />
          <Reach open={open} />
        </div>
      </div>
    </section>
  );
}

// 2. A concert bill: the names in the poster face over the bridge at night.
function Lineup({ open }: { open: Open }) {
  return (
    <section id="team" className="teamPage teamLineup" aria-labelledby="team-title">
      <div className="teamBill" data-tone="night">
        <picture aria-hidden="true">
          <source media="(max-width: 720px)" srcSet="/media/bridge-night-tall.webp" />
          <img src="/media/bridge-night.webp" alt="" />
        </picture>
        <div className="wrap">
          <Head />
          <ul>
            {organizers.map((p) => (
              <li key={p.linkedin}>
                <a href={p.linkedin} target="_blank" rel="noreferrer">
                  <strong>
                    {p.first} {p.last}
                  </strong>
                  <span className="teamGo">
                    LinkedIn<span className="srOnly">{team.newTab}</span>
                  </span>
                </a>
                <Role person={p} />
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="room" data-tone="steel">
        <div className="wrap teamPair">
          <Story />
          <Reach open={open} />
        </div>
      </div>
    </section>
  );
}

// 3. The parents page's calm: the story beside a plain list of people.
function List({ open }: { open: Open }) {
  return (
    <section id="team" className="room teamPage teamList" data-tone="fog" aria-labelledby="team-title">
      <div className="wrap teamColumns">
        <div className="teamSide">
          <Head />
          <Story />
        </div>
        <ul>
          {organizers.map((p) => (
            <li key={p.linkedin}>
              <a href={p.linkedin} target="_blank" rel="noreferrer">
                <span className="skel teamFace" aria-hidden="true">
                  <i />
                </span>
                <span className="teamWho">
                  <strong>
                    {p.first} {p.last}
                  </strong>
                  <Role person={p} />
                </span>
                <span className="teamGo">
                  LinkedIn<span className="srOnly">{team.newTab}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <Reach open={open} />
      </div>
    </section>
  );
}

export function Team({ look, open }: { look: Look; open: Open }) {
  return look === "tags" ? <Tags open={open} /> : look === "lineup" ? <Lineup open={open} /> : <List open={open} />;
}
