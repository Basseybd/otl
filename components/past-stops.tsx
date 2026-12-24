"use client";

import Image from "next/image";
import { useId, useState, type KeyboardEvent } from "react";
import { comingStops, emptyYear, pastYears, photosSoon, site, type PastStop } from "@/lib/content";

/** "2026-09-27" reads as "9/27". */
const day = (iso: string) => {
  const [, m, d] = iso.split("-");
  return `${Number(m)}/${Number(d)}`;
};

/** Past parties by year. Opens on the latest year that has any. */
export default function PastStops({ stops, cta }: { stops: PastStop[]; cta: string }) {
  const [year, setYear] = useState(() => stops.map((s) => s.date.slice(0, 4)).sort().at(-1) ?? pastYears[0]);
  const shown = stops.filter((s) => s.date.startsWith(year));
  const coming = comingStops.filter((s) => s.year === year);
  return (
    <div className="past">
      <div className="years" role="group" aria-label="Year">
        {pastYears.map((y) => (
          <button key={y} type="button" className="year" aria-pressed={y === year} onClick={() => setYear(y)}>
            {y}
          </button>
        ))}
      </div>
      {shown.length > 0 ? (
        <Arrivals key={year} stops={shown} coming={coming} cta={cta} />
      ) : (
        <div className={coming.length > 0 ? "arrivals" : undefined}>
          <Coming stops={coming} />
          <div className="year-empty">
            <p className="year-tba">{emptyYear}</p>
            <a className="cta" href={site.instagram.href} target="_blank" rel="noopener">Follow {site.instagram.handle}</a>
          </div>
        </div>
      )}
    </div>
  );
}

/** Rows for parties that only have a rough date. Nothing to open yet, so they are plain text. */
function Coming({ stops }: { stops: typeof comingStops }) {
  if (stops.length === 0) return null;
  return (
    <ul className="arrivals-list arrivals-coming" aria-label="Coming up">
      {stops.map((s) => (
        <li key={s.when} className="arrivals-row">
          <span className="arrivals-dot" aria-hidden="true" />
          <span className="arrivals-name">{s.name}</span>
          <span className="arrivals-date">{s.when}</span>
        </li>
      ))}
    </ul>
  );
}

/** An arrivals board of past parties. Pick a row, the platform shows its photos. */
function Arrivals({ stops, coming, cta }: { stops: PastStop[]; coming: typeof comingStops; cta: string }) {
  // Open on the newest party that has photos, so placeholders are never the first thing people see.
  const [active, setActive] = useState(() => Math.max(0, stops.findIndex((s) => s.photos.length > 0)));
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const stop = stops[active];

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const keys: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    let next = i;
    if (e.key in keys) next = (i + keys[e.key] + stops.length) % stops.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = stops.length - 1;
    else return;
    e.preventDefault();
    setActive(next);
    document.getElementById(`${uid}-tab-${next}`)?.focus();
  };

  return (
    <div className="arrivals">
      <div>
        <div className="arrivals-list" role="tablist" aria-label="Past parties" aria-orientation="vertical">
          {stops.map((s, i) => (
            <button
              key={s.slug}
              id={`${uid}-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={i === active}
              aria-controls={`${uid}-panel`}
              tabIndex={i === active ? 0 : -1}
              className="arrivals-row"
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
            >
              <span className="arrivals-dot" aria-hidden="true" />
              <span className="arrivals-name">{s.name}</span>
              <span className="arrivals-date">{day(s.date)}</span>
            </button>
          ))}
        </div>
        <Coming stops={coming} />
      </div>

      <div className="arrivals-panel" id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${active}`}>
        <div className="arrivals-photos" data-count={Math.min(stop.photos.length || 5, 5)} key={stop.slug}>
          {stop.photos.length === 0 && Array.from({ length: 5 }, (_, i) => (
            <span key={i} className={i === 0 ? "arrivals-photo is-lead" : "arrivals-photo"}>
              <img className="photo-soon" src="/media/photo-soon.svg" alt="" />
            </span>
          ))}
          {stop.photos.slice(0, 5).map((p, i) => (
            <a
              key={p.src}
              className={i === 0 ? "arrivals-photo is-lead" : "arrivals-photo"}
              href={stop.gallery}
              target="_blank"
              rel="noopener"
              aria-label={`${p.alt} Opens the full gallery.`}
            >
              <Image src={p.src} alt={p.alt} width={p.width} height={p.height} sizes={i === 0 ? "(min-width: 900px) 440px, 64vw" : "(min-width: 900px) 220px, 34vw"}
              />
            </a>
          ))}
        </div>
        <div className="arrivals-foot">
          {stop.photos.length === 0 && <p className="lede">{photosSoon}</p>}
          {stop.note && <p className="lede">{stop.note}</p>}
          {stop.gallery && (
            <a className="cta" href={stop.gallery} target="_blank" rel="noopener">
              <CameraIcon />
              {cta}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function CameraIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 8.5A1.5 1.5 0 0 1 4.5 7H7l1.2-1.8A1 1 0 0 1 9 4.7h6a1 1 0 0 1 .8.5L17 7h2.5A1.5 1.5 0 0 1 21 8.5v9A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5z" />
      <circle cx="12" cy="12.6" r="3.1" />
    </svg>
  );
}
