import { describe, expect, it } from "vitest";

import { buildIcs, calendarHref, daysUntil, googleCalendarUrl } from "./calendar";

describe("calendar", () => {
  it("starts the event at 6:00 PM Eastern (22:00 UTC) on November 6, 2027", () => {
    const url = new URL(googleCalendarUrl());
    expect(url.searchParams.get("dates")).toBe("20271106T220000Z/20271107T030000Z");
    expect(url.searchParams.get("location")).toContain("2255 Pleasant Hill Road");
  });

  it("builds a valid single-event ics file", () => {
    const ics = buildIcs(new Date("2026-12-31T00:00:00Z"));
    expect(ics.startsWith("BEGIN:VCALENDAR\r\n")).toBe(true);
    expect(ics).toContain("DTSTART:20271106T220000Z");
    expect(ics).toContain("DTSTAMP:20261231T000000Z");
    expect(ics).toContain("LOCATION:Canton House\\, 2255 Pleasant Hill Road\\, Duluth\\, Georgia");
    expect(ics.trimEnd().endsWith("END:VCALENDAR")).toBe(true);
  });

  it("sends Apple devices to the ics file and others to Google Calendar", () => {
    expect(calendarHref("Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)")).toBe("/calendar.ics");
    expect(calendarHref("Mozilla/5.0 (Linux; Android 15; Pixel 9)")).toMatch(/^https:\/\/calendar\.google\.com\//);
    expect(calendarHref(null)).toMatch(/^https:\/\/calendar\.google\.com\//);
  });

  it("counts whole days up and never goes below zero", () => {
    const target = new Date("2027-09-01T23:59:00-04:00");
    expect(daysUntil(target, new Date("2027-09-01T12:00:00-04:00"))).toBe(1);
    expect(daysUntil(target, new Date("2027-08-30T23:59:00-04:00"))).toBe(2);
    expect(daysUntil(target, new Date("2027-09-02T00:00:00-04:00"))).toBe(0);
  });
});
