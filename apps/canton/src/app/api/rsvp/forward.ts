import { parseRsvp } from "@/lib/rsvp";

export type ForwardConfig = { sheetUrl?: string; secret?: string; fetchImpl?: typeof fetch };

export type ForwardResult = { status: number; body: { ok: boolean; error?: string } };

/**
 * Validates an RSVP and forwards it to the couple's Google Sheet (an Apps Script web app that
 * checks the shared secret). Kept separate from the route so it can be tested without Next.js.
 */
export async function forwardRsvp(body: unknown, config: ForwardConfig): Promise<ForwardResult> {
  const parsed = parseRsvp(body);
  if (!parsed.ok) return { status: 400, body: { ok: false, error: parsed.error } };
  // Pretend bot submissions worked so they don't retry, but never save them.
  if ("spam" in parsed) return { status: 200, body: { ok: true } };

  const { sheetUrl, secret, fetchImpl = fetch } = config;
  if (!sheetUrl || !secret) return { status: 503, body: { ok: false, error: "not_configured" } };

  try {
    const response = await fetchImpl(sheetUrl, {
      method: "POST",
      // text/plain keeps Apps Script from needing a CORS preflight; the script parses the JSON.
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ ...parsed.rsvp, secret }),
      redirect: "follow",
      signal: AbortSignal.timeout(15_000),
    });
    const result = (await response.json().catch(() => null)) as { ok?: boolean } | null;
    if (!response.ok || !result?.ok) return { status: 502, body: { ok: false, error: "sheet_failed" } };
    return { status: 200, body: { ok: true } };
  } catch {
    return { status: 502, body: { ok: false, error: "sheet_unreachable" } };
  }
}
