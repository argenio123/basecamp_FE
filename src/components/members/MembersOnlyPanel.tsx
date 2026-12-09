"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useUi } from "@/i18n/client";
import { localizedHref } from "@/i18n/paths";

export type MembersOnlyKind = "prices" | "timetable" | "events";
/** A line of what the hidden section holds, by name only: no price, date or time. */
export type MembersOnlyPreview = { title: string; detail?: string };

/**
 * What a logged-out visitor sees in place of members-only content (MembersOnly.tsx). Not a bare "log in" box
 * (owner, 9 Dec 2026): on the left why to log in (this section's benefits, then every account's) and how, on the
 * right what the section holds, by name, with every price masked ("Php ••••") or the row marked "Members". Log in and Create a free account both return to this page.
 * `compact` is one line, for a single answer or a price inside a larger section.
 */
export default function MembersOnlyPanel({ kind, compact = false, preview = [] }: { kind: MembersOnlyKind; compact?: boolean; preview?: readonly MembersOnlyPreview[] }) {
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
  const title = { prices: ui.pricesTitle, timetable: ui.timetableTitle, events: ui.eventsTitle }[kind];
  const body = { prices: ui.pricesBody, timetable: ui.timetableBody, events: ui.eventsBody }[kind];
  // Why log in (owner, 9 Dec 2026): what this section gives a member, then what every account gives.
  const benefits = [...{ prices: ui.benefitsPrices, timetable: ui.benefitsTimetable, events: ui.benefitsEvents }[kind], ...ui.benefitsCommon];
  return (
    <section className="section mo-section" aria-labelledby={`mo-${kind}-title`}>
      <div className="shell">
        <div className={`mo-panel${preview.length ? " mo-panel--preview" : ""}`}>
          <div className="mo-copy">
            <p className="mo-eyebrow">{ui.eyebrow}</p>
            <h2 id={`mo-${kind}-title`}>{title}</h2>
            <p className="mo-body">{body}</p>
            <div className="mo-benefits">
              <p className="mo-preview-title">{ui.benefitsTitle}</p>
              <ul>{benefits.map((b) => <li key={b}>{b}</li>)}</ul>
            </div>
            <div className="mo-actions">
              <Link href={login} className="mo-login">{ui.login} <span aria-hidden="true">→</span></Link>
              <Link href={signup} className="mo-signup">{ui.signup}</Link>
            </div>
          </div>
          {preview.length > 0 && (
            <div className="mo-preview">
              <p className="mo-preview-title">{ui.previewTitle}</p>
              <ul>
                {preview.map((item) => (
                  <li key={`${item.title}-${item.detail ?? ""}`}>
                    <span className="mo-preview-name">
                      <strong>{item.title}</strong>
                      {item.detail && <small>{item.detail}</small>}
                    </span>
                    {kind === "prices"
                      ? <span className="mo-mask"><span aria-hidden="true">Php ••••</span><span className="sr-only">{ui.inline}</span></span>
                      : <span className="mo-mask mo-mask--lock">{ui.lock}</span>}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
