import { EVENT_END, EVENT_START, VENUE } from "@/content/site-content";

const EVENT_TITLE = "Peyton & Liane – Wedding Reception";
const EVENT_LOCATION = `${VENUE.name}, ${VENUE.street}, ${VENUE.city}`;
const EVENT_DETAILS = "Arrival and cocktail hour at 6:00 PM, reception at 7:00 PM, dinner at 7:30 PM.";

/** 2027-11-06T22:00:00.000Z → 20271106T220000Z */
function utcStamp(date: Date): string {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

export function googleCalendarUrl(): string {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: EVENT_TITLE,
    dates: `${utcStamp(EVENT_START)}/${utcStamp(EVENT_END)}`,
    location: EVENT_LOCATION,
    details: EVENT_DETAILS,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function escapeIcsText(value: string): string {
  return value.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
}

/** A one-event calendar file that iPhone, iPad and Mac Calendar open directly. */
export function buildIcs(now: Date = new Date()): string {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Peyton & Liane//Canton Reception//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    "UID:canton-reception-20271106@mocha-canton.vercel.app",
    `DTSTAMP:${utcStamp(now)}`,
    `DTSTART:${utcStamp(EVENT_START)}`,
    `DTEND:${utcStamp(EVENT_END)}`,
    `SUMMARY:${escapeIcsText(EVENT_TITLE)}`,
    `LOCATION:${escapeIcsText(EVENT_LOCATION)}`,
    `DESCRIPTION:${escapeIcsText(EVENT_DETAILS)}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}

/** Apple devices get the .ics file; everyone else gets Google Calendar. */
export function calendarHref(userAgent: string | null | undefined): string {
  return /iPhone|iPad|iPod|Macintosh/i.test(userAgent ?? "") ? "/calendar.ics" : googleCalendarUrl();
}

/** Whole days from `now` until `target`, rounded up, never negative. */
export function daysUntil(target: Date, now: Date = new Date()): number {
  return Math.max(0, Math.ceil((target.getTime() - now.getTime()) / 86_400_000));
}
