import { isLanguage, type Language } from "./language";

export const MAX_PARTY_SIZE = 10;

export type GuestName = { firstName: string; lastName: string };

/** Whose guest the party is, which decides the side of the room they sit on. */
export const SIDES = ["peyton", "liane"] as const;
export type Side = (typeof SIDES)[number];

export function isSide(value: unknown): value is Side {
  return typeof value === "string" && (SIDES as readonly string[]).includes(value);
}

export type Rsvp = {
  language: Language;
  firstName: string;
  lastName: string;
  attending: "yes" | "no";
  /** Whose guest the party is; required when attending, empty when declining. */
  side: Side | "";
  /** Everyone coming, including the person replying; 0 when declining. */
  partySize: number;
  /** The other people in the party (partySize − 1 entries at most); empty when declining. */
  guests: GuestName[];
  contact: string;
  message: string;
};

export type RsvpParseResult =
  | { ok: true; rsvp: Rsvp }
  | { ok: true; spam: true }
  | { ok: false; error: "invalid" | "missing_fields" };

function text(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, maxLength) : "";
}

/**
 * Validates an RSVP sent by the form. Anything it can't trust is trimmed, capped or dropped, so the
 * result is safe to forward to the Google Sheet. A filled-in `website` field (hidden from people)
 * marks the request as a bot's.
 */
export function parseRsvp(body: unknown): RsvpParseResult {
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return { ok: false, error: "invalid" };
  }
  const input = body as Record<string, unknown>;

  if (text(input.website, 200)) return { ok: true, spam: true };

  const attending = input.attending === "yes" || input.attending === "no" ? input.attending : null;
  const firstName = text(input.firstName, 80);
  const lastName = text(input.lastName, 80);
  if (!attending || (!firstName && !lastName)) return { ok: false, error: "missing_fields" };

  let side: Side | "" = "";
  let partySize = 0;
  let guests: GuestName[] = [];
  if (attending === "yes") {
    if (!isSide(input.side)) return { ok: false, error: "missing_fields" };
    side = input.side;
    const requested = Math.trunc(Number(input.partySize));
    partySize = Number.isFinite(requested)
      ? Math.min(MAX_PARTY_SIZE, Math.max(1, requested))
      : 1;
    const rawGuests = Array.isArray(input.guests) ? input.guests : [];
    guests = rawGuests
      .slice(0, partySize - 1)
      .map((g) => {
        const guest = typeof g === "object" && g !== null ? (g as Record<string, unknown>) : {};
        return { firstName: text(guest.firstName, 80), lastName: text(guest.lastName, 80) };
      })
      .filter((g) => g.firstName || g.lastName);
  }

  return {
    ok: true,
    rsvp: {
      language: isLanguage(input.language) ? input.language : "en",
      firstName,
      lastName,
      attending,
      side,
      partySize,
      guests,
      contact: text(input.contact, 120),
      message: text(input.message, 1000),
    },
  };
}
