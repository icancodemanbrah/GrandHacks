import { Accent } from "../components/accent";
import { judgeList, judges, type Panel } from "../content";
import "./judges.css";

// Pixel people, 14 x 13, like the icons in components/pixel.tsx but in four tones:
// h hair, f face, n neck, b body. They sit in for judges who haven't been announced.
const people = [
  [
    "....hhhhhh....",
    "...hhhhhhhh...",
    "...hhhhhffh...",
    "...hffffffh...",
    "...ffffffff...",
    "...ffffffff...",
    "....ffffff....",
    ".....nnnn.....",
    "...bbbnnbbb...",
    "..bbbbbbbbbb..",
    ".bbbbbbbbbbbb.",
    ".bbbbbbbbbbbb.",
    ".bbbbbbbbbbbb.",
  ],
  [
    "....hhhhhh....",
    "...hhhhhhhh...",
    "..hhhhhhhhhh..",
    "..hhhffffhhh..",
    "..hhffffffhh..",
    "..hhffffffhh..",
    "..hhffffffhh..",
    "..hhhnnnnhhh..",
    "..hhhbnnbhhh..",
    "..hhbbbbbbhh..",
    ".bbbbbbbbbbbb.",
    ".bbbbbbbbbbbb.",
    ".bbbbbbbbbbbb.",
  ],
  [
    ".....hhhh.....",
    ".....hhhh.....",
    "....hhhhhh....",
    "...hhhhhhhh...",
    "...hhffffhh...",
    "...hffffffh...",
    "...ffffffff...",
    "....ffffff....",
    ".....nnnn.....",
    "...bbbnnbbb...",
    "..bbbbbbbbbb..",
    ".bbbbbbbbbbbb.",
    ".bbbbbbbbbbbb.",
  ],
];
// the one who takes the open seat, with a hand up
const you = [
  "....hhhhhh..ff",
  "...hhhhhhhh.ff",
  "...hhffffhh.bb",
  "...hffffffh.bb",
  "...ffffffff.bb",
  "...ffffffff.bb",
  "....ffffff..bb",
  ".....nnnn..bbb",
  "...bbbnnbbbbb.",
  "..bbbbbbbbbbb.",
  ".bbbbbbbbbbb..",
  ".bbbbbbbbbbb..",
  ".bbbbbbbbbbb..",
];
// an armchair: h leather, b the seams between its back, arms and seat
const chair = [
  "..............",
  "...hhhhhhhh...",
  "..hhhhhhhhhh..",
  "..hhhbhhbhhh..",
  "..hhhbhhbhhh..",
  "..hhhbhhbhhh..",
  "hhhhhbhhbhhhhh",
  "hhbhhbhhbhhbhh",
  "hhbhhbhhbhhbhh",
  "hhbbbbbbbbbbhh",
  "hhbhhhhhhhhbhh",
  "hhbhhhhhhhhbhh",
  "hhbhhhhhhhhbhh",
];

function Figure({ art, className = "" }: { art: string[]; className?: string }) {
  return (
    <svg className={"judgeFigure " + className} viewBox="0 0 14 13" shapeRendering="crispEdges" aria-hidden="true">
      {["h", "f", "n", "b"].map((tone) => (
        <path
          key={tone}
          className={"tone-" + tone}
          d={art.flatMap((row, y) => [...row].map((c, x) => (c === tone ? `M${x} ${y}h1v1h-1z` : ""))).join("")}
        />
      ))}
    </svg>
  );
}

// The judges' table. Each confirmed judge sits behind a name plate that links to their LinkedIn, and
// until there are enough of them, unannounced ones fill the row. The last seat is always open, and the
// front of the table asks who wants it.
export function Judges({ open }: { open: (panel: Panel) => void }) {
  const [before, hours, after] = judges.when;
  const spots = Math.max(0, judges.spots - judgeList.length);
  const seats = judgeList.length + spots + 1;
  // at most six across, split evenly: nine seats sit as 5 and 4 rather than 6 and 3
  const across = Math.ceil(seats / Math.ceil(seats / 6));
  return (
    <section id="judges" className="room judges" data-tone="steel" aria-labelledby="judges-title">
      <div className="wrap">
        <h2 className="head" id="judges-title">
          <Accent parts={judges.title} />
        </h2>
        <ul
          className="judgeSeats"
          aria-label={judges.group}
          style={{ "--wide": across } as React.CSSProperties}
        >
          {judgeList.map((j) => (
            <li key={j.linkedin}>
              <a className="judgeSeat" href={j.linkedin} target="_blank" rel="noreferrer">
                <img src={j.photo} alt="" width={320} height={320} loading="lazy" decoding="async" />
                <span className="judgePlate">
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
              <div className="judgeSeat">
                <Figure art={people[(judgeList.length + i) % people.length]} />
                <span className="judgePlate">{judges.soon}</span>
              </div>
            </li>
          ))}
          {/* the button below says this out loud */}
          <li className="judgeOpen" aria-hidden="true">
            <div className="judgeSeat">
              <span className="judgeChair">
                <Figure art={chair} />
                <Figure art={you} className="judgeYou" />
              </span>
              <span className="judgePlate">{judges.seat}</span>
            </div>
          </li>
        </ul>
      </div>
      <div className="judgesTable">
        <div className="wrap judgesAsk">
          <div className="judgesPitch">
            <p className="subhead">{judges.ask}</p>
            <p>
              {before}
              <strong>{hours}</strong>
              {after}
            </p>
          </div>
          <button type="button" className="btn judgesCta" onClick={() => open("Judging")}>
            {judges.cta} <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
