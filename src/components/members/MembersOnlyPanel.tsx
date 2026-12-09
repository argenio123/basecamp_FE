"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useUi } from "@/i18n/client";
import { localizedHref } from "@/i18n/paths";

export type MembersOnlyKind = "prices" | "timetable" | "events" | "plan";

/**
 * What a logged-out visitor sees in place of members-only content (MembersOnly.tsx), owner, 9 Dec 2026: one ink panel
 * in two columns. Left: "Members only", the headline, one line, and Log in / Create a free account (both return to this
 * page). Right: "Why log in", this section's benefits and then every account's. No list of the hidden items.
 * `compact` is one line, for a single FAQ answer or guide section that quotes a price.
 */
export default function MembersOnlyPanel({ kind, compact = false }: { kind: MembersOnlyKind; compact?: boolean }) {
  const ui = useUi().membersOnly;
  const locale = useLocale();
  const next = usePathname() || "/";
  const login = `${localizedHref("/account/login", locale)}?next=${encodeURIComponent(next)}`;
  const signup = `${localizedHref("/account/signup", locale)}?next=${encodeURIComponent(next)}`;

  if (compact) {
    return (
      <p className="mo-inline">
        <span className="mo-inline-mask" aria-hidden="true">Php ••••</span>
        <span>{ui.inline}</span> <Link href={login}>{ui.login}</Link> · <Link href={signup}>{ui.signup}</Link>
      </p>
    );
  }
  const title = { prices: ui.pricesTitle, timetable: ui.timetableTitle, events: ui.eventsTitle, plan: ui.planTitle }[kind];
  const body = { prices: ui.pricesBody, timetable: ui.timetableBody, events: ui.eventsBody, plan: ui.planBody }[kind];
  const benefits = [...{ prices: ui.benefitsPrices, timetable: ui.benefitsTimetable, events: ui.benefitsEvents, plan: ui.benefitsPlan }[kind], ...ui.benefitsCommon];
  return (
    <section className="section mo-section" aria-labelledby={`mo-${kind}-title`}>
      <div className="shell">
        <div className="mo-panel">
          <div className="mo-copy">
            <p className="mo-eyebrow">{ui.eyebrow}</p>
            <h2 id={`mo-${kind}-title`}>{title}</h2>
            <p className="mo-body">{body}</p>
            <div className="mo-actions">
              <Link href={login} className="mo-login">{ui.login} <span aria-hidden="true">→</span></Link>
              <Link href={signup} className="mo-signup">{ui.signup}</Link>
            </div>
          </div>
          <div className="mo-benefits">
            <p className="mo-benefits-title">{ui.benefitsTitle}</p>
            <ul>{benefits.map((b) => <li key={b}>{b}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}
