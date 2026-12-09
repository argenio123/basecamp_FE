import Link from "next/link";
import type { ReactNode } from "react";

// Plain building blocks for the information pages (first visit, groups, policies, camp packages, recovery safety):
// the same heading, tile and row language as Schedule and the FAQ (sd-tt-head, sd-ev tiles), plus a label/value
// row list and a checklist (.ib-* in src/styles/features.css). Server Components: callers pass text already in the
// page's language (t(), getData(), getSiteContent()).
//
// Layouts (9 Dec 2026): each section has more than one presentation, so a page never stacks the same pattern twice
// and sibling pages do not read as one template. The default of each is the original look.
//   TileSection       grid (ink, numbered tiles) · steps (paper, numbered timeline) · list (stone band, heading
//                     on the left and a numbered editorial list on the right)
//   RowsSection       rows (paper, label / value rows) · cards (stone band, one card per row) · split (paper,
//                     heading on the left and the rows on the right)
//   ChecklistSection  band (stone band, two columns) · panel (ink, three columns with square ticks)

type Head = { id: string; eyebrow: string; title: string; intro?: ReactNode };

function SectionHead({ id, eyebrow, title, intro, light }: Head & { light: boolean }) {
  return (
    <div className={`sd-tt-head${light ? " sd-tt-head-light" : ""}`} data-reveal>
      <div><p className="sd-tt-eyebrow">{eyebrow}</p><h2 id={`${id}-title`}>{title}</h2></div>
      {intro && <p>{intro}</p>}
    </div>
  );
}

const pad = (n: number) => String(n + 1).padStart(2, "0");

export type InfoTile = { title: string; body?: string; points?: readonly string[]; tag?: string; href?: string; link?: string };
export type TileLayout = "grid" | "steps" | "list";

function TileBody({ item }: { item: InfoTile }) {
  return (
    <>
      <h3>{item.title}</h3>
      {item.body && <p>{item.body}</p>}
      {item.points && item.points.length > 0 && <ul className="ib-points">{item.points.map((p) => <li key={p}>{p}</li>)}</ul>}
      {item.href && item.link && <Link className="ib-tile-link" href={item.href}>{item.link} <span aria-hidden="true">→</span></Link>}
    </>
  );
}

/** Numbered items: steps, audiences, packages. `layout` picks the presentation (see the note at the top). */
export function TileSection({ items, children, layout = "grid", ...head }: Head & { items: readonly InfoTile[]; children?: ReactNode; layout?: TileLayout }) {
  if (layout === "steps") {
    return (
      <section id={head.id} className="section sd-ev ib-steps-section" data-layout="steps" aria-labelledby={`${head.id}-title`}>
        <div className="shell">
          <SectionHead {...head} light />
          <ol className="ib-steps" data-reveal="stagger">
            {items.map((item, n) => (
              <li key={item.title}>
                <span className="ib-steps-num" aria-hidden="true">{pad(n)}</span>
                {item.tag && <span className="ib-steps-tag">{item.tag}</span>}
                <TileBody item={item} />
              </li>
            ))}
          </ol>
          {children}
        </div>
      </section>
    );
  }
  if (layout === "list") {
    return (
      <section id={head.id} className="section sd-ev sd-ev-band" data-layout="list" aria-labelledby={`${head.id}-title`}>
        <div className="shell ib-split">
          <SectionHead {...head} light />
          <div>
            <ol className="ib-list" data-reveal="stagger">
              {items.map((item, n) => (
                <li key={item.title}>
                  <span className="ib-list-num" aria-hidden="true">{pad(n)}</span>
                  <div>
                    {item.tag && <span className="ib-steps-tag">{item.tag}</span>}
                    <TileBody item={item} />
                  </div>
                </li>
              ))}
            </ol>
            {children}
          </div>
        </div>
      </section>
    );
  }
  return (
    <section id={head.id} className="section sd-ev sd-ev-dark" data-layout="grid" aria-labelledby={`${head.id}-title`}>
      <div className="shell">
        <SectionHead {...head} light={false} />
        <div className="sd-ev-board">
          <ol className="sd-ev-tiles ib-tiles" data-reveal="stagger">
            {items.map((item, n) => (
              <li key={item.title}>
                <span className="sd-ev-num">{pad(n)}{item.tag && <> · {item.tag}</>}</span>
                <TileBody item={item} />
              </li>
            ))}
          </ol>
          {children}
        </div>
      </div>
    </section>
  );
}

export type InfoRow = { label: string; value?: ReactNode; /** Shown with a "to be confirmed" pill: the owner has not set it yet. */ pending?: boolean };
export type RowsLayout = "rows" | "cards" | "split";

/** Label / value rows. Rows still waiting on the owner carry the `pendingLabel` pill. `layout`: see the note at the top. */
export function RowsSection({ rows, pendingLabel, children, layout = "rows", ...head }: Head & { rows: readonly InfoRow[]; pendingLabel: string; children?: ReactNode; layout?: RowsLayout }) {
  const list = (
    <ul className={layout === "cards" ? "ib-rowcards" : "ib-rows"} data-reveal="stagger">
      {rows.map((r) => (
        <li key={r.label}>
          <strong>{r.label}</strong>
          <span>{r.pending && <em className="ib-tbc">{pendingLabel}</em>}{r.value}</span>
        </li>
      ))}
    </ul>
  );
  if (layout === "split") {
    return (
      <section id={head.id} className="section sd-ev" data-layout="split" aria-labelledby={`${head.id}-title`}>
        <div className="shell ib-split">
          <SectionHead {...head} light />
          <div>{list}{children}</div>
        </div>
      </section>
    );
  }
  return (
    <section id={head.id} className={`section sd-ev${layout === "cards" ? " sd-ev-band" : ""}`} data-layout={layout} aria-labelledby={`${head.id}-title`}>
      <div className="shell">
        <SectionHead {...head} light />
        {list}
        {children}
      </div>
    </section>
  );
}

export type ChecklistLayout = "band" | "panel";

/** A checklist: two columns on the stone band, or three on an ink panel. */
export function ChecklistSection({ items, children, layout = "band", ...head }: Head & { items: readonly string[]; children?: ReactNode; layout?: ChecklistLayout }) {
  const panel = layout === "panel";
  return (
    <section id={head.id} className={`section sd-ev ${panel ? "sd-ev-dark" : "sd-ev-band"}`} data-layout={layout} aria-labelledby={`${head.id}-title`}>
      <div className="shell">
        <SectionHead {...head} light={!panel} />
        <ul className={panel ? "ib-checks ib-checks--panel" : "ib-checks"} data-reveal="stagger">{items.map((item) => <li key={item}>{item}</li>)}</ul>
        {children}
      </div>
    </section>
  );
}
