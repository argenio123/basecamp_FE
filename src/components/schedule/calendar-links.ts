// "Add to calendar" targets for a timetable session (Timetable.tsx): Google Calendar, Outlook.com and an .ics file
// for Apple Calendar, the Outlook app and other calendars. Pure functions, tested in tests/calendar-links.test.ts.

export type Clock = { h: number; m: number };
export type CalendarLinks = { google: string; outlook: string; ics: string; file: string };

const PLACE = "BaseCamp CamSur, Pili, Camarines Sur";
/** "YYYY-MM-DD" from a Manila wall-clock Date (same as ymd in useSpots.ts). */
const ymd = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
/** 20270306T220000Z: the UTC form calendar links and .ics files use. */
const utcStamp = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
/** Long .ics lines fold at 73 characters, continued on the next line after a space (RFC 5545). */
const fold = (line: string) => (line.match(/.{1,73}/gu) ?? [line]).join("\r\n ");
const icsText = (s: string) => s.replace(/[\;,]/g, (m) => `\\${m}`).replace(/\n/g, "\\n");

/**
 * Links for one session on one day. `date` carries the Manila calendar day in its local fields (see manilaNow);
 * BaseCamp runs on Manila time (UTC+8, no daylight saving), so the wall clock becomes UTC by taking 8 hours off.
 * A session without an end time is booked for one hour.
 */
export function calendarLinks(slot: { id: string; title: string }, date: Date, start: Clock, end: Clock | null, details: string): CalendarLinks {
  const at = (c: Clock) => new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), c.h - 8, c.m));
  const from = at(start);
  const to = at(end ?? { h: start.h + 1, m: start.m });
  const title = `${slot.title} · BaseCamp CamSur`;
  const google = `https://calendar.google.com/calendar/render?${new URLSearchParams({ action: "TEMPLATE", text: title, dates: `${utcStamp(from)}/${utcStamp(to)}`, details, location: PLACE })}`;
  const outlook = `https://outlook.live.com/calendar/0/action/compose?${new URLSearchParams({ path: "/calendar/action/compose", rru: "addevent", subject: title, startdt: from.toISOString(), enddt: to.toISOString(), body: details, location: PLACE })}`;
  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//BaseCamp CamSur//Timetable//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "BEGIN:VEVENT",
    `UID:${slot.id}-${ymd(date)}@basecamp-camsur`, `DTSTAMP:${utcStamp(from)}`, `DTSTART:${utcStamp(from)}`, `DTEND:${utcStamp(to)}`,
    `SUMMARY:${icsText(title)}`, `DESCRIPTION:${icsText(details)}`, `LOCATION:${icsText(PLACE)}`,
    "END:VEVENT", "END:VCALENDAR",
  ].map(fold).join("\r\n");
  return { google, outlook, ics: `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`, file: `basecamp-${slot.id}-${ymd(date)}.ics` };
}
