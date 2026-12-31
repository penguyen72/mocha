import { forwardRsvp } from "./forward";

/**
 * Receives RSVPs from the form and saves them to the Google Sheet. Set RSVP_SHEET_URL (the Apps
 * Script web app link) and RSVP_SHEET_SECRET (the password in the script) in Vercel.
 */
export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const { status, body: result } = await forwardRsvp(body, {
    sheetUrl: process.env.RSVP_SHEET_URL,
    secret: process.env.RSVP_SHEET_SECRET,
  });
  return Response.json(result, { status, headers: { "Cache-Control": "no-store" } });
}
