// Booking requests need a log-in (owner, 9 Dec 2026); inquiries and sign-ups do not. Through the real Server Actions.
import { beforeEach, describe, expect, it } from "vitest";
import { form, jar, nextIp, redirectOf } from "./next-mocks";
import { submitLead } from "@/lib/leads/actions";
import { listLeads } from "@/lib/leads/store";
import { INITIAL_LEAD_RESULT } from "@/lib/leads/types";
import { signUp } from "@/lib/members/actions";
import { INITIAL_AUTH_RESULT } from "@/lib/members/types";

const booking = (extra: Record<string, string> = {}) =>
  form({ kind: "booking", service: "class", partySize: "1", firstName: "Ana", email: "ana.book@example.com", phone: "", consent: "on", locale: "en", ...extra });

beforeEach(() => { jar.clear(); nextIp(); });

describe("booking requests need a log-in", () => {
  it("refuses a logged-out booking request and stores nothing", async () => {
    const before = (await listLeads()).length;
    const r = await submitLead(INITIAL_LEAD_RESULT, booking());
    expect(r.status).toBe("error");
    expect(r.message).toBe("Log in first to send a booking request.");
    expect((await listLeads()).length).toBe(before);
  });

  it("says so in the visitor's language", async () => {
    const r = await submitLead(INITIAL_LEAD_RESULT, booking({ locale: "ja" }));
    expect(r.message).toBe("予約リクエストを送るには、先にログインしてください。");
  });

  it("accepts a booking request from a logged-in member and records who sent it", async () => {
    await redirectOf(() => signUp(INITIAL_AUTH_RESULT, form({ firstName: "Ana", lastName: "Reyes", email: "member.book@example.com", phone: "", password: "strongpass1", confirm: "strongpass1", terms: "on", next: "/schedule/book" })));
    nextIp();
    const r = await submitLead(INITIAL_LEAD_RESULT, booking({ email: "member.book@example.com" }));
    expect(r.status).toBe("success");
    const lead = (await listLeads()).find((l) => l.email === "member.book@example.com");
    expect(lead?.kind).toBe("booking");
    expect(lead?.memberId).toBeTruthy();
  });

  it("still takes an inquiry without an account", async () => {
    const r = await submitLead(INITIAL_LEAD_RESULT, form({ kind: "enquiry", enquiryType: "general", message: "Do you have parking?", firstName: "Lea", email: "lea@example.com", phone: "", consent: "on", locale: "en" }));
    expect(r.status).toBe("success");
  });
});
