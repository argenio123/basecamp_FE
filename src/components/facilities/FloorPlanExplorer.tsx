"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ImageLabel } from "@/components/ui/AiImageLabel";
import type { Availability } from "@/content/types";
import { useLocale, useUi } from "@/i18n/client";
import { fmt } from "@/i18n/ui";
import { FACILITIES_UI } from "@/i18n/ui-sections/facilities";
import "@/styles/floor-plan.css";

export type PlanRoom = { title: string; body: string; image: string; imageAlt: string; availability?: Availability; specs?: string[] };
export type PlanZone = { id: string; label: string; description: string; x: number; y: number; upstairs: boolean; href: string; rooms: PlanRoom[] };

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * The plan itself (see FloorPlan for the data). Left: the top-view render with numbered pins and, under it, the same
 * zones as a row of buttons (the keyboard and screen-reader route; the pins are for pointer and touch). Right: the
 * picked zone with its room renders, a thumbnail per room when a zone has several, and a link to its facilities page.
 * Any room render opens the gallery dialog, which steps through every room in the building in plan order.
 */
export default function FloorPlanExplorer({ id, eyebrow, title, intro, image, imageAlt, width, height, zones, initial }: {
  id: string; eyebrow: string; title: string; intro: string; image: string; imageAlt: string; width: number; height: number;
  zones: PlanZone[]; initial: number;
}) {
  const ui = FACILITIES_UI[useLocale()];
  const status = useUi().labels.availability;
  const [zoneIndex, setZoneIndex] = useState(initial);
  const [roomIndex, setRoomIndex] = useState(0);
  const [shown, setShown] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const zone = zones[zoneIndex];
  const room = zone.rooms[roomIndex] ?? zone.rooms[0];
  // Every room in plan order, for the gallery; `first[i]` is where zone i starts in it.
  const all = zones.flatMap((z) => z.rooms.map((r) => ({ ...r, zone: z.label, upstairs: z.upstairs })));
  const first = zones.map((_, i) => zones.slice(0, i).reduce((n, z) => n + z.rooms.length, 0));
  const tag = (r: PlanRoom) => `${ui.showcase.conceptRender}${r.availability && r.availability !== "at-launch" && r.availability !== "available" ? ` · ${status[r.availability]}` : ""}`;

  const pick = (i: number) => { setZoneIndex(i); setRoomIndex(0); };
  const open = (i: number) => setShown(i);
  const step = (d: number) => setShown((n) => (n === null ? n : (n + d + all.length) % all.length));

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (shown !== null && !dialog.open) dialog.showModal();
    if (shown === null && dialog.open) dialog.close();
  }, [shown]);

  const g = shown === null ? null : all[shown];

  return (
    <section id={id} className="fp" aria-labelledby={`${id}-title`} data-layout="floor-plan">
      <div className="shell">
        <header className="fp-head">
          <p className="fp-eyebrow">{eyebrow}</p>
          <h2 id={`${id}-title`}>{title}</h2>
          <p className="fp-intro">{intro}</p>
        </header>

        <div className="fp-grid">
          <div className="fp-map-col">
            <figure className="fp-map" style={{ aspectRatio: `${width} / ${height}` }}>
              <Image src={image} alt={imageAlt} fill sizes="(max-width: 1000px) 100vw, 60vw" className="fp-map-image" />
              <ImageLabel src={image} className="ai-label--corner" hidden />
              {/* Pointer and touch targets; the zone buttons below carry the same choices for keyboards and readers. */}
              <ol className="fp-pins" aria-hidden="true">
                {zones.map((z, i) => (
                  <li key={z.id} className="fp-pin-spot" data-side={z.x > 70 ? "start" : "end"} style={{ left: `${z.x}%`, top: `${z.y}%` }}>
                    <button type="button" tabIndex={-1} className={`fp-pin${i === zoneIndex ? " is-active" : ""}`} onClick={() => pick(i)}>
                      {z.upstairs ? <span className="fp-pin-up">↑</span> : pad(i + 1)}
                    </button>
                    <span className="fp-pin-name">{z.label}</span>
                  </li>
                ))}
              </ol>
            </figure>
            <ol className="fp-zones" aria-label={ui.plan.zones}>
              {zones.map((z, i) => (
                <li key={z.id}>
                  <button type="button" className="fp-zone" aria-pressed={i === zoneIndex} aria-controls={`${id}-panel`} onClick={() => pick(i)}>
                    <span className="fp-zone-num" aria-hidden="true">{z.upstairs ? "↑" : pad(i + 1)}</span>
                    {z.label}
                  </button>
                </li>
              ))}
            </ol>
          </div>

          <div id={`${id}-panel`} className="fp-panel" aria-live="polite">
            <p className="fp-panel-floor">
              <span>{zone.upstairs ? "↑" : pad(zoneIndex + 1)}</span> {zone.upstairs ? ui.plan.upstairs : ui.plan.groundFloor}
            </p>
            <h3>{zone.label}</h3>
            <p className="fp-panel-desc">{zone.description}</p>

            <button type="button" className="fp-photo" aria-label={fmt(ui.plan.enlarge, { title: room.title })} onClick={() => open(first[zoneIndex] + roomIndex)}>
              <Image key={room.image} src={room.image} alt={room.imageAlt} fill sizes="(max-width: 1000px) 100vw, 40vw" className="fp-photo-image" />
              <span className="fp-photo-tag" aria-hidden="true">{tag(room)}</span>
              <span className="fp-photo-zoom" aria-hidden="true">⤢</span>
            </button>

            <div className="fp-room">
              {zone.rooms.length > 1 && <p className="fp-room-count">{fmt(ui.plan.room, { n: roomIndex + 1, count: zone.rooms.length })}</p>}
              <h4>{room.title}</h4>
              <p>{room.body}</p>
              {room.specs && room.specs.length > 0 && <p className="fp-room-specs">{room.specs.join(" · ")}</p>}
            </div>

            {zone.rooms.length > 1 && (
              <ul className="fp-thumbs" aria-label={fmt(ui.plan.roomsIn, { zone: zone.label })}>
                {zone.rooms.map((r, i) => (
                  <li key={r.image + r.title}>
                    <button type="button" className="fp-thumb" aria-label={r.title} aria-pressed={i === roomIndex} onClick={() => setRoomIndex(i)}>
                      <Image src={r.image} alt="" fill sizes="120px" className="fp-thumb-image" />
                    </button>
                  </li>
                ))}
              </ul>
            )}

            <div className="fp-actions">
              <Link href={zone.href} className="text-link fp-more">{ui.plan.more} <span aria-hidden="true">→</span></Link>
              <button type="button" className="fp-all" onClick={() => open(0)}>{fmt(ui.plan.allRooms, { count: all.length })}</button>
            </div>
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="fp-dialog"
        aria-label={ui.plan.gallery}
        onClose={() => setShown(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
          if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
        }}
        onClick={(e) => { if (e.target === e.currentTarget) setShown(null); }}
      >
        {g && (
          <div className="fp-dialog-body">
            <div className="fp-dialog-frame">
              <Image key={g.image} src={g.image} alt={g.imageAlt} fill sizes="100vw" className="fp-dialog-image" />
              <span className="fp-photo-tag">{tag(g)}</span>
            </div>
            <div className="fp-dialog-bar">
              <div className="fp-dialog-copy">
                <p className="fp-dialog-zone">{g.upstairs ? ui.plan.upstairs : ui.plan.groundFloor} · {g.zone}</p>
                <h3>{g.title}</h3>
                <p>{g.body}</p>
              </div>
              <p className="fp-dialog-count" aria-live="polite">{pad((shown ?? 0) + 1)} / {pad(all.length)}</p>
              <div className="fp-dialog-nav">
                <button type="button" className="fp-dialog-btn" aria-label={ui.showcase.previous} onClick={() => step(-1)}><span aria-hidden="true">‹</span></button>
                <button type="button" className="fp-dialog-btn" aria-label={ui.showcase.next} onClick={() => step(1)}><span aria-hidden="true">›</span></button>
                <button type="button" className="fp-dialog-btn fp-dialog-close" aria-label={ui.plan.close} onClick={() => setShown(null)} autoFocus><span aria-hidden="true">×</span></button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
