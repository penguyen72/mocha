import { describe, expect, it } from "vitest";

import { MAX_PARTY_SIZE, parseRsvp } from "./rsvp";

const accept = {
  language: "vi",
  firstName: "  Lan ",
  lastName: "Trần",
  attending: "yes",
  side: "liane",
  partySize: 3,
  guests: [
    { firstName: "Minh", lastName: "Trần" },
    { firstName: "Bé", lastName: "Na" },
  ],
  contact: "404-555-0100",
  message: "Chúc mừng!",
};

describe("parseRsvp", () => {
  it("accepts a full yes reply and trims text", () => {
    expect(parseRsvp(accept)).toEqual({
      ok: true,
      rsvp: {
        language: "vi",
        firstName: "Lan",
        lastName: "Trần",
        attending: "yes",
        side: "liane",
        partySize: 3,
        guests: [
          { firstName: "Minh", lastName: "Trần" },
          { firstName: "Bé", lastName: "Na" },
        ],
        contact: "404-555-0100",
        message: "Chúc mừng!",
      },
    });
  });

  it("requires a name and a yes/no answer", () => {
    expect(parseRsvp({ ...accept, firstName: " ", lastName: "" })).toEqual({
      ok: false,
      error: "missing_fields",
    });
    expect(parseRsvp({ ...accept, attending: "maybe" })).toEqual({
      ok: false,
      error: "missing_fields",
    });
  });

  it("accepts a reply with only a family name", () => {
    const result = parseRsvp({ ...accept, firstName: "", lastName: "Nguyễn" });
    expect(result.ok && "rsvp" in result && result.rsvp.lastName).toBe("Nguyễn");
  });

  it("rejects bodies that are not objects", () => {
    expect(parseRsvp(null)).toEqual({ ok: false, error: "invalid" });
    expect(parseRsvp("hi")).toEqual({ ok: false, error: "invalid" });
    expect(parseRsvp([accept])).toEqual({ ok: false, error: "invalid" });
  });

  it("drops party details and the side when declining", () => {
    const result = parseRsvp({ ...accept, attending: "no" });
    expect(result).toMatchObject({ ok: true, rsvp: { side: "", partySize: 0, guests: [] } });
    expect(parseRsvp({ ...accept, attending: "no", side: undefined })).toMatchObject({ ok: true });
  });

  it("requires Peyton's or Liane's side when attending", () => {
    expect(parseRsvp({ ...accept, side: "peyton" })).toMatchObject({ ok: true, rsvp: { side: "peyton" } });
    expect(parseRsvp({ ...accept, side: undefined })).toEqual({ ok: false, error: "missing_fields" });
    expect(parseRsvp({ ...accept, side: "both" })).toEqual({ ok: false, error: "missing_fields" });
  });

  it("keeps party size between 1 and the maximum, and guests within it", () => {
    const big = parseRsvp({
      ...accept,
      partySize: 99,
      guests: Array.from({ length: 20 }, (_, i) => ({ firstName: `G${i}`, lastName: "X" })),
    });
    expect(big).toMatchObject({ ok: true, rsvp: { partySize: MAX_PARTY_SIZE } });
    expect(big.ok && "rsvp" in big && big.rsvp.guests).toHaveLength(MAX_PARTY_SIZE - 1);

    expect(parseRsvp({ ...accept, partySize: 0 })).toMatchObject({ rsvp: { partySize: 1, guests: [] } });
    expect(parseRsvp({ ...accept, partySize: "abc" })).toMatchObject({ rsvp: { partySize: 1 } });
  });

  it("skips guest rows left blank", () => {
    const result = parseRsvp({ ...accept, guests: [{ firstName: "", lastName: " " }, accept.guests[0]] });
    expect(result.ok && "rsvp" in result && result.rsvp.guests).toEqual([accept.guests[0]]);
  });

  it("caps long text", () => {
    const result = parseRsvp({ ...accept, message: "a".repeat(5000), firstName: "b".repeat(500) });
    expect(result.ok && "rsvp" in result && result.rsvp.message).toHaveLength(1000);
    expect(result.ok && "rsvp" in result && result.rsvp.firstName).toHaveLength(80);
  });

  it("flags bot submissions that fill the hidden field", () => {
    expect(parseRsvp({ ...accept, website: "http://spam.example" })).toEqual({ ok: true, spam: true });
  });

  it("defaults an unknown language to English", () => {
    expect(parseRsvp({ ...accept, language: "fr" })).toMatchObject({ rsvp: { language: "en" } });
  });
});
