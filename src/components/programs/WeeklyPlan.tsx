"use client";

import { useId, useRef, useState } from "react";
import type { PlanKind } from "@/data/workout-details";
import "@/styles/movement-guide.css";

export type WeeklyPlanLevel = { id: string; label: string; summary: string; days: { day: string; kind: PlanKind; kindLabel: string; title: string; detail: string }[] };

/**
 * Class page: a sample week around the station class, at three levels picked with tabs (arrow keys move between
 * them). Seven day cards, coloured by kind (class, strength, cardio, mobility, recovery, rest). Strings arrive
 * translated from the server (WEEKLY_PLAN in src/data/workout-details.ts). Not the timetable: no times or bookings.
 */
export default function WeeklyPlan({ eyebrow, title, intro, note, tabsLabel, levels }: {
  eyebrow: string; title: string; intro: string; note: string; tabsLabel: string; levels: WeeklyPlanLevel[];
}) {
  const [active, setActive] = useState(0);
  const base = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const level = levels[active];
  const pick = (i: number) => { const n = (i + levels.length) % levels.length; setActive(n); tabs.current[n]?.focus(); };

  return (
    <section className="section pr-week" aria-labelledby={`${base}-title`}>
      <div className="shell">
        <div className="pr-week-head">
          <div>
            <p className="pr-dev-label">{eyebrow}</p>
            <h2 id={`${base}-title`}>{title}</h2>
          </div>
          <p className="pr-week-intro">{intro}</p>
        </div>
        <div className="pr-week-tabs" role="tablist" aria-label={tabsLabel}>
          {levels.map((l, i) => (
            <button
              key={l.id}
              ref={(el) => { tabs.current[i] = el; }}
              type="button"
              role="tab"
              id={`${base}-tab-${l.id}`}
              aria-selected={i === active}
              aria-controls={`${base}-panel`}
              tabIndex={i === active ? 0 : -1}
              className="pr-week-tab"
              onClick={() => setActive(i)}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") { e.preventDefault(); pick(active + 1); }
                if (e.key === "ArrowLeft") { e.preventDefault(); pick(active - 1); }
              }}
            >
              {l.label}
            </button>
          ))}
        </div>
        <div id={`${base}-panel`} role="tabpanel" aria-labelledby={`${base}-tab-${level.id}`} className="pr-week-panel">
          <p className="pr-week-summary">{level.summary}</p>
          <ol className="pr-week-days">
            {level.days.map((d, i) => (
              <li key={`${level.id}-${i}`} className="pr-week-day" data-kind={d.kind}>
                <p className="pr-week-dayname">{d.day}</p>
                <p className="pr-week-kind">{d.kindLabel}</p>
                <h3>{d.title}</h3>
                <p className="pr-week-detail">{d.detail}</p>
              </li>
            ))}
          </ol>
          <p className="pr-week-note">{note}</p>
        </div>
      </div>
    </section>
  );
}
