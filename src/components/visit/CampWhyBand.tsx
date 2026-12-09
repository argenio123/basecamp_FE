import { t } from "@/i18n/server";

// "Why BaseCamp" (owner, 9 Dec 2026): a full-width signal band on /visit/camps between the dark members-only panel and
// the dark "Why camp at BaseCamp" section, so the two do not run together. Its own wording and layout (not reused from
// another page): a headline on the left, three numbered reasons on the right, each from facts already on the site
// (the approved layout, the launch recovery, the airport drive time, the published pass types).
export default function CampWhyBand() {
  const reasons = [
    { title: t("Train and recover in one place."), body: t("Two indoor training rooms, a 673 m² outdoor zone, and a sauna and ice bath from the day we open.") },
    { title: t("Land and train the same day."), body: t("Naga Airport is about 3 km away: around 15 minutes from the plane to the gym floor.") },
    { title: t("Stay a weekend or a week."), body: t("Day passes, weekly passes and camp packages, so the visit fits the time you have.") },
  ];
  return (
    <section className="section cw-band" aria-labelledby="cw-band-title">
      <div className="shell cw-grid">
        <div className="cw-head">
          <p className="cw-eyebrow">{t("Why BaseCamp")}</p>
          <h2 id="cw-band-title">{t("Come for the training. Stay for the place.")}</h2>
        </div>
        <ol className="cw-reasons">
          {reasons.map((r, i) => (
            <li key={r.title}>
              <span className="cw-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <h3>{r.title}</h3>
              <p>{r.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
