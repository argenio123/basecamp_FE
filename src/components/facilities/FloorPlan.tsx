import FloorPlanExplorer, { type PlanZone } from "@/components/facilities/FloorPlanExplorer";
import { imageKind, labelledImageAlt } from "@/components/ui/ai-image";
import { getData } from "@/i18n/data";
import { getLocale, localHref } from "@/i18n/server";

/**
 * Interactive floor plan of the approved design: the ground-floor top view with numbered zones, each opening its room
 * renders, plus a full-screen gallery of every room. Copy and rooms come from getData("facilities") (FLOOR_PLAN and
 * ROOMS), so each language reads its own text. `initial` picks the zone shown first (a FLOOR_PLAN zone id), so each
 * facilities sub-page opens on its own part of the building.
 */
export default function FloorPlan({ id = "floor-plan", initial }: { id?: string; initial?: string }) {
  const { FLOOR_PLAN, ROOMS } = getData("facilities");
  const zones: PlanZone[] = FLOOR_PLAN.zones.map((z) => ({
    id: z.id,
    label: z.label,
    description: z.description,
    x: z.x,
    y: z.y,
    upstairs: !!z.upstairs,
    href: localHref(z.href),
    rooms: z.rooms.map((key) => {
      const r = ROOMS[key];
      return { title: r.title, body: r.body, image: r.image, imageAlt: r.imageAlt, availability: "availability" in r ? r.availability : undefined, specs: "specs" in r ? r.specs : undefined };
    }),
  }));
  const start = Math.max(0, zones.findIndex((z) => z.id === initial));

  return (
    <FloorPlanExplorer
      id={id}
      eyebrow={FLOOR_PLAN.eyebrow}
      title={FLOOR_PLAN.title}
      intro={FLOOR_PLAN.intro}
      image={FLOOR_PLAN.image}
      imageAlt={labelledImageAlt(FLOOR_PLAN.imageAlt, imageKind(FLOOR_PLAN.image), getLocale())}
      width={FLOOR_PLAN.width}
      height={FLOOR_PLAN.height}
      zones={zones}
      initial={start}
    />
  );
}
