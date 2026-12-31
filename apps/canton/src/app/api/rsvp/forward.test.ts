import { describe, expect, it, vi } from "vitest";

import { forwardRsvp } from "./forward";

const reply = { language: "en", firstName: "Lan", lastName: "Tran", attending: "yes", side: "peyton", partySize: 2, guests: [{ firstName: "Minh", lastName: "Tran" }] };
const config = (fetchImpl: typeof fetch) => ({ sheetUrl: "https://script.example/exec", secret: "s3cret", fetchImpl });
const sheetReplies = (body: unknown, status = 200) =>
  vi.fn(async () => new Response(JSON.stringify(body), { status })) as unknown as typeof fetch;

describe("forwardRsvp", () => {
  it("sends the cleaned reply and the secret to the sheet", async () => {
    const fetchImpl = sheetReplies({ ok: true });
    const result = await forwardRsvp(reply, config(fetchImpl));
    expect(result).toEqual({ status: 200, body: { ok: true } });

    const [url, init] = (fetchImpl as unknown as ReturnType<typeof vi.fn>).mock.calls[0];
    expect(url).toBe("https://script.example/exec");
    expect(JSON.parse(init.body)).toEqual({
      language: "en",
      firstName: "Lan",
      lastName: "Tran",
      attending: "yes",
      side: "peyton",
      partySize: 2,
      guests: [{ firstName: "Minh", lastName: "Tran" }],
      contact: "",
      message: "",
      secret: "s3cret",
    });
  });

  it("rejects incomplete replies without calling the sheet", async () => {
    const fetchImpl = sheetReplies({ ok: true });
    const result = await forwardRsvp({ firstName: "Lan" }, config(fetchImpl));
    expect(result).toEqual({ status: 400, body: { ok: false, error: "missing_fields" } });
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("quietly drops bot submissions", async () => {
    const fetchImpl = sheetReplies({ ok: true });
    const result = await forwardRsvp({ ...reply, website: "spam" }, config(fetchImpl));
    expect(result).toEqual({ status: 200, body: { ok: true } });
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("reports when the sheet isn't set up yet", async () => {
    const result = await forwardRsvp(reply, { sheetUrl: undefined, secret: undefined });
    expect(result).toEqual({ status: 503, body: { ok: false, error: "not_configured" } });
  });

  it("reports a failure when the sheet refuses the reply", async () => {
    expect(await forwardRsvp(reply, config(sheetReplies({ ok: false, error: "unauthorized" })))).toEqual({
      status: 502,
      body: { ok: false, error: "sheet_failed" },
    });
    expect(await forwardRsvp(reply, config(sheetReplies({ ok: true }, 500))).then((r) => r.status)).toBe(502);
  });

  it("reports a failure when the sheet can't be reached", async () => {
    const fetchImpl = vi.fn(async () => {
      throw new TypeError("network down");
    }) as unknown as typeof fetch;
    expect(await forwardRsvp(reply, config(fetchImpl))).toEqual({
      status: 502,
      body: { ok: false, error: "sheet_unreachable" },
    });
  });
});
