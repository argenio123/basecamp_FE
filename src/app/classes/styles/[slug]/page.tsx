import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ClassesEditorialHero from "@/components/programs/ClassesEditorialHero";
import MembersOnly from "@/components/members/MembersOnly";
import ClassFactsBand from "@/components/programs/ClassFactsBand";
import GainList from "@/components/programs/GainList";
import MovementGuide from "@/components/programs/MovementGuide";
import StyleSteps from "@/components/programs/StyleSteps";
import WeeklyPlan from "@/components/programs/WeeklyPlan";
import { stepImage } from "@/data/workout-details";
import { WORKOUT_TYPES } from "@/data/workout-types";
import { getData } from "@/i18n/data";
import { alternatesFor } from "@/i18n/paths";
import { getLocale, localHref, t } from "@/i18n/server";
import { fmt } from "@/i18n/ui";
import { FACILITIES_UI } from "@/i18n/ui-sections/facilities";
import { SCHEDULE_UI } from "@/i18n/ui-sections/schedule";

type Params = { slug: string };

// No ensureStatic: the weekly plan is members-only and reads the log-in cookie per request (MembersOnly, 9 Dec 2026).
export const instant = false;

export function generateStaticParams(): Params[] {
  return WORKOUT_TYPES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const style = getData("workout-types").WORKOUT_TYPES.find((item) => item.slug === slug);
  if (!style) return { title: t("Training style not found") };
  return { title: style.title, description: style.description, alternates: alternatesFor(`/classes/styles/${style.slug}`) };
}

export default async function WorkoutStylePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  // Strings in the request locale (src/i18n/fil/data/workout-*.ts); slugs, images and order are the English ones.
  const { WORKOUT_TYPES } = getData("workout-types");
  const { CLASS_SPACE, CLASS_SPACE_COMMON, MOVEMENT_GUIDES, WEEKLY_PLAN, WORKOUT_DETAILS } = getData("workout-details");
  const { ROOMS } = getData("facilities");
  const style = WORKOUT_TYPES.find((item) => item.slug === slug);
  if (!style) notFound();

  const currentIndex = WORKOUT_TYPES.findIndex((item) => item.slug === style.slug);
  // No wrap-around: the first and last stations link back to all training styles instead.
  const prevStyle = currentIndex > 0 ? WORKOUT_TYPES[currentIndex - 1] : null;
  const nextStyle = currentIndex < WORKOUT_TYPES.length - 1 ? WORKOUT_TYPES[currentIndex + 1] : null;
  const ALL_STYLES = { href: localHref("/classes#workout-types"), label: t("All training styles") };
  const detail = WORKOUT_DETAILS[style.slug];
  const station = String(currentIndex + 1).padStart(2, "0");
  const guide = MOVEMENT_GUIDES[style.slug];
  const space = CLASS_SPACE[style.slug];
  // Sample week: Monday to Sunday, the class name and the station's strength focus filled in.
  const weekdays = SCHEDULE_UI[getLocale()].timetable.weekdayShort;
  const dayNames = [weekdays.Mon, weekdays.Tue, weekdays.Wed, weekdays.Thu, weekdays.Fri, weekdays.Sat, weekdays.Sun];
  const fill = (text: string) => fmt(text, { station: style.title, strength: guide?.strength ?? "" });
  const planLevels = WEEKLY_PLAN.levels.map((level) => ({
    id: level.id,
    label: level.label,
    summary: level.summary,
    days: level.days.map((d, i) => ({ day: dayNames[i], kind: d.kind, kindLabel: WEEKLY_PLAN.kinds[d.kind], title: fill(d.title), detail: fill(d.detail) })),
  }));
  const requestHref = localHref(`/schedule/book?service=class&item=${encodeURIComponent(style.slug)}`);

  return (
    <>
      <ClassesEditorialHero
        chapter={String(currentIndex + 1).padStart(2, "0")}
        eyebrow={t("Training style")}
        title={style.title}
        intro={style.description}
        image={style.image}
        imageAlt={style.imageAlt}
        // Same hero as /classes: the whole 1920×1072 station photo (no crop) with the overview colour grade.
        variant="overview"
        minimalMeta
        fullImage
      />

      {/* Development-page layout (What it is · How a session runs · Photos · Continue into · Ask about · pager). */}
      <section className="section pr-dev-intro">
        <div className="shell">
          <div className="pr-dev-statement">
            <p className="pr-dev-statement-text" data-reveal="stagger">{detail ? detail.statement.map((line) => <span key={line}>{line}</span>) : style.description}</p>
            {/* Duration · level · intensity (src/data/workout-types.ts); the 45–60 minute length is confirmed (owner, 2 Dec 2026). */}
            <dl className="pr-dev-specs" data-reveal data-reveal-delay="short">
              <div><dt>{t("Length")}</dt><dd>{style.duration}</dd></div>
              <div><dt>{t("Level")}</dt><dd>{style.level}</dd></div>
              <div><dt>{t("Intensity")}</dt><dd>{style.intensity}</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="section pr-dev-steps" aria-labelledby="pr-dev-steps-title">
        <div className="shell">
          <p className="pr-dev-label pr-dev-label-light" data-reveal>{t("The session · 4 blocks")}</p>
          <h2 id="pr-dev-steps-title" data-reveal data-reveal-delay="short">{t("How a session runs")}</h2>
        </div>
        <StyleSteps className={style.shortTitle} caption={t("Illustrative session view · {name}", { name: style.shortTitle })} steps={style.session.map((title, i) => ({ title, body: detail?.steps[i] ?? "", image: stepImage(style.slug, i) }))} />
      </section>

      {guide && <MovementGuide slug={style.slug} name={style.title} guide={guide} />}

      <section className="section pr-dev-gains" aria-labelledby="pr-dev-gains-title">
        <div className="shell">
          <p className="pr-dev-label pr-dev-gains-label" id="pr-dev-gains-title" data-reveal>{t("Session focus")}</p>
          <GainList gains={style.outcomes.map((title, i) => ({ title, detail: detail?.gains[i] }))} />
        </div>
      </section>

      {/* Members only (owner, 9 Dec 2026): logged out, the log-in panel shows instead and the plan is not in the HTML. */}
      <MembersOnly kind="plan">
        <WeeklyPlan
        eyebrow={t("Weekly training plan")}
        title={t("A sample week around {name}", { name: style.title })}
        intro={t("Pick your level to see how this class fits a week of training. Adjust it to how you feel, and ease off when you are sore or new to training.")}
        note={t("A suggested plan, not the timetable: class days and times are on the members' timetable. If you have an injury or a health condition, check with a doctor first.")}
        tabsLabel={t("Training level")}
        levels={planLevels}
        />
      </MembersOnly>

      {/* Light band between the plan (dark log-in panel when logged out) and the dark "Ask about" band. */}
      {space && <ClassFactsBand station={station} room={ROOMS[space.room]} floor={FACILITIES_UI[getLocale()].plan.groundFloor} kit={space.kit} changing={CLASS_SPACE_COMMON.changing} after={CLASS_SPACE_COMMON.after} />}

      <section className="section pr-dev-ask" aria-labelledby="pr-dev-ask-title">
        <div className="shell">
          <div className="pr-dev-ask-grid">
            <div data-reveal><p className="pr-dev-label pr-dev-label-light">{t("Ready for station {station}?", { station })}</p><h2 id="pr-dev-ask-title">{t("Ask about {title}", { title: style.title })}</h2></div>
            <div data-reveal data-reveal-delay="short">
              <p>{t("Tell us your level and when you want to train. The team will confirm the class format, facilitator, time and place before booking opens.")}</p>
              <div className="pr-dev-ask-actions">
                <Link className="button pr-dev-button" href={requestHref}>{t("Request this class")}</Link>
                <Link className="pr-dev-link pr-dev-link-light" href={localHref(`/contact?program=${style.slug}#inquiry`)}>{t("Send us a message")}</Link>
              </div>
            </div>
          </div>
          <nav className="pr-style-pager pr-style-pager--dark" aria-label={t("Training styles")} data-reveal="stagger">
            <Link className="pr-style-pager-link pr-style-pager-prev" href={prevStyle ? localHref(`/classes/styles/${prevStyle.slug}`) : ALL_STYLES.href}>
              <span><i aria-hidden="true">‹</i> {prevStyle ? t("Previous") : t("Back to")}</span>
              <strong>{prevStyle ? prevStyle.title : ALL_STYLES.label}</strong>
            </Link>
            <Link className="pr-style-pager-link pr-style-pager-next" href={nextStyle ? localHref(`/classes/styles/${nextStyle.slug}`) : ALL_STYLES.href}>
              <span>{nextStyle ? t("Next") : t("Back to")} <i aria-hidden="true">›</i></span>
              <strong>{nextStyle ? nextStyle.title : ALL_STYLES.label}</strong>
            </Link>
          </nav>
        </div>
      </section>
    </>
  );
}
