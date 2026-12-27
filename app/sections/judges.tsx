import { judgeList, judges, type Panel } from "../content";
import "./judges.css";

// Pixel people, 14 x 13, like the icons in components/pixel.tsx but in a few tones: h hair, f and d
// faces, n and m their necks, b and c clothes, s a headscarf. They sit in for judges who haven't been announced.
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
    "...hhhhhhhh...",
    "..hhhhhhhhhh..",
    ".hhhhhhhhhhhh.",
    ".hhhddddddhhh.",
    ".hhddddddddhh.",
    ".hhddddddddhh.",
    "..h.dddddd.h..",
    ".....mmmm.....",
    "...cccmmccc...",
    "..cccccccccc..",
    ".cccccccccccc.",
    ".cccccccccccc.",
    ".cccccccccccc.",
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
    "..............",
    "....dddddd....",
    "...dddddddd...",
    "...dddddddd...",
    "...dddddddd...",
    "...hddddddh...",
    "...hhhddhhh...",
    "....hhhhhh....",
    "...ccchhccc...",
    "..cccccccccc..",
    ".cccccccccccc.",
    ".cccccccccccc.",
    ".cccccccccccc.",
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
  [
    "....ssssss....",
    "...ssssssss...",
    "..ssssssssss..",
    "..sssddddsss..",
    "..ssddddddss..",
    "..ssddddddss..",
    "..ssddddddss..",
    "..sssddddsss..",
    "...ssssssss...",
    "..cssssssssc..",
    ".cccssssssccc.",
    ".cccccssccccc.",
    ".cccccccccccc.",
  ],
  [
    "....hhhhhh....",
    "...hhhhhhhh...",
    "...hhhhhhhhh..",
    "...hffffffhhh.",
    "...ffffffffhh.",
    "...ffffffffhh.",
    "....ffffff.hh.",
    ".....nnnn.....",
    "...cccnnccc...",
    "..cccccccccc..",
    ".cccccccccccc.",
    ".cccccccccccc.",
    ".cccccccccccc.",
  ],
  [
    "..............",
    "....hhhhhh....",
    "...hhhhhhhh...",
    "..hhhhhhhhhh..",
    "..hhhhddddhh..",
    "..hhddddddhh..",
    "..hhddddddhh..",
    "..hh.dddd.hh..",
    ".....mmmm.....",
    "...bbbmmbbb...",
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

// `count` people side by side, starting from the `first`. Their clothes carry on down for `deep` more
// pixels, behind whoever or whatever is in front of them.
const bench = (first: number, count: number, deep: number) =>
  Array.from({ length: 13 + deep }, (_, y) =>
    Array.from({ length: count }, (_, i) => people[(first + i) % people.length][Math.min(y, 12)]).join(""),
  );
// Longer than any screen is wide, and cut off at its edges.
const back = bench(3, 24, 15),
  left = bench(0, 12, 8),
  right = bench(5, 12, 8);

function Figure({ art, className = "" }: { art: string[]; className?: string }) {
  const wide = art[0].length;
  return (
    <svg
      className={"judgeFigure " + className}
      viewBox={`0 0 ${wide} ${art.length}`}
      style={{ "--w": wide, "--h": art.length } as React.CSSProperties}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {[..."hfdnmbcs"].map((tone) => (
        <path
          key={tone}
          className={"tone-" + tone}
          d={art
            .flatMap((row, y) =>
              [...row.matchAll(new RegExp(tone + "+", "g"))].map((m) => `M${m.index} ${y}h${m[0].length}v1h-${m[0].length}z`),
            )
            .join("")}
        />
      ))}
    </svg>
  );
}

// The judges' table. Two rows of people run off both sides of the screen, standing in for judges who
// haven't been announced. The open seat is in the middle of the front row, and confirmed judges sit
// down beside it, each behind a name plate that links to their LinkedIn. The front of the table asks
// who wants the seat.
export function Judges({ open }: { open: (panel: Panel) => void }) {
  const [before, hours, after] = judges.when;
  return (
    <section id="judges" className="room judges" data-tone="steel" aria-labelledby="judges-title">
      <div className="wrap">
        <h2 className="head" id="judges-title">
          {judges.title}
        </h2>
        {judges.more && <p className="text judgesSoon">{judges.soon}</p>}
      </div>
      <div className="judgesPanel">
        {judges.more && <Figure art={back} className="judgesBack" />}
        <div className="judgesSide">{judges.more && <Figure art={left} />}</div>
        {/* nothing to read in it until someone is confirmed: the button below says the open seat out loud */}
        <ul className="judgeSeats" aria-label={judges.group} aria-hidden={judgeList.length === 0 || undefined}>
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
        <div className="judgesSide">{judges.more && <Figure art={right} />}</div>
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
