import { buildIcs } from "@/lib/calendar";

export function GET() {
  return new Response(buildIcs(), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'inline; filename="peyton-liane-reception.ics"',
      "Cache-Control": "public, max-age=3600",
    },
  });
}
