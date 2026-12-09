import { describe, expect, it } from "vitest";
import { calendarLinks } from "@/components/schedule/calendar-links";

// Saturday 6 March 2027 (proposed opening day), 7:00–8:00 AM in Manila = 23:00–00:00 UTC the evening before.
const day = new Date(2027, 2, 6);
const slot = { id: "sat-18", title: "HYROX-style simulation: all 8 stations" };

describe("timetable add-to-calendar links", () => {
  it("turns the Manila wall clock into UTC for Google Calendar and Outlook.com", () => {
    const l = calendarLinks(slot, day, { h: 7, m: 0 }, { h: 8, m: 0 }, "Coach TBA · CrossFit-style area");
    const g = new URL(l.google).searchParams;
    expect(g.get("dates")).toBe("20270305T230000Z/20270306T000000Z");
    expect(g.get("text")).toBe("HYROX-style simulation: all 8 stations · BaseCamp CamSur");
    const o = new URL(l.outlook).searchParams;
    expect(o.get("startdt")).toBe("2027-03-05T23:00:00.000Z");
    expect(o.get("enddt")).toBe("2027-03-06T00:00:00.000Z");
  });

  it("writes a valid .ics file with CRLF lines and escaped text", () => {
    const l = calendarLinks(slot, day, { h: 18, m: 30 }, null, "Coach TBA, Fitness gym");
    expect(l.file).toBe("basecamp-sat-18-2027-03-06.ics");
    const ics = decodeURIComponent(l.ics.replace("data:text/calendar;charset=utf-8,", ""));
    const lines = ics.split("\r\n");
    expect(lines[0]).toBe("BEGIN:VCALENDAR");
    expect(lines.at(-1)).toBe("END:VCALENDAR");
    expect(lines).toContain("DTSTART:20270306T103000Z");
    expect(lines).toContain("DTEND:20270306T113000Z"); // no end time: one hour
    expect(lines).toContain("LOCATION:BaseCamp CamSur\\, Pili\\, Camarines Sur");
    expect(lines).toContain("DESCRIPTION:Coach TBA\\, Fitness gym");
    expect(lines.every((line) => line.length <= 75)).toBe(true);
  });
});
