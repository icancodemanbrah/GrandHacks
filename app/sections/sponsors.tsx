import { Accent } from "../components/accent";
import { Pixel, type IconName } from "../components/pixel";
import { benefits, sponsorList, sponsors, tiers, type Panel } from "../content";
import "./sponsors.css";

// the stand-in logos that drop into the open spots
const marks: IconName[] = ["bulb", "chip", "rocket", "heart", "game", "star"];

// what cash tiers get, smallest first, as in the prospectus
const cash = tiers.filter((t) => t.name !== "Bridge Builders").reverse();

export const listOf = (items: string[]) => new Intl.ListFormat("en", { type: "conjunction" }).format(items);

export function Sponsors({
  picks,
  setPicks,
  open,
}: {
  picks: string[];
  setPicks: (next: (was: string[]) => string[]) => void;
  open: (panel: Panel) => void;
}) {
  const toggle = (chip: string) =>
    // kept in the order the chips are shown, whatever order they were pressed in
    setPicks((was) => sponsors.chips.filter((c) => (c === chip ? !was.includes(c) : was.includes(c))));
  // every open spot on the wall gets the next stand-in logo and the next beat in the stagger
  let spot = 0;
  return (
    <section id="sponsors" className="room sponsors" data-tone="steel" aria-labelledby="sponsors-title">
      <div className="wrap sponsorsGrid">
        <div className="sponsorsHead">
          <h2 className="head" id="sponsors-title">
            <Accent parts={sponsors.title} />
          </h2>
          <p className="text">{sponsors.text}</p>
          <p className="text small">{sponsors.nonprofit}</p>
        </div>
        <a className="prospectus" href={sponsors.prospectusFile} target="_blank" rel="noreferrer">
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M4 1.5h5.5L13 5v9.5H4z M9.5 1.5V5H13 M6.5 8.5h4 M6.5 11h4" />
          </svg>
          {sponsors.prospectus}
          <span className="srOnly"> (PDF, opens in a new tab)</span>
        </a>

        {/* The wall: one row per tier, biggest first, each spot smaller than the tier above. */}
        <div className="wall" role="group" aria-label={sponsors.tiersLabel}>
          {tiers.map((t, rank) => {
            const signed = sponsorList.filter((s) => s.tier === t.name),
              left = Math.max(0, t.spots - signed.length),
              id = "tier-" + rank;
            return (
              <div key={t.name} className="tier" data-rank={rank}>
                <h3 className="tierHead" id={id}>
                  <span className="tierName">{t.name}</span>
                  <span className="tierPrice">{t.price}</span>
                  <span className="tierRule" aria-hidden="true" />
                  <span className="tierPerk">{t.perk}</span>
                </h3>
                <ul className="tierSpots" aria-labelledby={id}>
                  {signed.map((s) => {
                    const face = (
                      <>
                        {s.logo && <img src={s.logo} alt={`${s.name} logo`} loading="lazy" decoding="async" />}
                        {s.name}
                      </>
                    );
                    return (
                      <li key={s.name} className="sponsor">
                        {s.url ? (
                          <a href={s.url} target="_blank" rel="noreferrer">
                            {face}
                          </a>
                        ) : (
                          <span>{face}</span>
                        )}
                      </li>
                    );
                  })}
                  {left > 0 && <li className="srOnly">{sponsors.openSpots}</li>}
                  {Array.from({ length: left }, (_, i) => {
                    const n = spot++;
                    return (
                      <li key={"open" + i} className="openSpot" aria-hidden="true" style={{ "--i": n } as React.CSSProperties}>
                        <span className="slotText">{sponsors.open}</span>
                        <span className="slotLogo">
                          <Pixel name={marks[n % marks.length]} />
                          <i />
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>

        <details className="compare">
          <summary>{sponsors.compare}</summary>
          <table>
            <thead>
              <tr>
                <th scope="col">{sponsors.benefit}</th>
                {cash.map((t) => (
                  <th key={t.name} scope="col">
                    {t.name}
                    <span>{t.price}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {benefits.map((b) => (
                <tr key={b.what}>
                  <th scope="row">{b.what}</th>
                  {cash.map((t, i) => {
                    const has = i >= cash.findIndex((c) => c.name === b.from);
                    return (
                      <td key={t.name}>
                        {has && b.amount?.[t.name] ? (
                          b.amount[t.name]
                        ) : (
                          <>
                            {has && (
                              <svg viewBox="0 0 16 16" aria-hidden="true">
                                <path d="M3 8.5 6.5 12 13 4.5" />
                              </svg>
                            )}
                            <span className="srOnly">{has ? sponsors.yes : sponsors.no}</span>
                          </>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          <p>{sponsors.inKind}</p>
          <p>{sponsors.minors}</p>
        </details>

        {/* the way in, as the wall's last row: pick what to support, then reach out */}
        <div className="sponsorPick">
          <div className="pickChoose" role="group" aria-labelledby="sponsor-ask">
            <h3 className="subhead" id="sponsor-ask">
              {sponsors.ask}
            </h3>
            <div className="chips">
              {sponsors.chips.map((c) => (
                <button key={c} type="button" className="chip" aria-pressed={picks.includes(c)} onClick={() => toggle(c)}>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path className="chipPlus" d="M8 3v10M3 8h10" />
                    <path className="chipTick" d="M3 8.5 6.5 12 13 4.5" />
                  </svg>
                  {c}
                </button>
              ))}
            </div>
            <p className="chipSum" role="status">
              {sponsors.picked}
              <strong>{picks.length ? listOf(picks) : sponsors.none}</strong>
            </p>
          </div>
          <div className="pickSend">
            <button type="button" className="btn sponsorCta" onClick={() => open("Sponsorship")}>
              {sponsors.cta}
              <span aria-hidden="true">→</span>
            </button>
            <p className="pickNote">{sponsors.custom}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
