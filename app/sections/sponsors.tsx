import { Fragment } from "react";
import { benefits, sponsorList, sponsors, tiers, type Panel } from "../content";
import "./sponsors.css";

// what cash tiers get, smallest first, as in the prospectus
const cash = tiers.filter((t) => t.name !== "Bridge Builders").reverse();

// The way down through the city, one stop per tier in the order of `tiers`: the painting behind it, and what
// carries its logos. `size` is that picture's in pixels, `signs` are the blank signs painted on it, each
// [left, top, width, height] in percent of the picture, and `across` is how many logos share one sign.
type Stop = { scene: string; ride: string; size: [number, number]; signs: [number, number, number, number][]; across: number; afloat?: true };
const stops: Stop[] = [
  { scene: "sky", ride: "airship", size: [2000, 533], signs: [[20.48, 22.92, 54.72, 39.29]], across: 1 },
  { scene: "gate", ride: "bridge", size: [2172, 1086], signs: [[20.88, 49.56, 27.06, 23.16], [52.06, 49.56, 27.02, 23.16]], across: 1 },
  { scene: "hill", ride: "cablecar", size: [1754, 1052], signs: [[11.63, 2, 77.25, 18.54], [11.63, 22.24, 77.25, 18.54]], across: 3 },
  { scene: "bay", ride: "ferry", afloat: true, size: [2000, 897], signs: [[13.65, 38.07, 69.27, 19.65], [13.65, 59.14, 69.27, 19.65]], across: 4 },
  {
    scene: "dock",
    ride: "barge",
    afloat: true,
    size: [2172, 732],
    signs: [19.54, 58.06].flatMap((y): Stop["signs"] => [[16.85, y, 18.51, 29.64], [39.41, y, 18.51, 29.64], [61.97, y, 18.51, 29.64]]),
    across: 1,
  },
];

// Each tier with its rides, and on each ride its places: a signed sponsor, or a spot that's still open.
// No tier has a limit: one with more sponsors than a ride can carry gets another airship, another bridge and so on.
const city = tiers.map((t, i) => {
  const signed = sponsorList.filter((s) => s.tier === t.name),
    { signs, across, ...stop } = stops[i],
    places = signs.flatMap(([x, y, w, h]) => Array.from({ length: across }, (_, n) => [x + (w / across) * n, y, w / across, h])),
    rides = Math.max(1, Math.ceil(signed.length / places.length));
  return {
    ...t,
    ...stop,
    rides: Array.from({ length: rides }, (_, r) => places.map((at, n) => ({ at, sponsor: signed[r * places.length + n] }))),
  };
});

// A phone asks for less than the width it draws, so it gets the 1200px copy, which is still twice as sharp as
// the screen's own measure.
const picture = ({ ride, size }: Pick<Stop, "ride" | "size">) => ({
  src: `/media/sponsors/${ride}.webp`,
  srcSet: `/media/sponsors/${ride}-1200.webp 1200w, /media/sponsors/${ride}.webp ${size[0]}w`,
  sizes: "(max-width: 720px) 400px, 100vw",
});

// Logos come in every shape, so each is drawn to cover about the same area: the wider it is, the wider
// it's drawn, by the square root of its proportions. The rest is `.face img` in the CSS.
const fit = (img: HTMLImageElement | null) => {
  if (img?.naturalHeight) img.style.setProperty("--wide", String(Math.sqrt(img.naturalWidth / img.naturalHeight)));
};

export function Sponsors({ open }: { open: (panel: Panel) => void }) {
  return (
    <section id="sponsors" className="room sponsors" data-tone="deep" aria-labelledby="sponsors-title">
      <div className="wrap sponsorsHead">
        <h2 className="head" id="sponsors-title">
          {sponsors.title}
        </h2>
        <p className="text">{sponsors.text}</p>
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
      </div>

      {city.map((t, i) => {
        const id = "tier-" + i;
        return (
          <div key={t.name} className="stop" data-ride={t.ride} role="group" aria-labelledby={id}>
            <picture>
              <source media="(max-width: 560px)" srcSet={`/media/sponsors/${t.scene}-phone.webp`} />
              <img className="stopScene" src={`/media/sponsors/${t.scene}.webp`} alt="" loading="lazy" decoding="async" />
            </picture>
            <div className="stopHead">
              <h3 id={id}>
                {t.name} <span>{t.price}</span>
              </h3>
              <p>{t.perk}</p>
            </div>
            {t.rides.map((places, r) => (
              <Fragment key={r}>
                {r > 0 && <div className="fog fogBetween" aria-hidden="true" />}
                <div className="ride" style={{ aspectRatio: t.size.join(" / ") }}>
                  <img {...picture(t)} alt="" width={t.size[0]} height={t.size[1]} loading="lazy" decoding="async" />
                  {t.afloat && r === t.rides.length - 1 && <img className="mirror" {...picture(t)} alt="" loading="lazy" decoding="async" />}
                  <ul>
                    {places.map(({ at: [left, top, width, height], sponsor: s }, n) => {
                      const at = { left: left + "%", top: top + "%", width: width + "%", height: height + "%" };
                      if (!s)
                        // a shortcut for the pointer only: the button at the top does the same for everyone
                        return (
                          <li key={n} className="place openPlace" style={at} aria-hidden="true" onClick={() => open("Sponsorship")}>
                            <span className="face">
                              <span className="faceOpen">{sponsors.open}</span>
                            </span>
                          </li>
                        );
                      const face = s.logo ? (
                        <img src={s.logo} alt={s.name} ref={fit} onLoad={(e) => fit(e.currentTarget)} loading="lazy" decoding="async" />
                      ) : (
                        <span className="faceName">{s.name}</span>
                      );
                      return (
                        <li key={n} className="place" style={at}>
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
                    {places.some((p) => !p.sponsor) && <li className="srOnly">{sponsors.openSpots}</li>}
                  </ul>
                </div>
              </Fragment>
            ))}
            <div className="fog" aria-hidden="true" />
          </div>
        );
      })}

      <div className="sponsorsFoot">
        <div className="wrap">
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
      </div>
    </section>
  );
}
