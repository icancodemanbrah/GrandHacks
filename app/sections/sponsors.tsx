import { benefits, sponsorList, sponsors, tiers, type Panel } from "../content";
import "./sponsors.css";

// what cash tiers get, smallest first, as in the prospectus
const cash = tiers.filter((t) => t.name !== "Bridge Builders").reverse();

// each tier with its signed sponsors, and the open spots left in its last row
const wall = tiers.map((t) => {
  const signed = sponsorList.filter((s) => s.tier === t.name);
  return { ...t, signed, left: Math.max(1, Math.ceil(signed.length / t.spots)) * t.spots - signed.length };
});

// Logos come in every shape, so each is drawn to cover about the same area: the wider it is, the wider
// it's drawn, by the square root of its proportions. The rest is `.face img` in the CSS.
const fit = (img: HTMLImageElement | null) => {
  if (img?.naturalHeight) img.style.setProperty("--wide", String(Math.sqrt(img.naturalWidth / img.naturalHeight)));
};

export function Sponsors({ open }: { open: (panel: Panel) => void }) {
  return (
    <section id="sponsors" className="room sponsors" data-tone="deep" aria-labelledby="sponsors-title">
      <div className="wrap">
        <div className="sponsorsScreen">
          <div className="sponsorsHead">
            <h2 className="head" id="sponsors-title">
              {sponsors.title}
            </h2>
            <p className="text">{sponsors.text}</p>
          </div>
          <div className="sponsorActs">
            <button
              type="button"
              className="btn"
              onClick={(e) => {
                // Closing the form puts the focus back where it was, and Safari doesn't focus a button that's clicked.
                e.currentTarget.focus({ preventScroll: true });
                open("Sponsorship");
              }}
            >
              {sponsors.cta}
            </button>
            <a className="textLink" href={sponsors.prospectusFile} target="_blank" rel="noreferrer">
              {sponsors.prospectus}
              <span className="srOnly"> (PDF, opens in a new tab)</span>
            </a>
          </div>

          {/* The wall: one slab in the fog, the bigger the tier the bigger its part. */}
          <div className="wall" role="group" aria-label={sponsors.tiersLabel}>
            {wall.map((t, rank) => {
              const id = "tier-" + rank;
              return (
                <div key={t.name} className="tier">
                  <h3 className="tierHead" id={id}>
                    {t.name} <span className="tierPrice">{t.price}</span>
                  </h3>
                  <ul className="spots" aria-labelledby={id} style={{ "--across": t.spots } as React.CSSProperties}>
                    {t.signed.map((s) => {
                      const face = s.logo ? (
                        <img src={s.logo} alt={s.name} ref={fit} onLoad={(e) => fit(e.currentTarget)} loading="lazy" decoding="async" />
                      ) : (
                        <span className="faceName">{s.name}</span>
                      );
                      return (
                        <li key={s.name} className="spot">
                          {s.url ? (
                            <a className="face" href={s.url} target="_blank" rel="noreferrer">
                              {face}
                            </a>
                          ) : (
                            <span className="face">{face}</span>
                          )}
                        </li>
                      );
                    })}
                    {t.left > 0 && <li className="srOnly">{sponsors.openSpots}</li>}
                    {/* a shortcut for the pointer only: the button above does the same for everyone */}
                    {Array.from({ length: t.left }, (_, i) => (
                      <li
                        key={"open" + i}
                        className="spot openSpot"
                        data-invite={i === 0 || undefined}
                        aria-hidden="true"
                        onClick={() => open("Sponsorship")}
                      >
                        <span className="face">
                          <span className="faceOpen">{sponsors.open}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        <details className="compare">
          <summary>{sponsors.compare}</summary>
          <div>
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
            <p>{sponsors.custom}</p>
            <p>{sponsors.inKind}</p>
            <p>{sponsors.minors}</p>
            <p>{sponsors.nonprofit}</p>
          </div>
        </details>
      </div>
    </section>
  );
}
