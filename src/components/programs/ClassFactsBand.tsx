import Image from "next/image";
import Link from "next/link";
import { ImageLabel } from "@/components/ui/AiImageLabel";
import { imageKind, labelledImageAlt } from "@/components/ui/ai-image";
import { getLocale, localHref, t } from "@/i18n/server";
import "@/styles/movement-guide.css";

/**
 * Class page: a light "at a glance" band between the weekly plan (or, logged out, its dark log-in panel) and the dark
 * "Ask about" band, so the two dark sections never run together. Where the class runs in the approved design: the
 * room (with its interior render and a link to the floor plan), the station's planned kit, changing rooms and
 * recovery. Styles: pr-facts-* in movement-guide.css.
 */
export default function ClassFactsBand({ station, room, floor, kit, changing, after }: {
  station: string; floor: string; kit: string; changing: string; after: string;
  room: { title: string; image: string; imageAlt: string };
}) {
  const rows = [
    { label: t("Room"), value: `${room.title} · ${floor}` },
    { label: t("Planned kit"), value: kit },
    { label: t("Changing"), value: changing },
    { label: t("After class"), value: after },
  ];
  return (
    <section className="section pr-facts" aria-labelledby="pr-facts-title">
      <div className="shell pr-facts-grid">
        <div className="pr-facts-copy">
          <p className="pr-dev-label">{t("Station")} {station} · {t("At a glance")}</p>
          <h2 id="pr-facts-title">{t("Where you'll train.")}</h2>
          <dl className="pr-facts-list">
            {rows.map((row) => (
              <div key={row.label}><dt>{row.label}</dt><dd>{row.value}</dd></div>
            ))}
          </dl>
        </div>
        <Link href={localHref("/facilities/training#floor-plan")} className="pr-facts-zone">
          <span className="pr-facts-zone-image">
            <Image src={room.image} alt={labelledImageAlt(room.imageAlt, imageKind(room.image), getLocale())} fill sizes="(max-width: 900px) 100vw, 40vw" className="cover-image" />
            <ImageLabel src={room.image} className="ai-label--corner" hidden />
          </span>
          <span className="pr-facts-zone-copy">
            <span className="pr-facts-zone-label">{t("Where it runs")}</span>
            <strong>{room.title}</strong>
            <span className="pr-facts-zone-link">{t("See it on the floor plan")} <span aria-hidden="true">→</span></span>
          </span>
        </Link>
      </div>
    </section>
  );
}
