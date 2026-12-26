import { Accent } from "../components/accent";
import { judgeList, judges, type Panel } from "../content";
import "./judges.css";

// One compact card per confirmed judge, each a link to their LinkedIn. Until there are enough of
// them, open spots fill the row, and the last card is always the ask to judge.
export function Judges({ open }: { open: (panel: Panel) => void }) {
  const spots = Math.max(0, judges.spots - judgeList.length);
  return (
    <section id="judges" className="room judges" data-tone="sky" aria-labelledby="judges-title">
      <div className="wrap">
        <h2 className="head" id="judges-title">
          <Accent parts={judges.title} />
        </h2>
        <p className="text judgesText">{judges.text}</p>
        <ul className="judgeCards" aria-label={judges.group}>
          {judgeList.map((j) => (
            <li key={j.linkedin}>
              <a className="judgeCard" href={j.linkedin} target="_blank" rel="noreferrer">
                <img src={j.photo} alt={`Photo of ${j.name}`} width={160} height={160} loading="lazy" decoding="async" />
                <span>
                  <strong>{j.name}</strong>
                  <span className="judgeLine">{j.line}</span>
                  <span className="srOnly">{judges.linkedin}</span>
                </span>
              </a>
            </li>
          ))}
          {Array.from({ length: spots }, (_, i) => (
            // read once: the rest only fill out the row
            <li key={"spot" + i} className="judgeSpot" aria-hidden={i > 0 || undefined}>
              <span className="judgeFace" aria-hidden="true" />
              <span>{judges.soon}</span>
            </li>
          ))}
          <li>
            <button type="button" className="judgeAsk" onClick={() => open("Judging")}>
              <span className="judgeFace judgePlus" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M8 3v10M3 8h10" />
                </svg>
              </span>
              <span>
                <span className="judgeLine">{judges.ask}</span>
                <strong>
                  {judges.cta} <span aria-hidden="true">→</span>
                </strong>
              </span>
            </button>
          </li>
        </ul>
      </div>
    </section>
  );
}
