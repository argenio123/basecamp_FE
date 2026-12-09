import { Suspense, type ReactNode } from "react";
import { currentMemberId } from "@/lib/members/session";
import MembersOnlyPanel, { type MembersOnlyKind, type MembersOnlyPreview } from "./MembersOnlyPanel";

// Members-only content (9 Dec 2026, owner): logged out, a visitor sees the membership tier prices, the founding offer
// and the booking page, but not the other prices (price guide, recovery, camps, trip costs, FAQ and guide answers that
// quote one), the weekly timetable, or competitions and events. Those need a log-in.
//
// The check runs on the server, inside <Suspense>, so the static page holds only the placeholder and a logged-out
// visitor's page never contains the hidden content at all (not even in the page source): `children` are rendered only
// for a signed-in member. `preview` names what the section holds (no prices), so the panel describes it instead of
// standing empty. scripts/check-members-only.mjs fails the build if a hidden price reaches a logged-out page.

async function Gate({ children, kind, compact, preview }: { children: ReactNode; kind: MembersOnlyKind; compact: boolean; preview?: readonly MembersOnlyPreview[] }) {
  const memberId = await currentMemberId();
  return memberId ? <>{children}</> : <MembersOnlyPanel kind={kind} compact={compact} preview={preview} />;
}

/** Shows `children` to a signed-in member, and a log-in panel (or, `compact`, one line) to everyone else. */
export default function MembersOnly({ children, kind = "prices", compact = false, preview }: { children: ReactNode; kind?: MembersOnlyKind; compact?: boolean; preview?: readonly MembersOnlyPreview[] }) {
  return (
    <Suspense fallback={<div className={compact ? "mo-wait mo-wait--compact" : "mo-wait"} aria-hidden="true" />}>
      <Gate kind={kind} compact={compact} preview={preview}>{children}</Gate>
    </Suspense>
  );
}

/** True when a piece of copy quotes a price (pesos or dollars), so it is shown to members only. */
export function quotesPrice(text: string): boolean {
  return /(?:₱|\bPHP?\s?|\bPhp\s?)\d|\d[\d,.]*\s?(?:PHP|Php)\b|US\$\s?\d/.test(text);
}

/** The same copy without the sentences that quote a price, for places every visitor sees (a page intro, a search
 *  description). Splits on sentence ends in Latin and CJK scripts. */
export function withoutPrices(text: string): string {
  return text.split(/(?<=[.!?。！？])\s*/).filter((sentence) => !quotesPrice(sentence)).join(" ").trim();
}

/** A preview line's detail must never carry a price: drop it if it does. */
export function safePreview(items: readonly MembersOnlyPreview[]): MembersOnlyPreview[] {
  return items.filter((i) => i.title.trim()).map((i) => ({ title: i.title, detail: i.detail && !quotesPrice(i.detail) ? i.detail : undefined }));
}
