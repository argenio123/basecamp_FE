import MovementFigure from "@/components/programs/MovementFigure";
import type { MovementGuide as Guide } from "@/data/workout-details";
import { t } from "@/i18n/server";
import "@/styles/movement-guide.css";

const pad = (i: number) => String(i + 1).padStart(2, "0");

/**
 * Class page: the station's movement, step by step. Each of the four steps pairs a drawn pictogram (MovementFigure)
 * with a short title and cue; "Watch for" lists the two most common faults. Drawn diagrams, not photos, so they need
 * no AI or render label. Styles: pr-move-* in src/styles/movement-guide.css.
 */
export default function MovementGuide({ slug, name, guide }: { slug: string; name: string; guide: Guide }) {
  return (
    <section className="section pr-move" aria-labelledby="pr-move-title">
      <div className="shell">
        <div className="pr-move-head">
          <p className="pr-dev-label">{t("Movement guide")}</p>
          <h2 id="pr-move-title">{t("{name}, step by step", { name })}</h2>
          <p className="pr-move-intro">{t("Four steps to a clean rep. The movement standard for each session is confirmed in class.")}</p>
        </div>
        <ol className="pr-move-steps">
          {guide.steps.map((s, i) => (
            <li key={s.title} className="pr-move-step">
              <div className="pr-move-art"><MovementFigure slug={slug} index={i} /><span className="pr-move-num" aria-hidden="true">{pad(i)}</span></div>
              <h3><span className="sr-only">{t("Step {n}", { n: i + 1 })}: </span>{s.title}</h3>
              <p>{s.cue}</p>
            </li>
          ))}
        </ol>
        <div className="pr-move-watch">
          <h3 id="pr-move-watch-title">{t("Watch for")}</h3>
          <ul>{guide.watch.map((w) => <li key={w}>{w}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
